import assert from 'node:assert/strict';
import handler, {
  type ApiRequest,
  type ApiResponse,
} from '../api/contact.ts';

function createMockRes() {
  const headers: Record<string, string> = {};
  let statusCode = 200;
  let jsonBody: unknown = null;

  const res: ApiResponse = {
    setHeader(name: string, value: string) {
      headers[name] = value;
      return res;
    },
    status(code: number) {
      statusCode = code;
      return res;
    },
    json(payload: unknown) {
      jsonBody = payload;
      return res;
    },
  };

  return {
    res,
    getStatus: () => statusCode,
    getJson: () => jsonBody,
    getHeaders: () => headers,
  };
}

async function runTests() {
  const originalFetch = globalThis.fetch;
  const originalKey = process.env.BREVO_API_KEY;

  try {
    // 1. GET returns 405
    {
      const mock = createMockRes();
      const req: ApiRequest = { method: 'GET', headers: {} };
      await handler(req, mock.res);
      assert.equal(mock.getStatus(), 405);
      assert.equal(mock.getHeaders().Allow, 'POST');
      assert.deepEqual(mock.getJson(), { error: 'METHOD_NOT_ALLOWED' });
    }

    // 2. Invalid email / short message returns 400
    {
      const mockEmail = createMockRes();
      await handler(
        {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            origin: 'https://pofolio-mu.vercel.app',
            'x-forwarded-for': '10.0.0.1',
          },
          body: {
            name: 'HR Tester',
            email: 'not-an-email',
            message: 'Hello, this is a valid message.',
          },
        },
        mockEmail.res
      );
      assert.equal(mockEmail.getStatus(), 400);
      assert.deepEqual(mockEmail.getJson(), {
        error: 'INVALID_INPUT',
        field: 'email',
      });

      const mockMsg = createMockRes();
      await handler(
        {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            origin: 'https://pofolio-mu.vercel.app',
            'x-forwarded-for': '10.0.0.2',
          },
          body: {
            name: 'HR Tester',
            email: 'hr@company.com',
            message: 'Short',
          },
        },
        mockMsg.res
      );
      assert.equal(mockMsg.getStatus(), 400);
      assert.deepEqual(mockMsg.getJson(), {
        error: 'INVALID_INPUT',
        field: 'message',
      });
    }

    // 3. Filled honeypot returns 200 and never calls fetch
    {
      let fetchCalled = false;
      globalThis.fetch = (async () => {
        fetchCalled = true;
        return new Response(null, { status: 201 });
      }) as typeof fetch;

      const mock = createMockRes();
      await handler(
        {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            origin: 'https://pofolio-mu.vercel.app',
            'x-forwarded-for': '10.0.0.3',
          },
          body: {
            name: 'Bot',
            email: 'bot@spam.test',
            message: 'Spam message content here',
            website: 'http://spam.test',
          },
        },
        mock.res
      );
      assert.equal(mock.getStatus(), 200);
      assert.deepEqual(mock.getJson(), { ok: true });
      assert.equal(fetchCalled, false);
    }

    // 4. Missing BREVO_API_KEY returns 503 EMAIL_NOT_CONFIGURED
    {
      delete process.env.BREVO_API_KEY;
      const mock = createMockRes();
      await handler(
        {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            origin: 'https://pofolio-mu.vercel.app',
            'x-forwarded-for': '10.0.0.4',
          },
          body: {
            name: 'Recruiter',
            email: 'recruiter@tech.vn',
            message: 'We would like to invite you for an AI Engineer intern interview.',
          },
        },
        mock.res
      );
      assert.equal(mock.getStatus(), 503);
      assert.deepEqual(mock.getJson(), { error: 'EMAIL_NOT_CONFIGURED' });
    }

    // 5. Valid payload calls Brevo v3 with replyTo + HTML-escaped content -> 200
    {
      process.env.BREVO_API_KEY = 'test-brevo-key';
      let capturedUrl = '';
      let capturedHeaders: Record<string, string> = {};
      let capturedBody: Record<string, unknown> = {};

      globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
        capturedUrl = String(input);
        capturedHeaders = (init?.headers ?? {}) as Record<string, string>;
        capturedBody = JSON.parse(String(init?.body ?? '{}')) as Record<
          string,
          unknown
        >;
        return new Response(JSON.stringify({ messageId: 'msg-1' }), {
          status: 201,
        });
      }) as typeof fetch;

      const mock = createMockRes();
      await handler(
        {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            origin: 'https://pofolio-mu.vercel.app',
            'x-forwarded-for': '10.0.0.5',
          },
          body: {
            name: 'Minh Anh',
            email: 'minhanh@example.com',
            message: 'Xin chào Đức <script>alert(1)</script>, bên mình muốn trao đổi thực tập.',
          },
        },
        mock.res
      );

      assert.equal(mock.getStatus(), 200);
      assert.deepEqual(mock.getJson(), { ok: true });
      assert.equal(capturedUrl, 'https://api.brevo.com/v3/smtp/email');
      assert.equal(capturedHeaders['api-key'], 'test-brevo-key');
      assert.deepEqual(capturedBody.replyTo, {
        email: 'minhanh@example.com',
        name: 'Minh Anh',
      });
      const html = String(capturedBody.htmlContent);
      assert.ok(html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
      assert.ok(!html.includes('<script>'));
    }

    // 6. Content-Type: text/plain returns 415 UNSUPPORTED_MEDIA_TYPE
    {
      const mock = createMockRes();
      await handler(
        {
          method: 'POST',
          headers: {
            'content-type': 'text/plain',
            origin: 'https://pofolio-mu.vercel.app',
            'x-forwarded-for': '10.0.0.6',
          },
          body: JSON.stringify({
            name: 'Tester',
            email: 'tester@example.com',
            message: 'Valid message body here.',
          }),
        },
        mock.res
      );
      assert.equal(mock.getStatus(), 415);
      assert.deepEqual(mock.getJson(), { error: 'UNSUPPORTED_MEDIA_TYPE' });
    }

    // 7. Cross-origin Origin header returns 403 FORBIDDEN_ORIGIN
    {
      const mock = createMockRes();
      await handler(
        {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            origin: 'https://evil.example',
            'x-forwarded-for': '10.0.0.7',
          },
          body: {
            name: 'Tester',
            email: 'tester@example.com',
            message: 'Valid message body here.',
          },
        },
        mock.res
      );
      assert.equal(mock.getStatus(), 403);
      assert.deepEqual(mock.getJson(), { error: 'FORBIDDEN_ORIGIN' });
    }

    // 8. Sec-Fetch-Site: cross-site returns 403 FORBIDDEN_ORIGIN
    {
      const mock = createMockRes();
      await handler(
        {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            origin: 'https://pofolio-mu.vercel.app',
            'sec-fetch-site': 'cross-site',
            'x-forwarded-for': '10.0.0.8',
          },
          body: {
            name: 'Tester',
            email: 'tester@example.com',
            message: 'Valid message body here.',
          },
        },
        mock.res
      );
      assert.equal(mock.getStatus(), 403);
      assert.deepEqual(mock.getJson(), { error: 'FORBIDDEN_ORIGIN' });
    }

    // 9. CRLF/control chars in name returns 400 INVALID_INPUT (field: 'name')
    {
      const mock = createMockRes();
      await handler(
        {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            origin: 'https://pofolio-mu.vercel.app',
            'x-forwarded-for': '10.0.0.9',
          },
          body: {
            name: 'Alice\r\nBcc: x@y.z',
            email: 'alice@example.com',
            message: 'Valid message body here.',
          },
        },
        mock.res
      );
      assert.equal(mock.getStatus(), 400);
      assert.deepEqual(mock.getJson(), {
        error: 'INVALID_INPUT',
        field: 'name',
      });
    }

    // 10. Oversized string body (> 10000 chars) returns 413 PAYLOAD_TOO_LARGE
    {
      const mock = createMockRes();
      await handler(
        {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            origin: 'https://pofolio-mu.vercel.app',
            'x-forwarded-for': '10.0.0.10',
          },
          body: 'a'.repeat(10_001),
        },
        mock.res
      );
      assert.equal(mock.getStatus(), 413);
      assert.deepEqual(mock.getJson(), { error: 'PAYLOAD_TOO_LARGE' });
    }

    // 11. Rate limit returns 429 RATE_LIMITED on 6th request from same x-vercel-forwarded-for IP
    {
      process.env.BREVO_API_KEY = 'test-brevo-key';
      globalThis.fetch = (async () =>
        new Response(JSON.stringify({ messageId: 'msg-rl' }), {
          status: 201,
        })) as typeof fetch;

      for (let i = 0; i < 5; i++) {
        const mock = createMockRes();
        await handler(
          {
            method: 'POST',
            headers: {
              'content-type': 'application/json',
              origin: 'https://pofolio-mu.vercel.app',
              'x-vercel-forwarded-for': '10.0.0.99',
            },
            body: {
              name: 'Rate Tester',
              email: 'rate@example.com',
              message: `Rate limit probe message #${i + 1}.`,
            },
          },
          mock.res
        );
        assert.equal(mock.getStatus(), 200);
      }

      const blocked = createMockRes();
      await handler(
        {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
            origin: 'https://pofolio-mu.vercel.app',
            'x-vercel-forwarded-for': '10.0.0.99',
          },
          body: {
            name: 'Rate Tester',
            email: 'rate@example.com',
            message: 'Sixth message should be rate limited.',
          },
        },
        blocked.res
      );
      assert.equal(blocked.getStatus(), 429);
      assert.deepEqual(blocked.getJson(), { error: 'RATE_LIMITED' });
    }

    console.log('All 11 contact API tests passed.');
  } finally {
    globalThis.fetch = originalFetch;
    if (originalKey === undefined) {
      delete process.env.BREVO_API_KEY;
    } else {
      process.env.BREVO_API_KEY = originalKey;
    }
  }
}

runTests();
