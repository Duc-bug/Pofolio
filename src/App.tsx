import { useEffect, useState, type FormEvent } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from 'motion/react';
import { ArrowUpRight, Check, Copy, Expand, X } from 'lucide-react';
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

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'vi';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === 'en' ? 'en' : 'vi';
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
        className="group inline-flex items-center gap-1 text-pine hover:underline underline-offset-4"
      >
        <span>{sourceLabel}</span>
        <ArrowUpRight
          className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </a>
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1 text-ink hover:text-pine hover:underline underline-offset-4"
        >
          <span>{liveLabel}</span>
          <ArrowUpRight
            className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      )}
    </div>
  );
}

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
  const [formState, setFormState] = useState<
    | { status: 'idle' }
    | { status: 'sending' }
    | { status: 'success' }
    | { status: 'error'; message: string }
  >({ status: 'idle' });

  const t = UI_COPY[lang];

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.pageTitle;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [lang, t.pageTitle]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id as SectionId;
          if (SECTION_IDS.includes(id)) {
            setActiveSection(id);
          }
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setLightbox(null);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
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

  async function handleContactSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const name = contactName.trim();
    const email = contactEmail.trim();
    const message = contactMessage.trim();

    if (name.length < 2 || name.length > 100) {
      setFormState({ status: 'error', message: t.formErrName });
      return;
    }
    if (email.length > 160 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormState({ status: 'error', message: t.formErrEmail });
      return;
    }
    if (message.length < 10 || message.length > 2500) {
      setFormState({ status: 'error', message: t.formErrMessage });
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
        setFormState({ status: 'error', message: t.formErrRateLimit });
        return;
      }
      if (
        response.status === 503 ||
        payload?.error === 'EMAIL_NOT_CONFIGURED'
      ) {
        setFormState({ status: 'error', message: t.formErrNotConfigured });
        return;
      }
      if (response.status === 400 && payload?.field === 'name') {
        setFormState({ status: 'error', message: t.formErrName });
        return;
      }
      if (response.status === 400 && payload?.field === 'email') {
        setFormState({ status: 'error', message: t.formErrEmail });
        return;
      }
      if (response.status === 400 && payload?.field === 'message') {
        setFormState({ status: 'error', message: t.formErrMessage });
        return;
      }

      setFormState({ status: 'error', message: t.formErrSendFailed });
    } catch {
      setFormState({ status: 'error', message: t.formErrSendFailed });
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

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-paper text-ink">
        {/* Scroll Reading Progress Bar */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: '0%' }}
          className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-pine"
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-pine focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-paper"
        >
          {t.skipToContent}
        </a>

        {/* Sticky Header */}
        <header className="sticky top-0 z-40 border-b border-rule bg-paper/92 backdrop-blur-sm">
          <div className="mx-auto flex max-w-[1060px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
            <a
              href="#top"
              style={{ fontFamily: 'var(--font-display)' }}
              className="text-lg font-bold tracking-tight text-ink hover:text-pine transition-colors"
            >
              {PROFILE.name}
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
                className="inline-flex items-center gap-1 rounded-lg border border-rule bg-card px-2.5 py-1 text-xs font-semibold text-ink hover:border-pine hover:text-pine transition-colors"
              >
                <span>{t.headerCv}</span>
                <ArrowUpRight className="size-3" aria-hidden="true" />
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
                      className={`relative z-10 rounded-md px-2.5 py-1 transition-colors cursor-pointer ${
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
            className="flex sm:hidden items-center gap-5 border-t border-rule/70 px-5 py-2 text-xs font-medium text-muted"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={isActive ? 'text-pine font-semibold' : 'hover:text-ink'}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </header>

        <main
          id="main-content"
          className="mx-auto max-w-[1060px] px-5 sm:px-8"
        >
          {/* Opening Hero + HR 6-Second Snapshot */}
          <section
            id="top"
            className="border-b border-rule py-12 md:py-16 space-y-10"
          >
            <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                className="md:col-span-5 flex justify-start"
              >
                <TypoAvatar />
              </motion.div>

              <div className="md:col-span-7 space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, delay: 0.06, ease: EASE_OUT }}
                  className="space-y-2.5"
                >
                  <p className="text-sm font-semibold text-pine">
                    {PROFILE.role[lang]}
                  </p>
                  <h1
                    style={{ fontFamily: 'var(--font-display)' }}
                    className="text-4xl font-bold tracking-tight text-ink sm:text-5xl md:text-[3.4rem] md:leading-[1.08]"
                  >
                    {PROFILE.name}
                  </h1>
                </motion.div>

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, delay: 0.12, ease: EASE_OUT }}
                  className="max-w-[60ch] text-base leading-relaxed text-muted sm:text-[1.0625rem]"
                >
                  {PROFILE.summary[lang]}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.42, delay: 0.18, ease: EASE_OUT }}
                  className="flex flex-wrap items-center gap-3 pt-1"
                >
                  <a
                    href="#projects"
                    className="inline-flex items-center justify-center rounded-lg bg-pine px-5 py-2.5 text-sm font-medium text-paper hover:bg-ink transition-colors"
                  >
                    {t.ctaProjects}
                  </a>
                  <a
                    href={PROFILE.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 rounded-lg border border-rule bg-card px-4 py-2.5 text-sm font-medium text-ink hover:bg-stone transition-colors"
                  >
                    <span>{t.ctaCv}</span>
                    <ArrowUpRight
                      className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-lg border border-rule bg-stone/75 px-4 py-2.5 text-sm font-medium text-ink hover:bg-stone transition-colors cursor-pointer"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="copied"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.16 }}
                          className="inline-flex items-center gap-2 text-pine"
                        >
                          <Check className="size-3.5" aria-hidden="true" />
                          <span>{t.copied}</span>
                        </motion.span>
                      ) : (
                        <motion.span
                          key="email"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.16 }}
                          className="inline-flex items-center gap-2"
                        >
                          <Copy
                            className="size-3.5 text-muted"
                            aria-hidden="true"
                          />
                          <span>{PROFILE.email}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </motion.div>
              </div>
            </div>

            {/* HR 6-Second Snapshot Bar */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24, ease: EASE_OUT }}
              className="grid grid-cols-2 gap-3 lg:grid-cols-4"
            >
              {QUICK_FACTS.map((fact) => (
                <div
                  key={fact.label.en}
                  className="rounded-xl border border-rule bg-card/85 px-4 py-3.5"
                >
                  <p className="text-xs font-medium text-muted">
                    {fact.label[lang]}
                  </p>
                  <p
                    style={{ fontFamily: 'var(--font-display)' }}
                    className="mt-1 text-base font-bold text-ink sm:text-lg"
                  >
                    {fact.value[lang]}
                  </p>
                  <p className="mt-0.5 text-xs text-pine font-medium">
                    {fact.detail[lang]}
                  </p>
                </div>
              ))}
            </motion.div>
          </section>

          {/* Selected Projects */}
          <section
            id="projects"
            className="border-b border-rule py-14 md:py-20 space-y-12"
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="space-y-2 max-w-[58ch]">
                <h2
                  style={{ fontFamily: 'var(--font-display)' }}
                  className="text-3xl font-bold tracking-tight text-ink sm:text-[2.2rem]"
                >
                  {t.projectsHeading}
                </h2>
                <p className="text-base text-muted">{t.projectsIntro}</p>
              </div>

              <div
                role="group"
                aria-label={t.projectsHeading}
                className="relative inline-flex shrink-0 flex-wrap gap-1.5 rounded-xl border border-rule bg-stone/70 p-1"
              >
                {filterOptions.map((option) => {
                  const active = filter === option.key;
                  return (
                    <button
                      key={option.key}
                      type="button"
                      onClick={() => setFilter(option.key)}
                      aria-pressed={active}
                      className={`relative z-10 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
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
                <p className="text-sm font-semibold text-muted">
                  {t.flagshipLabel}
                </p>

                <div className="space-y-6">
                  <AnimatePresence mode="popLayout">
                    {visibleFlagship.map((project) => {
                      const hasPreview =
                        Boolean(project.previewImage) &&
                        !failedImages[project.id];

                      return (
                        <motion.article
                          key={project.id}
                          layout
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.98 }}
                          transition={{ duration: 0.28, ease: EASE_OUT }}
                          className="rounded-2xl border border-rule bg-card p-6 sm:p-8 space-y-6"
                        >
                          {/* Top metadata row */}
                          <div className="flex flex-col gap-4 border-b border-rule pb-5 md:flex-row md:items-start md:justify-between">
                            <div className="space-y-2">
                              <div className="flex flex-wrap items-baseline gap-3">
                                <h3
                                  style={{ fontFamily: 'var(--font-display)' }}
                                  className="text-2xl font-bold tracking-tight text-ink sm:text-[1.65rem]"
                                >
                                  {project.title[lang]}
                                </h3>
                                <span className="text-sm tabular-nums text-muted">
                                  {project.year}
                                </span>
                                {project.role && (
                                  <span className="text-sm font-medium text-pine">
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

                          {/* Body: Problem / Architecture / Outcome + Real Preview */}
                          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                            <div className="lg:col-span-7 space-y-4">
                              <dl className="space-y-3 text-sm leading-relaxed">
                                {project.problem && (
                                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-3">
                                    <dt className="sm:col-span-3 font-semibold text-ink">
                                      {t.problemLabel}
                                    </dt>
                                    <dd className="sm:col-span-9 text-muted">
                                      {project.problem[lang]}
                                    </dd>
                                  </div>
                                )}
                                {project.solution && (
                                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-3">
                                    <dt className="sm:col-span-3 font-semibold text-ink">
                                      {t.solutionLabel}
                                    </dt>
                                    <dd className="sm:col-span-9 text-muted">
                                      {project.solution[lang]}
                                    </dd>
                                  </div>
                                )}
                                {project.outcome && (
                                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-3">
                                    <dt className="sm:col-span-3 font-semibold text-pine">
                                      {t.outcomeLabel}
                                    </dt>
                                    <dd className="sm:col-span-9 font-medium text-ink">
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

                            {/* Right Column: Real GitHub UI Preview or Production Architecture Panel */}
                            <div className="lg:col-span-5">
                              {hasPreview && project.previewImage ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setLightbox({
                                      src: project.previewImage!,
                                      alt: project.title[lang],
                                    })
                                  }
                                  aria-label={`${t.expandPreview}: ${project.title[lang]}`}
                                  className="group relative block w-full overflow-hidden rounded-xl border border-rule bg-stone/60 text-left cursor-pointer"
                                >
                                  <img
                                    src={project.previewImage}
                                    alt={project.title[lang]}
                                    loading="lazy"
                                    onError={() =>
                                      setFailedImages((prev) => ({
                                        ...prev,
                                        [project.id]: true,
                                      }))
                                    }
                                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                                  />
                                  <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1.5 rounded-lg border border-rule bg-card/92 px-2.5 py-1 text-xs font-medium text-ink backdrop-blur-xs">
                                    <Expand
                                      className="size-3"
                                      aria-hidden="true"
                                    />
                                    <span>{t.expandPreview}</span>
                                  </span>
                                </button>
                              ) : project.architectureSpecs ? (
                                <div className="rounded-xl border border-rule bg-stone/55 p-4 space-y-3">
                                  <div className="flex items-center justify-between gap-2">
                                    <p className="text-xs font-semibold text-pine">
                                      {t.productionPanelLabel}
                                    </p>
                                    {project.liveUrl && (
                                      <a
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group inline-flex items-center gap-1 text-xs font-medium text-ink hover:text-pine hover:underline underline-offset-4"
                                      >
                                        <span>{t.openLiveApp}</span>
                                        <ArrowUpRight
                                          className="size-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                          aria-hidden="true"
                                        />
                                      </a>
                                    )}
                                  </div>
                                  <dl className="space-y-2 text-xs">
                                    {project.architectureSpecs.map((spec) => (
                                      <div
                                        key={spec.label.en}
                                        className="border-t border-rule/80 pt-2"
                                      >
                                        <dt className="font-semibold text-ink">
                                          {spec.label[lang]}
                                        </dt>
                                        <dd className="text-muted mt-0.5">
                                          {spec.value}
                                        </dd>
                                      </div>
                                    ))}
                                  </dl>
                                </div>
                              ) : null}
                            </div>
                          </div>
                        </motion.article>
                      );
                    })}
                  </AnimatePresence>
                </div>
              </div>
            )}

            {/* Other Builds */}
            {visibleOther.length > 0 && (
              <div className="space-y-4 pt-2">
                <p className="text-sm font-semibold text-muted">
                  {t.otherLabel}
                </p>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <AnimatePresence mode="popLayout">
                    {visibleOther.map((project) => (
                      <motion.article
                        key={project.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.24, ease: EASE_OUT }}
                        className="flex flex-col justify-between gap-4 rounded-xl border border-rule bg-card/85 p-5 hover:border-pine/45 transition-colors"
                      >
                        <div className="space-y-2">
                          <div className="flex items-baseline justify-between gap-3">
                            <h3
                              style={{ fontFamily: 'var(--font-display)' }}
                              className="text-lg font-bold tracking-tight text-ink"
                            >
                              {project.title[lang]}
                            </h3>
                            <span className="shrink-0 text-xs tabular-nums text-muted">
                              {project.year}
                            </span>
                          </div>
                          <p className="text-sm leading-relaxed text-muted">
                            {project.summary[lang]}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-rule/80 pt-3">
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

          {/* Education, Activities, Certificates, Skills */}
          <motion.section
            id="background"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.38, ease: EASE_OUT }}
            className="border-b border-rule py-14 md:py-20 space-y-12"
          >
            <h2
              style={{ fontFamily: 'var(--font-display)' }}
              className="text-3xl font-bold tracking-tight text-ink sm:text-[2.2rem]"
            >
              {t.backgroundHeading}
            </h2>

            {/* Chronological Timeline: Education + Activities */}
            <div className="grid grid-cols-1 gap-6 border-t border-rule pt-8 md:grid-cols-12 md:gap-8">
              <h3 className="md:col-span-4 text-sm font-semibold text-muted">
                {t.timelineHeading}
              </h3>

              <div className="md:col-span-8">
                <ol className="relative border-l border-rule pl-6 space-y-8">
                  {/* Education item */}
                  <li className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[29px] top-1.5 size-2.5 rounded-full bg-pine ring-4 ring-paper"
                    />
                    <div className="space-y-1.5 max-w-[62ch]">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p
                          style={{ fontFamily: 'var(--font-display)' }}
                          className="text-xl font-bold text-ink"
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

                  {/* Activities */}
                  {ACTIVITIES.map((act) => (
                    <li key={act.title.en} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[29px] top-1.5 size-2.5 rounded-full border-2 border-pine bg-paper ring-4 ring-paper"
                      />
                      <div className="space-y-1.5 max-w-[62ch]">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="text-base font-semibold text-ink">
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

            {/* Technical Stack: Core vs Supporting */}
            <div className="grid grid-cols-1 gap-6 border-t border-rule pt-8 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-4 space-y-2">
                <h3 className="text-sm font-semibold text-muted">
                  {t.skillsHeading}
                </h3>
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="size-2.5 rounded-sm bg-pine-soft border border-pine/30"
                    />
                    <span>{t.coreStackLabel}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="size-2.5 rounded-sm bg-stone border border-rule"
                    />
                    <span>{t.supportingStackLabel}</span>
                  </span>
                </div>
              </div>

              <div className="md:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.label.en}
                    className="rounded-xl border border-rule bg-card/85 p-4 space-y-3"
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

            {/* Certificates */}
            <div className="grid grid-cols-1 gap-4 border-t border-rule pt-8 md:grid-cols-12 md:gap-8">
              <h3 className="md:col-span-4 text-sm font-semibold text-muted">
                {t.certificatesHeading}
              </h3>
              <div className="md:col-span-8 space-y-3 max-w-[62ch]">
                {CERTIFICATES.map((group) => (
                  <div
                    key={group.year}
                    className="grid grid-cols-1 gap-1.5 rounded-xl border border-rule bg-card/70 px-4 py-3 sm:grid-cols-12 sm:gap-4"
                  >
                    <span className="sm:col-span-2 text-sm font-semibold tabular-nums text-pine">
                      {group.year}
                    </span>
                    <ul className="sm:col-span-10 space-y-1 text-sm text-ink">
                      {group.items.map((cert) => (
                        <li key={cert}>{cert}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Contact */}
          <motion.section
            id="contact"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.38, ease: EASE_OUT }}
            className="py-14 md:py-20"
          >
            <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-7 space-y-6 max-w-[58ch]">
                <div className="space-y-3">
                  <h2
                    style={{ fontFamily: 'var(--font-display)' }}
                    className="text-3xl font-bold tracking-tight text-ink sm:text-[2.2rem]"
                  >
                    {t.contactHeading}
                  </h2>
                  <p className="text-base leading-relaxed text-muted">
                    {t.contactIntro}
                  </p>
                </div>

                <form
                  onSubmit={handleContactSubmit}
                  noValidate
                  className="rounded-2xl border border-rule bg-card p-5 sm:p-6 space-y-4"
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
                    className="hidden"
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
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder={t.formNamePlaceholder}
                        className="w-full rounded-lg border border-rule bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine/20 transition-colors"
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
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder={t.formEmailPlaceholder}
                        className="w-full rounded-lg border border-rule bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine/20 transition-colors"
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
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder={t.formMessagePlaceholder}
                      className="w-full resize-y rounded-lg border border-rule bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine/20 transition-colors"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="submit"
                      disabled={formState.status === 'sending'}
                      className="inline-flex items-center justify-center rounded-lg bg-pine px-5 py-2.5 text-sm font-medium text-paper hover:bg-ink disabled:opacity-60 transition-colors cursor-pointer"
                    >
                      {formState.status === 'sending'
                        ? t.formSending
                        : t.formSubmit}
                    </button>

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
                </form>
              </div>

              <div className="md:col-span-5 space-y-5 md:pl-8 md:border-l md:border-rule">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center justify-center rounded-lg border border-rule bg-card px-4 py-2 text-sm font-medium text-ink hover:border-pine hover:text-pine transition-colors"
                  >
                    {t.sendEmail}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-lg border border-rule bg-stone/75 px-4 py-2 text-sm font-medium text-ink hover:bg-stone transition-colors cursor-pointer"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="copied-footer"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.16 }}
                          className="inline-flex items-center gap-2 text-pine"
                        >
                          <Check className="size-3.5" aria-hidden="true" />
                          <span>{t.copied}</span>
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy-footer"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.16 }}
                          className="inline-flex items-center gap-2"
                        >
                          <Copy
                            className="size-3.5 text-muted"
                            aria-hidden="true"
                          />
                          <span>{t.copyEmail}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>

                <p className="text-sm font-semibold text-muted pt-1">
                  {t.linksLabel}
                </p>
                <ul className="space-y-2.5 text-sm font-medium">
                  <li>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="group inline-flex items-center gap-3 text-ink hover:text-pine hover:underline underline-offset-4"
                    >
                      <span className="size-8 rounded-lg border border-rule bg-card inline-flex items-center justify-center shrink-0 group-hover:border-pine/50 transition-colors">
                        <svg
                          viewBox="0 0 24 24"
                          className="size-4"
                          aria-hidden="true"
                        >
                          <path
                            fill="#EA4335"
                            d="M20 18h-2V9.25L12 13.75 6 9.25V18H4V6h1.2l6.8 5.1L18.8 6H20z"
                          />
                        </svg>
                      </span>
                      <span>{PROFILE.email}</span>
                      <ArrowUpRight
                        className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 text-ink hover:text-pine hover:underline underline-offset-4"
                    >
                      <span className="size-8 rounded-lg border border-rule bg-card inline-flex items-center justify-center shrink-0 group-hover:border-pine/50 transition-colors">
                        <svg
                          viewBox="0 0 24 24"
                          className="size-4 fill-ink"
                          aria-hidden="true"
                        >
                          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                        </svg>
                      </span>
                      <span>GitHub (Duc-bug)</span>
                      <ArrowUpRight
                        className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 text-ink hover:text-pine hover:underline underline-offset-4"
                    >
                      <span className="size-8 rounded-lg border border-rule bg-card inline-flex items-center justify-center shrink-0 group-hover:border-pine/50 transition-colors">
                        <svg
                          viewBox="0 0 24 24"
                          className="size-4"
                          aria-hidden="true"
                        >
                          <path
                            fill="#0A66C2"
                            d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z"
                          />
                        </svg>
                      </span>
                      <span>LinkedIn (thienduc07)</span>
                      <ArrowUpRight
                        className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href={PROFILE.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 text-ink hover:text-pine hover:underline underline-offset-4"
                    >
                      <span className="size-8 rounded-lg border border-rule bg-card inline-flex items-center justify-center shrink-0 group-hover:border-pine/50 transition-colors">
                        <svg
                          viewBox="0 0 24 24"
                          className="size-4"
                          aria-hidden="true"
                        >
                          <path
                            fill="#1877F2"
                            d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.69.24 2.69.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z"
                          />
                        </svg>
                      </span>
                      <span>Facebook (RgB341)</span>
                      <ArrowUpRight
                        className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                  <li>
                    <a
                      href={PROFILE.cvUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 text-pine hover:underline underline-offset-4"
                    >
                      <span className="size-8 rounded-lg border border-rule bg-card inline-flex items-center justify-center shrink-0 group-hover:border-pine/50 transition-colors">
                        <svg
                          viewBox="0 0 87.3 78"
                          className="size-4"
                          aria-hidden="true"
                        >
                          <path
                            d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z"
                            fill="#0066da"
                          />
                          <path
                            d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0 -1.2 4.5h27.5z"
                            fill="#00ac47"
                          />
                          <path
                            d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z"
                            fill="#ea4335"
                          />
                          <path
                            d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z"
                            fill="#00832d"
                          />
                          <path
                            d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z"
                            fill="#2684fc"
                          />
                          <path
                            d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z"
                            fill="#ffba00"
                          />
                        </svg>
                      </span>
                      <span>{t.cvLinkLabel}</span>
                      <ArrowUpRight
                        className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </motion.section>
        </main>

        <footer className="border-t border-rule py-8">
          <div className="mx-auto flex max-w-[1060px] items-center justify-between px-5 text-sm text-muted sm:px-8">
            <p>© 2026 {PROFILE.name}</p>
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
