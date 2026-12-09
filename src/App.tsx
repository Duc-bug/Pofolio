import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { TypoAvatar } from './components/TypoAvatar';
import {
  ACTIVITIES,
  CERTIFICATES,
  EDUCATION,
  FLAGSHIP_PROJECTS,
  OTHER_BUILDS,
  PROFILE,
  SKILL_GROUPS,
  UI_COPY,
  type Lang,
  type ProjectFilter,
  type ProjectItem,
} from './data/portfolio';

const STORAGE_KEY = 'portfolio_lang';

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
        className="inline-flex items-center gap-1 text-pine hover:underline underline-offset-4"
      >
        <span>{sourceLabel}</span>
        <ArrowUpRight className="size-3.5" aria-hidden="true" />
      </a>
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-ink hover:text-pine hover:underline underline-offset-4"
        >
          <span>{liveLabel}</span>
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [copied, setCopied] = useState(false);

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

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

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
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-pine focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-paper"
      >
        {t.skipToContent}
      </a>

      {/* Sticky Top Bar */}
      <header className="sticky top-0 z-40 border-b border-rule bg-paper/92 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1040px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a
            href="#top"
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-base font-bold tracking-tight text-ink hover:text-pine transition-colors"
          >
            {PROFILE.name}
          </a>

          <div className="flex items-center gap-5 sm:gap-7">
            <nav
              aria-label="Primary"
              className="hidden sm:flex items-center gap-6 text-sm font-medium text-muted"
            >
              <a
                href="#projects"
                className="hover:text-ink transition-colors"
              >
                {t.navProjects}
              </a>
              <a
                href="#background"
                className="hover:text-ink transition-colors"
              >
                {t.navBackground}
              </a>
              <a
                href="#contact"
                className="hover:text-ink transition-colors"
              >
                {t.navContact}
              </a>
            </nav>

            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center rounded-lg border border-rule bg-stone p-0.5 text-xs font-semibold"
            >
              <button
                type="button"
                onClick={() => setLang('vi')}
                aria-pressed={lang === 'vi'}
                className={`rounded-md px-2.5 py-1 transition-colors cursor-pointer ${
                  lang === 'vi'
                    ? 'bg-pine text-paper'
                    : 'text-muted hover:text-ink'
                }`}
              >
                VI
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`rounded-md px-2.5 py-1 transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-pine text-paper'
                    : 'text-muted hover:text-ink'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      <main
        id="main-content"
        className="mx-auto max-w-[1040px] px-5 sm:px-8"
      >
        {/* Opening Hero */}
        <section
          id="top"
          className="hero-settle grid grid-cols-1 items-center gap-10 border-b border-rule py-14 md:grid-cols-12 md:gap-12 md:py-20"
        >
          <div className="md:col-span-5 flex justify-start md:justify-start">
            <TypoAvatar
              lang={lang}
              location={PROFILE.location[lang]}
              hint={t.avatarToggleHint}
            />
          </div>

          <div className="md:col-span-7 space-y-6">
            <div className="space-y-2.5">
              <p className="text-sm font-medium text-pine">
                {PROFILE.role[lang]}
              </p>
              <h1
                style={{ fontFamily: 'var(--font-display)' }}
                className="text-4xl font-bold tracking-tight text-ink sm:text-5xl md:text-[3.35rem] md:leading-[1.08]"
              >
                {PROFILE.name}
              </h1>
            </div>

            <p className="max-w-[60ch] text-base leading-relaxed text-muted sm:text-[1.0625rem]">
              {PROFILE.summary[lang]}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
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
                className="inline-flex items-center gap-1.5 rounded-lg border border-rule bg-paper px-4 py-2.5 text-sm font-medium text-ink hover:bg-stone transition-colors"
              >
                <span>{t.ctaCv}</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-rule bg-stone/70 px-4 py-2.5 text-sm font-medium text-ink hover:bg-stone transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check
                      className="size-3.5 text-pine"
                      aria-hidden="true"
                    />
                    <span className="text-pine">{t.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy
                      className="size-3.5 text-muted"
                      aria-hidden="true"
                    />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* Selected Projects */}
        <section
          id="projects"
          className="border-b border-rule py-16 md:py-20 space-y-12"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2 max-w-[58ch]">
              <h2
                style={{ fontFamily: 'var(--font-display)' }}
                className="text-3xl font-bold tracking-tight text-ink sm:text-[2.125rem]"
              >
                {t.projectsHeading}
              </h2>
              <p className="text-base text-muted">{t.projectsIntro}</p>
            </div>

            <div
              role="group"
              aria-label={t.projectsHeading}
              className="inline-flex shrink-0 flex-wrap gap-2"
            >
              {filterOptions.map((option) => {
                const active = filter === option.key;
                return (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => setFilter(option.key)}
                    aria-pressed={active}
                    className={`whitespace-nowrap rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-pine bg-pine-soft text-pine'
                        : 'border-rule bg-paper text-muted hover:text-ink hover:bg-stone/70'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Flagship rows */}
          {visibleFlagship.length > 0 && (
            <div className="space-y-4">
              <p className="text-sm font-medium text-muted">
                {t.flagshipLabel}
              </p>
              <div className="border-t border-rule">
                {visibleFlagship.map((project) => (
                  <article
                    key={project.id}
                    className="grid grid-cols-1 gap-6 border-b border-rule py-8 md:grid-cols-12 md:gap-8"
                  >
                    <div className="md:col-span-5 space-y-3">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3
                          style={{ fontFamily: 'var(--font-display)' }}
                          className="text-xl font-bold tracking-tight text-ink sm:text-2xl"
                        >
                          {project.title[lang]}
                        </h3>
                        <span className="shrink-0 text-sm tabular-nums text-muted">
                          {project.year}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-rule bg-stone/70 px-2.5 py-0.5 text-xs font-medium text-ink"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="pt-1">
                        <ProjectLinks
                          project={project}
                          sourceLabel={t.sourceCode}
                          liveLabel={t.liveDemo}
                        />
                      </div>
                    </div>

                    <div className="md:col-span-7 space-y-3 max-w-[64ch]">
                      <p className="text-base leading-relaxed text-muted">
                        {project.summary[lang]}
                      </p>
                      {project.highlight && (
                        <p className="text-sm font-medium text-pine">
                          {project.highlight[lang]}
                        </p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Other builds */}
          {visibleOther.length > 0 && (
            <div className="space-y-4 pt-2">
              <p className="text-sm font-medium text-muted">
                {t.otherLabel}
              </p>
              <div className="border-t border-rule">
                {visibleOther.map((project) => (
                  <article
                    key={project.id}
                    className="grid grid-cols-1 gap-4 border-b border-rule py-6 md:grid-cols-12 md:items-baseline md:gap-8"
                  >
                    <div className="md:col-span-4 space-y-1.5">
                      <div className="flex items-baseline gap-3">
                        <h3
                          style={{ fontFamily: 'var(--font-display)' }}
                          className="text-lg font-bold tracking-tight text-ink"
                        >
                          {project.title[lang]}
                        </h3>
                        <span className="text-xs tabular-nums text-muted">
                          {project.year}
                        </span>
                      </div>
                      <p className="text-xs text-muted">
                        {project.stack.join(', ')}
                      </p>
                    </div>

                    <p className="md:col-span-5 text-sm leading-relaxed text-muted max-w-[60ch]">
                      {project.summary[lang]}
                    </p>

                    <div className="md:col-span-3 md:flex md:justify-end">
                      <ProjectLinks
                        project={project}
                        sourceLabel={t.sourceCode}
                        liveLabel={t.liveDemo}
                      />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Education, Activities, Certificates, Skills */}
        <section
          id="background"
          className="border-b border-rule py-16 md:py-20 space-y-14"
        >
          <h2
            style={{ fontFamily: 'var(--font-display)' }}
            className="text-3xl font-bold tracking-tight text-ink sm:text-[2.125rem]"
          >
            {t.backgroundHeading}
          </h2>

          {/* Education */}
          <div className="grid grid-cols-1 gap-4 border-t border-rule pt-8 md:grid-cols-12 md:gap-8">
            <h3 className="md:col-span-4 text-sm font-semibold text-muted">
              {t.eduHeading}
            </h3>
            <div className="md:col-span-8 space-y-2 max-w-[62ch]">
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
              <p className="text-sm text-muted">{EDUCATION.coursework[lang]}</p>
            </div>
          </div>

          {/* Activities */}
          <div className="grid grid-cols-1 gap-4 border-t border-rule pt-8 md:grid-cols-12 md:gap-8">
            <h3 className="md:col-span-4 text-sm font-semibold text-muted">
              {t.activitiesHeading}
            </h3>
            <div className="md:col-span-8 space-y-6 max-w-[62ch]">
              {ACTIVITIES.map((act) => (
                <div key={act.title.en} className="space-y-1.5">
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
              ))}
            </div>
          </div>

          {/* Certificates */}
          <div className="grid grid-cols-1 gap-4 border-t border-rule pt-8 md:grid-cols-12 md:gap-8">
            <h3 className="md:col-span-4 text-sm font-semibold text-muted">
              {t.certificatesHeading}
            </h3>
            <div className="md:col-span-8 space-y-4 max-w-[62ch]">
              {CERTIFICATES.map((group) => (
                <div
                  key={group.year}
                  className="grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-4"
                >
                  <span className="sm:col-span-2 text-sm font-medium tabular-nums text-muted">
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

          {/* Skills */}
          <div className="grid grid-cols-1 gap-6 border-t border-rule pt-8 md:grid-cols-12 md:gap-8">
            <h3 className="md:col-span-4 text-sm font-semibold text-muted">
              {t.skillsHeading}
            </h3>
            <div className="md:col-span-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              {SKILL_GROUPS.map((group) => (
                <div key={group.label.en} className="space-y-2.5">
                  <h4 className="text-sm font-semibold text-ink">
                    {group.label[lang]}
                  </h4>
                  <ul className="space-y-1 text-sm text-muted">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-16 md:py-20">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-7 space-y-5 max-w-[56ch]">
              <h2
                style={{ fontFamily: 'var(--font-display)' }}
                className="text-3xl font-bold tracking-tight text-ink sm:text-[2.125rem]"
              >
                {t.contactHeading}
              </h2>
              <p className="text-base leading-relaxed text-muted">
                {t.contactIntro}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center justify-center rounded-lg bg-pine px-5 py-2.5 text-sm font-medium text-paper hover:bg-ink transition-colors"
                >
                  {t.sendEmail}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-lg border border-rule bg-stone/70 px-4 py-2.5 text-sm font-medium text-ink hover:bg-stone transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check
                        className="size-3.5 text-pine"
                        aria-hidden="true"
                      />
                      <span className="text-pine">{t.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        className="size-3.5 text-muted"
                        aria-hidden="true"
                      />
                      <span>{t.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="md:col-span-5 space-y-4 md:pl-8 md:border-l md:border-rule">
              <p className="text-sm font-semibold text-muted">
                {t.linksLabel}
              </p>
              <ul className="space-y-3 text-sm font-medium">
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 text-ink hover:text-pine hover:underline underline-offset-4"
                  >
                    <span>{PROFILE.email}</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ink hover:text-pine hover:underline underline-offset-4"
                  >
                    <span>GitHub (Duc-bug)</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ink hover:text-pine hover:underline underline-offset-4"
                  >
                    <span>LinkedIn (thienduc07)</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ink hover:text-pine hover:underline underline-offset-4"
                  >
                    <span>Facebook (RgB341)</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-pine hover:underline underline-offset-4"
                  >
                    <span>{t.cvLinkLabel}</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-rule py-8">
        <div className="mx-auto flex max-w-[1040px] flex-col gap-2 px-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© 2026 {PROFILE.name}</p>
          <p>{PROFILE.location[lang]}</p>
        </div>
      </footer>
    </div>
  );
}
