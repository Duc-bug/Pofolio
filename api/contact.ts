export interface ApiRequest {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
}

export interface ApiResponse {
  setHeader(name: string, value: string): unknown;
  status(code: number): ApiResponse;
  json(payload: unknown): unknown;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTROL_CHAR_RE = /[\r\n\x00-\x1F\x7F]/;
const MAX_BODY_CHARS = 10_000;
const MAX_IP_BUCKETS = 500;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const PRIMARY_ORIGIN = 'https://pofolio-mu.vercel.app';

// shortcut: in-memory rate limit resets on cold starts, upgrade to Upstash Redis if spam grows
const ipBuckets = new Map<string, number[]>();

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getHeader(
  headers: ApiRequest['headers'],
  name: string
): string | undefined {
  const target = name.toLowerCase();
  for (const key of Object.keys(headers)) {
    if (key.toLowerCase() !== target) continue;
    const raw = headers[key];
    const value = Array.isArray(raw) ? raw[0] : raw;
    if (typeof value === 'string') {
      const trimmed = value.trim();
      return trimmed.length > 0 ? trimmed : undefined;
    }
    return undefined;
  }
  return undefined;
}

function isAllowedOrigin(headers: ApiRequest['headers']): boolean {
  const secFetchSite = getHeader(headers, 'sec-fetch-site')?.toLowerCase();
  if (secFetchSite === 'cross-site') return false;

  const origin = getHeader(headers, 'origin');
  if (!origin) return true;

  const normalizedOrigin = origin.replace(/\/+$/, '').toLowerCase();
  if (normalizedOrigin === PRIMARY_ORIGIN) return true;

  const host = getHeader(headers, 'host')?.toLowerCase();
  if (host && normalizedOrigin === `https://${host}`) return true;

  const vercelUrl = process.env.VERCEL_URL?.trim().toLowerCase();
  if (vercelUrl && normalizedOrigin === `https://${vercelUrl}`) return true;

  const extraOrigins = process.env.ALLOWED_ORIGINS?.split(',') ?? [];
  for (const entry of extraOrigins) {
    const normalized = entry.trim().replace(/\/+$/, '').toLowerCase();
    if (normalized && normalizedOrigin === normalized) return true;
  }

  if (
    process.env.NODE_ENV !== 'production' &&
    !process.env.VERCEL &&
    /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(normalizedOrigin)
  ) {
    return true;
  }

  return false;
}

function getClientIp(headers: ApiRequest['headers']): string {
  const raw =
    getHeader(headers, 'x-vercel-forwarded-for') ??
    getHeader(headers, 'x-real-ip') ??
    getHeader(headers, 'x-forwarded-for');
  if (raw) {
    return raw.split(',')[0]?.trim() || 'unknown';
  }
  return 'unknown';
}

function isRateLimited(ip: string, now: number): boolean {
  if (ipBuckets.size > MAX_IP_BUCKETS) {
    for (const [key, timestamps] of ipBuckets) {
      const active = timestamps.filter((ts) => now - ts < WINDOW_MS);
      if (active.length === 0) {
        ipBuckets.delete(key);
      } else {
        ipBuckets.set(key, active);
      }
    }
  }

  const recent = (ipBuckets.get(ip) ?? []).filter((ts) => now - ts < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    ipBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipBuckets.set(ip, recent);
  return false;
}

function parseBody(body: unknown): Record<string, unknown> | null {
  if (typeof body === 'string') {
    try {
      const parsed: unknown = JSON.parse(body);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
        ? (parsed as Record<string, unknown>)
        : null;
    } catch {
      return null;
    }
  }
  if (body && typeof body === 'object' && !Array.isArray(body)) {
    return body as Record<string, unknown>;
  }
  return null;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'METHOD_NOT_ALLOWED' });
  }

  if (!isAllowedOrigin(req.headers)) {
    return res.status(403).json({ error: 'FORBIDDEN_ORIGIN' });
  }

  const contentType = getHeader(req.headers, 'content-type') ?? '';
  if (!contentType.toLowerCase().startsWith('application/json')) {
    return res.status(415).json({ error: 'UNSUPPORTED_MEDIA_TYPE' });
  }

  if (typeof req.body === 'string' && req.body.length > MAX_BODY_CHARS) {
    return res.status(413).json({ error: 'PAYLOAD_TOO_LARGE' });
  }

  const data = parseBody(req.body);
  if (!data) {
    return res.status(400).json({ error: 'INVALID_INPUT', field: 'body' });
  }

  // Honeypot field silently accepts bot submissions without calling Brevo
  if (typeof data.website === 'string' && data.website.trim().length > 0) {
    return res.status(200).json({ ok: true });
  }

  const name = typeof data.name === 'string' ? data.name.trim() : '';
  const email = typeof data.email === 'string' ? data.email.trim() : '';
  const message = typeof data.message === 'string' ? data.message.trim() : '';

  if (name.length < 2 || name.length > 100 || CONTROL_CHAR_RE.test(name)) {
    return res.status(400).json({ error: 'INVALID_INPUT', field: 'name' });
  }
  if (
    email.length > 160 ||
    CONTROL_CHAR_RE.test(email) ||
    !EMAIL_RE.test(email)
  ) {
    return res.status(400).json({ error: 'INVALID_INPUT', field: 'email' });
  }
  if (message.length < 10 || message.length > 2500) {
    return res.status(400).json({ error: 'INVALID_INPUT', field: 'message' });
  }

  const ip = getClientIp(req.headers);
  if (isRateLimited(ip, Date.now())) {
    return res.status(429).json({ error: 'RATE_LIMITED' });
  }

  const apiKey = process.env.BREVO_API_KEY?.trim();
  if (!apiKey) {
    return res.status(503).json({ error: 'EMAIL_NOT_CONFIGURED' });
  }

  const senderEmail =
    process.env.BREVO_SENDER_EMAIL?.trim() || 'nthienduc5@gmail.com';
  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || 'nthienduc5@gmail.com';

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br />');

  try {
    const brevoResponse = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      signal: AbortSignal.timeout(8000),
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        'api-key': apiKey,
      },
      body: JSON.stringify({
        sender: { name: 'Portfolio Contact', email: senderEmail },
        to: [{ email: toEmail, name: 'Nguyễn Thiện Đức' }],
        replyTo: { email, name },
        subject: `[Portfolio] Tin nhắn mới từ ${name}`,
        textContent: `Họ tên: ${name}\nEmail: ${email}\n\nNội dung:\n${message}`,
        htmlContent: `
          <div style="font-family:system-ui,sans-serif;line-height:1.6;color:#13201E;max-width:600px">
            <h2 style="margin:0 0 12px;color:#1B5E4A">Tin nhắn mới từ Portfolio</h2>
            <p style="margin:0 0 6px"><strong>Họ tên:</strong> ${safeName}</p>
            <p style="margin:0 0 16px"><strong>Email:</strong> ${safeEmail}</p>
            <div style="padding:14px 16px;border-radius:8px;background:#F7F8F6;border:1px solid #D6DCD6">
              ${safeMessage}
            </div>
          </div>
        `,
      }),
    });

    if (!brevoResponse.ok) {
      console.error('Brevo API error:', brevoResponse.status);
      return res.status(502).json({ error: 'SEND_FAILED' });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Brevo request failed:', err);
    return res.status(502).json({ error: 'SEND_FAILED' });
  }
}
