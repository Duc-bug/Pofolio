import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Expand,
  ImageOff,
  Mail,
  X,
} from 'lucide-react';
import { TypoAvatar } from './components/TypoAvatar';
import {
  ACTIVITIES,
  CERTIFICATES,
  EDUCATION,
  FLAGSHIP_PROJECTS,
  OTHER_BUILDS,
  PROFILE,
  QUICK_FACTS,
  SKILL_GROUPS,
  UI_COPY,
  type Lang,
  type ProjectFilter,
  type ProjectItem,
} from './data/portfolio';

const STORAGE_KEY = 'portfolio_lang';
const SECTION_IDS = ['projects', 'background', 'contact'] as const;
type SectionId = (typeof SECTION_IDS)[number];
type ContactField = 'name' | 'email' | 'message';

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const DISPLAY_FONT = { fontFamily: 'var(--font-display)' } as const;
const H2_CLASS =
  'text-3xl font-bold tracking-tight text-ink sm:text-[2.2rem]';
const ARROW_CLASS =
  'size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5';
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'vi';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'en' ? 'en' : 'vi';
  } catch {
    return 'vi';
  }
}

function ProjectLinks({
  project,
  sourceLabel,
  liveLabel,
}: {
  project: ProjectItem;
  sourceLabel: string;
  liveLabel: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
      <a
        href={project.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group -my-1.5 inline-flex min-h-[40px] items-center gap-1 py-1.5 text-pine hover:underline underline-offset-4"
      >
        <span>{sourceLabel}</span>
        <ArrowUpRight className={ARROW_CLASS} aria-hidden="true" />
      </a>
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group -my-1.5 inline-flex min-h-[40px] items-center gap-1 py-1.5 text-ink hover:text-pine hover:underline underline-offset-4"
        >
          <span>{liveLabel}</span>
          <ArrowUpRight className={ARROW_CLASS} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
      <path d="M22 6.25C22 5.01 20.99 4 19.75 4c-.47 0-.93.15-1.31.43L12 9.13 5.56 4.43A2.25 2.25 0 0 0 2 6.25V18c0 1.1.9 2 2 2h2.5v-8.1l5.5 4.03 5.5-4.03V20H20c1.1 0 2-.9 2-2V6.25Z" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
      <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.69.24 2.69.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z" />
    </svg>
  );
}

function DriveIcon() {
  return (
    <svg viewBox="0 -4.65 87.3 87.3" className="size-4 fill-current" aria-hidden="true">
      <path d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z" />
      <path d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0 -1.2 4.5h27.5z" opacity="0.82" />
      <path d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z" opacity="0.82" />
      <path d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z" opacity="0.68" />
      <path d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z" />
      <path d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z" opacity="0.9" />
    </svg>
  );
}

function ContactLink({
  href,
  icon,
  label,
  external = true,
  accent = false,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  external?: boolean;
  accent?: boolean;
}) {
  return (
    <li>
      <a
        href={href}
        {...(external
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : undefined)}
        className={`group inline-flex min-h-[44px] items-center gap-3 py-1 hover:text-pine hover:underline underline-offset-4 ${
          accent ? 'text-pine' : 'text-ink'
        }`}
      >
        <span
          className={`inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-rule bg-card transition-colors group-hover:border-pine/50 ${
            accent ? 'text-pine' : 'text-ink group-hover:text-pine'
          }`}
        >
          {icon}
        </span>
        <span>{label}</span>
      </a>
    </li>
  );
}

function CopyEmailButton({
  copied,
  onCopy,
  label,
  copiedLabel,
  idPrefix,
  className,
}: {
  copied: boolean;
  onCopy: () => void;
  label: string;
  copiedLabel: string;
  idPrefix: string;
  className: string;
}) {
  return (
    <button type="button" onClick={onCopy} className={className}>
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key={`${idPrefix}-copied`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="inline-flex items-center gap-2 text-pine"
          >
            <Check className="size-3.5" aria-hidden="true" />
            <span role="status">{copiedLabel}</span>
          </motion.span>
        ) : (
          <motion.span
            key={`${idPrefix}-copy`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
            className="inline-flex items-center gap-2"
          >
            <Copy className="size-3.5 text-muted" aria-hidden="true" />
            <span>{label}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

type FormState =
  | { status: 'idle' }
  | { status: 'sending' }
  | { status: 'success' }
  | { status: 'error'; message: string; field?: ContactField };

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [copied, setCopied] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(
    null
  );
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactWebsite, setContactWebsite] = useState('');
  const [formState, setFormState] = useState<FormState>({ status: 'idle' });

  const lightboxTriggerRef = useRef<HTMLElement | null>(null);
  const lightboxDialogRef = useRef<HTMLDivElement | null>(null);
  const lightboxCloseRef = useRef<HTMLButtonElement | null>(null);

  const t = UI_COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [lang, t.pageTitle]);

  // Active section: the last section whose top has crossed the sticky header.
  useEffect(() => {
    let frame = 0;

    function update() {
      frame = 0;
      const header = document.querySelector('header');
      const offset = (header?.getBoundingClientRect().height ?? 60) + 32;
      let current: SectionId | null = null;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= offset) current = id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) current = SECTION_IDS[SECTION_IDS.length - 1];
      setActiveSection(current);
    }

    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('scrollend', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => onScroll())
        : null;
    resizeObserver?.observe(document.body);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('scrollend', onScroll);
      window.removeEventListener('resize', onScroll);
      resizeObserver?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Lightbox: scroll lock, initial focus, Escape, Tab trap, focus restore.
  useEffect(() => {
    if (!lightbox) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    lightboxCloseRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setLightbox(null);
        return;
      }
      if (e.key !== 'Tab') return;
      const nodes = lightboxDialogRef.current?.querySelectorAll<HTMLElement>(
        FOCUSABLE
      );
      if (!nodes || nodes.length === 0) {
        e.preventDefault();
        return;
      }
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !lightboxDialogRef.current?.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      lightboxTriggerRef.current?.focus();
    };
  }, [lightbox]);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  function failForm(message: string, field?: ContactField) {
    setFormState({ status: 'error', message, field });
    if (field) {
      window.requestAnimationFrame(() =>
        document.getElementById(`contact-${field}`)?.focus()
      );
    }
  }

  function bindField(setter: (value: string) => void) {
    return (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setter(e.target.value);
      if (formState.status === 'error' || formState.status === 'success') {
        setFormState({ status: 'idle' });
      }
    };
  }

  async function handleContactSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const name = contactName.trim();
    const email = contactEmail.trim();
    const message = contactMessage.trim();

    if (name.length < 2 || name.length > 100) {
      failForm(t.formErrName, 'name');
      return;
    }
    if (email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      failForm(t.formErrEmail, 'email');
      return;
    }
    if (message.length < 10 || message.length > 2500) {
      failForm(t.formErrMessage, 'message');
      return;
    }

    setFormState({ status: 'sending' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          message,
          website: contactWebsite,
        }),
      });

      if (response.ok) {
        setFormState({ status: 'success' });
        setContactName('');
        setContactEmail('');
        setContactMessage('');
        setContactWebsite('');
        return;
      }

      const payload = (await response.json().catch(() => null)) as {
        error?: string;
        field?: string;
      } | null;

      if (response.status === 429 || payload?.error === 'RATE_LIMITED') {
        failForm(t.formErrRateLimit);
        return;
      }
      if (
        response.status === 503 ||
        payload?.error === 'EMAIL_NOT_CONFIGURED'
      ) {
        failForm(t.formErrNotConfigured);
        return;
      }
      if (response.status === 400 && payload?.field === 'name') {
        failForm(t.formErrName, 'name');
        return;
      }
      if (response.status === 400 && payload?.field === 'email') {
        failForm(t.formErrEmail, 'email');
        return;
      }
      if (response.status === 400 && payload?.field === 'message') {
        failForm(t.formErrMessage, 'message');
        return;
      }

      failForm(t.formErrSendFailed);
    } catch {
      failForm(t.formErrSendFailed);
    }
  }

  const navItems: { id: SectionId; label: string }[] = [
    { id: 'projects', label: t.navProjects },
    { id: 'background', label: t.navBackground },
    { id: 'contact', label: t.navContact },
  ];

  const filterOptions: { key: ProjectFilter; label: string }[] = [
    { key: 'all', label: t.filterAll },
    { key: 'ai-data', label: t.filterAiData },
    { key: 'web-app', label: t.filterWebApp },
  ];

  const visibleFlagship = FLAGSHIP_PROJECTS.filter(
    (p) => filter === 'all' || p.category === filter
  );
  const visibleOther = OTHER_BUILDS.filter(
    (p) => filter === 'all' || p.category === filter
  );

  const errorField =
    formState.status === 'error' ? formState.field : undefined;
  const fieldClass =
    'w-full rounded-lg border bg-card px-3.5 py-2.5 text-sm text-ink placeholder:text-[#5B6B67] focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine/20 transition-colors';

  function fieldProps(field: ContactField) {
    const invalid = errorField === field;
    return {
      'aria-invalid': invalid || undefined,
      'aria-describedby': invalid ? 'contact-form-status' : undefined,
      className: `${fieldClass} ${invalid ? 'border-[#9B2C2C]' : 'border-field-border hover:border-pine/70'}`,
    };
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-paper text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-pine focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-paper"
        >
          {t.skipToContent}
        </a>

        {/* Sticky Header */}
        <header className="sticky top-0 z-40 border-b border-rule bg-paper">
          <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-4 px-5 py-2.5 sm:px-8 sm:py-3.5">
            <a
              href="#top"
              style={DISPLAY_FONT}
              aria-label={
                lang === 'vi'
                  ? 'Portfolio — Về đầu trang'
                  : 'Portfolio — Back to top'
              }
              className="inline-flex items-center gap-2 text-base font-bold tracking-tight text-ink hover:text-pine transition-colors"
            >
              <img
                src="/logo.svg?v=4"
                alt=""
                width={28}
                height={28}
                aria-hidden="true"
                className="size-7 rounded-lg"
              />
              <span>Portfolio</span>
            </a>

            <div className="flex items-center gap-3 sm:gap-6">
              <nav
                aria-label="Primary"
                className="hidden sm:flex items-center gap-6 text-sm font-medium text-muted"
              >
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      aria-current={isActive ? 'location' : undefined}
                      className={`relative py-1 transition-colors ${
                        isActive ? 'text-ink' : 'hover:text-ink'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="activeNav"
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-pine"
                        />
                      )}
                    </a>
                  );
                })}
              </nav>

              <a
                href={PROFILE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group hidden sm:inline-flex items-center gap-1 py-1 text-sm font-medium text-muted hover:text-pine transition-colors"
              >
                <span>{t.headerCv}</span>
                <ArrowUpRight className={ARROW_CLASS} aria-hidden="true" />
              </a>

              <div
                role="group"
                aria-label="Language"
                className="relative inline-flex items-center rounded-lg border border-rule bg-stone p-0.5 text-xs font-semibold"
              >
                {(['vi', 'en'] as const).map((code) => {
                  const active = lang === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLang(code)}
                      aria-pressed={active}
                      className={`relative z-10 min-h-[36px] min-w-[38px] rounded-md px-3 py-1.5 sm:min-h-[32px] sm:min-w-[34px] sm:py-1 transition-colors cursor-pointer ${
                        active ? 'text-paper' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="langPill"
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 -z-10 rounded-md bg-pine"
                        />
                      )}
                      {code === 'vi' ? 'VI' : 'EN'}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile quick section navigation */}
          <nav
            aria-label="Mobile"
            className="flex sm:hidden items-center gap-5 border-t border-rule/70 px-5 text-sm font-medium text-muted"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  className={`inline-flex min-h-[44px] items-center px-1 ${
                    isActive ? 'text-pine font-semibold' : 'hover:text-ink'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </header>

        <main
          id="main-content"
          className="mx-auto max-w-[1120px] px-5 sm:px-8"
        >
          {/* Hero + snapshot ledger */}
          <section
            id="top"
            className="border-b border-rule py-8 md:py-16 space-y-8 md:space-y-10"
          >
            <div className="grid grid-cols-[6rem_1fr] items-start gap-x-4 gap-y-5 md:grid-cols-[270px_1fr] md:gap-x-12 md:gap-y-6">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                className="md:row-span-3 md:self-center"
              >
                <TypoAvatar />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.06, ease: EASE_OUT }}
                className="space-y-1.5 self-center md:space-y-2.5 md:self-end"
              >
                <p className="text-xs font-semibold text-pine sm:text-sm">
                  {PROFILE.role[lang]}
                </p>
                <h1
                  style={DISPLAY_FONT}
                  className="text-[1.75rem] font-bold leading-[1.12] tracking-tight text-ink sm:text-5xl md:text-[3.4rem] md:leading-[1.08]"
                >
                  {PROFILE.name}
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.12, ease: EASE_OUT }}
                className="col-span-2 max-w-[60ch] text-base leading-relaxed text-muted sm:text-[1.0625rem] md:col-span-1"
              >
                {PROFILE.summary[lang]}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.18, ease: EASE_OUT }}
                className="col-span-2 flex flex-wrap items-center gap-3 md:col-span-1 md:self-start"
              >
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-pine px-5 py-2.5 text-sm font-medium text-paper hover:bg-ink transition-colors"
                >
                  {t.ctaProjects}
                </a>
                <a
                  href={PROFILE.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-rule bg-card px-4 py-2.5 text-sm font-medium text-ink hover:bg-stone transition-colors"
                >
                  <span>{t.ctaCv}</span>
                  <ArrowUpRight className={ARROW_CLASS} aria-hidden="true" />
                </a>
                <CopyEmailButton
                  copied={copied}
                  onCopy={handleCopyEmail}
                  label={PROFILE.email}
                  copiedLabel={t.copied}
                  idPrefix="hero"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-rule bg-stone/75 px-4 py-2.5 text-sm font-medium text-ink hover:bg-stone transition-colors cursor-pointer"
                />
              </motion.div>
            </div>

            {/* Snapshot ledger */}
            <motion.dl
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24, ease: EASE_OUT }}
              className="grid grid-cols-2 border-y border-rule lg:grid-cols-4"
            >
              {QUICK_FACTS.map((fact) => (
                <div
                  key={fact.label.en}
                  className="border-rule px-3 py-3.5 sm:px-4 sm:py-4 max-lg:odd:pl-0 max-lg:even:pr-0 max-lg:even:border-l max-lg:[&:nth-child(n+3)]:border-t lg:first:pl-0 lg:[&:not(:first-child)]:border-l"
                >
                  <dt className="text-xs font-medium text-muted">
                    {fact.label[lang]}
                  </dt>
                  <dd
                    style={DISPLAY_FONT}
                    className="mt-1 text-[0.9375rem] font-bold text-ink sm:text-lg"
                  >
                    {fact.value[lang]}
                  </dd>
                  <dd className="mt-0.5 text-xs font-medium text-pine">
                    {fact.detail[lang]}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </section>

          {/* Selected Projects */}
          <section
            id="projects"
            className="scroll-mt-[108px] border-b border-rule py-14 sm:scroll-mt-[67px] md:py-20 space-y-12"
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="space-y-2 max-w-[58ch]">
                <h2 style={DISPLAY_FONT} className={H2_CLASS}>
                  {t.projectsHeading}
                </h2>
                <p className="text-base text-muted">{t.projectsIntro}</p>
              </div>

              <div
                role="group"
                aria-label={t.projectsHeading}
                className="relative inline-flex shrink-0 flex-wrap gap-1.5 self-start rounded-xl border border-rule bg-stone/70 p-1 md:self-auto"
              >
                {filterOptions.map((option) => {
                  const active = filter === option.key;
                  return (
                    <button
                      key={option.key}
                      type="button"
                      onClick={() => setFilter(option.key)}
                      aria-pressed={active}
                      className={`relative z-10 min-h-[40px] whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                        active ? 'text-pine' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="projectFilterPill"
                          transition={{
                            type: 'spring',
                            stiffness: 400,
                            damping: 32,
                          }}
                          className="absolute inset-0 -z-10 rounded-lg border border-pine/30 bg-card"
                        />
                      )}
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Flagship Projects */}
            {visibleFlagship.length > 0 && (
              <div className="space-y-5">
                <h3 className="text-sm font-semibold text-muted">
                  {t.flagshipLabel}
                </h3>

                <div className="space-y-6">
                  <AnimatePresence mode="popLayout">
                    {visibleFlagship.map((project) => {
                      const previewSrc = project.previewImage;
                      const hasPreview =
                        Boolean(previewSrc) && !failedImages[project.id];

                      return (
                        <motion.article
                          key={project.id}
                          layout="position"
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          transition={{ duration: 0.28, ease: EASE_OUT }}
                          className="rounded-2xl border border-rule bg-card p-5 sm:p-8 space-y-6"
                        >
                          <div className="flex flex-col gap-4 border-b border-rule pb-5 md:flex-row md:items-start md:justify-between">
                            <div className="space-y-2">
                              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                                <h4
                                  style={DISPLAY_FONT}
                                  className="text-2xl font-bold tracking-tight text-ink sm:text-[1.65rem]"
                                >
                                  {project.title[lang]}
                                </h4>
                                <span className="text-sm tabular-nums text-muted">
                                  {project.year}
                                </span>
                                {project.role && (
                                  <span className="text-sm font-medium text-pine sm:border-l sm:border-rule sm:pl-3">
                                    {project.role[lang]}
                                  </span>
                                )}
                              </div>
                              <p className="max-w-[66ch] text-sm sm:text-base text-muted">
                                {project.summary[lang]}
                              </p>
                            </div>

                            <div className="shrink-0 pt-0.5">
                              <ProjectLinks
                                project={project}
                                sourceLabel={t.sourceCode}
                                liveLabel={t.liveDemo}
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-center lg:gap-8">
                            <div className="space-y-4">
                              <dl className="space-y-3 text-sm leading-relaxed">
                                {project.problem && (
                                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-[6rem_1fr] sm:gap-4">
                                    <dt className="font-semibold text-ink">
                                      {t.problemLabel}
                                    </dt>
                                    <dd className="text-muted">
                                      {project.problem[lang]}
                                    </dd>
                                  </div>
                                )}
                                {project.solution && (
                                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-[6rem_1fr] sm:gap-4">
                                    <dt className="font-semibold text-ink">
                                      {t.solutionLabel}
                                    </dt>
                                    <dd className="text-muted">
                                      {project.solution[lang]}
                                    </dd>
                                  </div>
                                )}
                                {project.outcome && (
                                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-[6rem_1fr] sm:gap-4">
                                    <dt className="font-semibold text-pine">
                                      {t.outcomeLabel}
                                    </dt>
                                    <dd className="font-medium text-ink">
                                      {project.outcome[lang]}
                                    </dd>
                                  </div>
                                )}
                              </dl>

                              <div className="flex flex-wrap gap-2 pt-1">
                                {project.stack.map((tech) => (
                                  <span
                                    key={tech}
                                    className="rounded-md border border-rule bg-stone/75 px-2.5 py-0.5 text-xs font-medium text-ink"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Preview in a matte frame, or graceful fallback */}
                            <div>
                              {hasPreview && previewSrc ? (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    lightboxTriggerRef.current =
                                      e.currentTarget;
                                    setLightbox({
                                      src: previewSrc,
                                      alt: project.title[lang],
                                    });
                                  }}
                                  aria-label={`${t.expandPreview}: ${project.title[lang]}`}
                                  className="group block w-full cursor-pointer rounded-xl border border-rule bg-stone/70 p-2 text-left"
                                >
                                  <span className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-lg border border-rule/80 bg-[#F4F6F4] p-2">
                                    <img
                                      src={previewSrc}
                                      alt={project.title[lang]}
                                      loading="lazy"
                                      decoding="async"
                                      onError={() =>
                                        setFailedImages((prev) => ({
                                          ...prev,
                                          [project.id]: true,
                                        }))
                                      }
                                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                                    />
                                  </span>
                                  <span className="mt-2 flex items-center justify-end gap-1.5 px-1 text-xs font-medium text-muted transition-colors group-hover:text-pine">
                                    <Expand
                                      className="size-3"
                                      aria-hidden="true"
                                    />
                                    <span>{t.expandPreview}</span>
                                  </span>
                                </button>
                              ) : (
                                <div className="rounded-xl border border-rule bg-stone/60 p-4 space-y-3">
                                  {project.architectureSpecs ? (
                                    <>
                                      <p className="text-xs font-semibold text-pine">
                                        {t.productionPanelLabel}
                                      </p>
                                      <dl className="space-y-2 text-xs">
                                        {project.architectureSpecs.map(
                                          (spec) => (
                                            <div
                                              key={spec.label.en}
                                              className="border-t border-rule/80 pt-2"
                                            >
                                              <dt className="font-semibold text-ink">
                                                {spec.label[lang]}
                                              </dt>
                                              <dd className="mt-0.5 text-muted">
                                                {spec.value}
                                              </dd>
                                            </div>
                                          )
                                        )}
                                      </dl>
                                    </>
                                  ) : (
                                    <div className="flex aspect-[16/10] flex-col items-center justify-center gap-2 text-center text-sm text-muted">
                                      <ImageOff
                                        className="size-5"
                                        aria-hidden="true"
                                      />
                                      <p>
                                        {lang === 'vi'
                                          ? 'Không tải được ảnh xem trước. Xem mã nguồn để biết chi tiết.'
                                          : 'Preview image could not be loaded. See the source for details.'}
                                      </p>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        </motion.article>
                      );
                    })}
                  </AnimatePresence>
                </div>
              </div>
            )}

            {/* Other Builds: hairline index */}
            {visibleOther.length > 0 && (
              <div className="space-y-4 pt-2">
                <h3 className="text-sm font-semibold text-muted">
                  {t.otherLabel}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 md:gap-x-10">
                  <AnimatePresence mode="popLayout">
                    {visibleOther.map((project) => (
                      <motion.article
                        key={project.id}
                        layout="position"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.24, ease: EASE_OUT }}
                        className="flex flex-col justify-between gap-4 border-b border-rule py-5 first:border-t md:[&:nth-child(-n+2)]:border-t md:last:odd:col-span-2"
                      >
                        <div className="space-y-2">
                          <div className="flex items-baseline justify-between gap-3">
                            <h4
                              style={DISPLAY_FONT}
                              className="text-lg font-bold tracking-tight text-ink"
                            >
                              {project.title[lang]}
                            </h4>
                            <span className="shrink-0 text-xs tabular-nums text-muted">
                              {project.year}
                            </span>
                          </div>
                          <p className="max-w-[68ch] text-sm leading-relaxed text-muted">
                            {project.summary[lang]}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <p className="text-xs font-medium text-muted">
                            {project.stack.join(', ')}
                          </p>
                          <ProjectLinks
                            project={project}
                            sourceLabel={t.sourceCode}
                            liveLabel={t.liveDemo}
                          />
                        </div>
                      </motion.article>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            )}
          </section>

          {/* Education, Activities, Skills, Certificates */}
          <section
            id="background"
            className="scroll-mt-[108px] border-b border-rule py-14 sm:scroll-mt-[67px] md:py-20 space-y-12"
          >
            <h2 style={DISPLAY_FONT} className={H2_CLASS}>
              {t.backgroundHeading}
            </h2>

            {/* Timeline */}
            <div className="grid grid-cols-1 gap-6 border-t border-rule pt-8 md:grid-cols-12 md:gap-8">
              <h3 className="md:col-span-4 text-sm font-semibold text-muted">
                {t.timelineHeading}
              </h3>

              <div className="md:col-span-8">
                <ol className="relative border-l border-rule pl-6 space-y-8">
                  <li className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[29px] top-2 size-2.5 rounded-full bg-pine ring-4 ring-paper"
                    />
                    <div className="space-y-1.5 max-w-[62ch]">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p
                          style={DISPLAY_FONT}
                          className="text-lg font-bold text-ink"
                        >
                          {EDUCATION.school[lang]}
                        </p>
                        <span className="text-sm tabular-nums text-muted">
                          {EDUCATION.period}
                        </span>
                      </div>
                      <p className="text-base font-medium text-ink">
                        {EDUCATION.degree[lang]}
                      </p>
                      <p className="text-sm font-semibold text-pine">
                        {EDUCATION.gpa}
                      </p>
                      <p className="text-sm text-muted">
                        {EDUCATION.coursework[lang]}
                      </p>
                    </div>
                  </li>

                  {ACTIVITIES.map((act) => (
                    <li key={act.title.en} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] top-2 size-2.5 rounded-full border-2 border-pine bg-paper ring-4 ring-paper"
                      />
                      <div className="space-y-1.5 max-w-[62ch]">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p
                            style={DISPLAY_FONT}
                            className="text-lg font-bold text-ink"
                          >
                            {act.title[lang]}
                          </p>
                          <span className="text-sm tabular-nums text-muted">
                            {act.period}
                          </span>
                        </div>
                        <p className="text-sm font-medium text-pine">
                          {act.role[lang]}
                        </p>
                        <p className="text-sm leading-relaxed text-muted">
                          {act.detail[lang]}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Technical Stack: one row per group */}
            <div className="grid grid-cols-1 gap-6 border-t border-rule pt-8 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-4 space-y-2">
                <h3 className="text-sm font-semibold text-muted">
                  {t.skillsHeading}
                </h3>
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="size-2.5 rounded-sm border border-pine/30 bg-pine-soft"
                    />
                    <span>{t.coreStackLabel}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="size-2.5 rounded-sm border border-rule bg-stone"
                    />
                    <span>{t.supportingStackLabel}</span>
                  </span>
                </div>
              </div>

              <div className="md:col-span-8 divide-y divide-rule">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.label.en}
                    className="grid grid-cols-1 gap-2.5 py-4 first:pt-0 last:pb-0 sm:grid-cols-[10.5rem_1fr] sm:gap-6"
                  >
                    <h4 className="text-sm font-semibold text-ink">
                      {group.label[lang]}
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {group.core.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-pine/30 bg-pine-soft px-2 py-0.5 text-xs font-medium text-pine"
                        >
                          {item}
                        </span>
                      ))}
                      {group.supporting.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-rule bg-stone/75 px-2 py-0.5 text-xs text-muted"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certificates: hairline rows */}
            <div className="grid grid-cols-1 gap-4 border-t border-rule pt-8 md:grid-cols-12 md:gap-8">
              <h3 className="md:col-span-4 text-sm font-semibold text-muted">
                {t.certificatesHeading}
              </h3>
              <div className="md:col-span-8 divide-y divide-rule">
                {CERTIFICATES.map((group) => (
                  <div
                    key={group.year}
                    className="grid grid-cols-1 gap-1.5 py-3 first:pt-0 last:pb-0 sm:grid-cols-[4.5rem_1fr] sm:gap-4"
                  >
                    <span className="text-sm font-semibold tabular-nums text-pine">
                      {group.year}
                    </span>
                    <ul className="space-y-1 text-sm text-ink">
                      {group.items.map((cert) => (
                        <li key={cert}>{cert}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Contact */}
          <section
            id="contact"
            className="scroll-mt-[108px] py-14 sm:scroll-mt-[67px] md:py-20"
          >
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-7 space-y-6 max-w-[58ch]">
                <div className="space-y-3">
                  <h2 style={DISPLAY_FONT} className={H2_CLASS}>
                    {t.contactHeading}
                  </h2>
                  <p className="text-base leading-relaxed text-muted">
                    {t.contactIntro}
                  </p>
                </div>

                <form
                  onSubmit={handleContactSubmit}
                  noValidate
                  className="rounded-2xl border border-[#C5CEC7] bg-card p-5 sm:p-6 space-y-4 shadow-[0_1px_2px_rgba(19,32,30,0.04)]"
                >
                  {/* Honeypot field for bot filtering */}
                  <input
                    type="text"
                    name="website"
                    value={contactWebsite}
                    onChange={(e) => setContactWebsite(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="sr-only"
                  />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-ink"
                      >
                        {t.formNameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        maxLength={100}
                        autoComplete="name"
                        value={contactName}
                        onChange={bindField(setContactName)}
                        placeholder={t.formNamePlaceholder}
                        {...fieldProps('name')}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-ink"
                      >
                        {t.formEmailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        maxLength={160}
                        autoComplete="email"
                        value={contactEmail}
                        onChange={bindField(setContactEmail)}
                        placeholder={t.formEmailPlaceholder}
                        {...fieldProps('email')}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-ink"
                    >
                      {t.formMessageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      maxLength={2500}
                      value={contactMessage}
                      onChange={bindField(setContactMessage)}
                      placeholder={t.formMessagePlaceholder}
                      {...fieldProps('message')}
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="submit"
                      disabled={formState.status === 'sending'}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-pine px-5 py-2.5 text-sm font-medium text-paper hover:bg-ink disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {formState.status === 'sending'
                        ? t.formSending
                        : t.formSubmit}
                    </button>

                    <div id="contact-form-status">
                      <AnimatePresence mode="wait">
                        {formState.status === 'success' && (
                          <motion.p
                            key="form-success"
                            role="status"
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.18 }}
                            className="text-sm font-medium text-pine"
                          >
                            {t.formSuccess}
                          </motion.p>
                        )}
                        {formState.status === 'error' && (
                          <motion.p
                            key="form-error"
                            role="alert"
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.18 }}
                            className="text-sm font-medium text-[#9B2C2C]"
                          >
                            {formState.message}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <p className="text-xs text-muted">{t.formPrivacyNote}</p>
                </form>
              </div>

              <div className="md:col-span-5 space-y-5 md:pl-8 md:border-l md:border-rule">
                <h3 className="text-sm font-semibold text-muted">
                  {t.linksLabel}
                </h3>
                <ul className="space-y-1 text-sm font-medium">
                  <ContactLink
                    href={`mailto:${PROFILE.email}`}
                    icon={<MailIcon />}
                    label={PROFILE.email}
                    external={false}
                  />
                  <ContactLink
                    href={PROFILE.githubUrl}
                    icon={<GithubIcon />}
                    label="GitHub (Duc-bug)"
                  />
                  <ContactLink
                    href={PROFILE.linkedinUrl}
                    icon={<LinkedinIcon />}
                    label="LinkedIn (thienduc07)"
                  />
                  <ContactLink
                    href={PROFILE.facebookUrl}
                    icon={<FacebookIcon />}
                    label="Facebook (RgB341)"
                  />
                  <ContactLink
                    href={PROFILE.cvUrl}
                    icon={<DriveIcon />}
                    label={t.cvLinkLabel}
                    accent
                  />
                </ul>

                <div className="flex flex-wrap items-center gap-3 border-t border-rule pt-5">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-rule bg-card px-4 py-2 text-sm font-medium text-ink hover:border-pine hover:text-pine transition-colors"
                  >
                    <Mail className="size-3.5 text-muted" aria-hidden="true" />
                    <span>{t.sendEmail}</span>
                  </a>
                  <CopyEmailButton
                    copied={copied}
                    onCopy={handleCopyEmail}
                    label={t.copyEmail}
                    copiedLabel={t.copied}
                    idPrefix="contact"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-rule bg-stone/75 px-4 py-2 text-sm font-medium text-ink hover:bg-stone transition-colors cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-rule py-6 sm:py-8">
          <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 text-sm text-muted sm:px-8">
            <p>© 2026 {PROFILE.name}</p>
            <nav
              aria-label="Footer"
              className="flex items-center gap-5 font-medium"
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center hover:text-pine hover:underline underline-offset-4 transition-colors"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center hover:text-pine hover:underline underline-offset-4 transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-[44px] items-center hover:text-pine hover:underline underline-offset-4 transition-colors"
              >
                Email
              </a>
            </nav>
          </div>
        </footer>

        {/* Project Preview Lightbox */}
        <AnimatePresence>
          {lightbox && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={lightbox.alt}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setLightbox(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 p-4 backdrop-blur-xs"
            >
              <motion.div
                ref={lightboxDialogRef}
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.22, ease: EASE_OUT }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-rule bg-card"
              >
                <div className="flex items-center justify-between border-b border-rule px-4 py-3">
                  <p className="text-sm font-semibold text-ink">
                    {lightbox.alt}
                  </p>
                  <button
                    ref={lightboxCloseRef}
                    type="button"
                    onClick={() => setLightbox(null)}
                    aria-label={t.closePreview}
                    className="inline-flex items-center gap-1 rounded-lg border border-rule px-2.5 py-1 text-xs font-medium text-ink hover:bg-stone transition-colors cursor-pointer"
                  >
                    <X className="size-3.5" aria-hidden="true" />
                    <span>{t.closePreview}</span>
                  </button>
                </div>
                <div className="max-h-[80vh] overflow-auto bg-stone/40 p-3">
                  <img
                    src={lightbox.src}
                    alt={lightbox.alt}
                    className="mx-auto h-auto max-w-full rounded-lg"
                  />
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
