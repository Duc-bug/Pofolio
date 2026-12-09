import { useState, type PointerEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import type { Lang } from '../data/portfolio';

interface TypoAvatarProps {
  lang: Lang;
  location: string;
  hint: string;
  portraitLabel: string;
  monogramLabel: string;
}

type PlateTheme = 'pine' | 'ink' | 'stone';

const THEMES: {
  id: PlateTheme;
  label: string;
  container: string;
  meta: string;
  guide: string;
  ring: string;
  glyph: string;
  subName: string;
}[] = [
  {
    id: 'pine',
    label: 'Pine',
    container: 'bg-pine text-paper border-pine',
    meta: 'text-paper/80',
    guide: 'border-paper/20',
    ring: 'border-paper/25',
    glyph: 'text-paper',
    subName: 'text-pine-soft',
  },
  {
    id: 'ink',
    label: 'Ink',
    container: 'bg-ink text-paper border-ink',
    meta: 'text-paper/75',
    guide: 'border-paper/15',
    ring: 'border-paper/20',
    glyph: 'text-paper',
    subName: 'text-paper/80',
  },
  {
    id: 'stone',
    label: 'Stone',
    container: 'bg-stone text-ink border-rule',
    meta: 'text-muted',
    guide: 'border-rule',
    ring: 'border-pine/25',
    glyph: 'text-pine',
    subName: 'text-ink',
  },
];

export function TypoAvatar({
  lang,
  location,
  hint,
  portraitLabel,
  monogramLabel,
}: TypoAvatarProps) {
  const [mode, setMode] = useState<'portrait' | 'monogram'>('portrait');
  const [imgFailed, setImgFailed] = useState(false);
  const [themeIndex, setThemeIndex] = useState(0);

  const theme = THEMES[themeIndex];
  const showPortrait = mode === 'portrait' && !imgFailed;

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 22 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4.5, -4.5]);

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }

  function handlePointerLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  const monogramAriaLabel =
    lang === 'vi'
      ? `Bảng chữ đại diện Đ của Nguyễn Thiện Đức. ${hint}`
      : `Typographic monogram Đ for Nguyễn Thiện Đức. ${hint}`;

  const switchLabel = showPortrait ? monogramLabel : portraitLabel;
  const switchAriaLabel =
    lang === 'vi'
      ? `Chuyển sang chế độ ${switchLabel}`
      : `Switch to ${switchLabel} view`;

  return (
    <div style={{ perspective: 900 }} className="w-full max-w-[290px]">
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-rule bg-stone"
      >
        <AnimatePresence mode="wait" initial={false}>
          {showPortrait ? (
            <motion.div
              key="portrait"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="relative h-full w-full"
            >
              <img
                src="/portrait.jpg"
                alt="Nguyễn Thiện Đức"
                width={800}
                height={1000}
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/60 via-ink/20 to-transparent"
              />
              <div className="pointer-events-none absolute bottom-3.5 left-4 right-24 text-paper">
                <p className="text-xs font-medium text-paper/95">{location}</p>
              </div>
            </motion.div>
          ) : (
            <motion.button
              key="monogram"
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() =>
                setThemeIndex((prev) => (prev + 1) % THEMES.length)
              }
              aria-label={monogramAriaLabel}
              title={hint}
              className={`group relative h-full w-full p-6 flex flex-col justify-between text-left transition-colors duration-200 cursor-pointer select-none ${theme.container}`}
            >
              <div
                className={`flex items-center justify-between text-xs font-medium tabular-nums ${theme.meta}`}
              >
                <span>Duc-bug</span>
                <span>2023–2027</span>
              </div>

              <div
                className={`relative my-auto flex flex-col items-center justify-center py-6 border-y ${theme.guide}`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 border-l ${theme.guide}`}
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute size-40 rounded-full border ${theme.ring} transition-transform duration-300 group-hover:scale-105`}
                />

                <span
                  style={{ fontFamily: 'var(--font-display)' }}
                  className={`relative text-[6.25rem] sm:text-[6.75rem] font-bold leading-none tracking-tight transition-colors duration-200 ${theme.glyph}`}
                >
                  Đ
                </span>

                <div
                  className={`relative mt-3 flex items-center gap-4 text-xs font-semibold tracking-[0.28em] pl-[0.28em] ${theme.subName}`}
                >
                  <span>N</span>
                  <span>T</span>
                  <span>Đ</span>
                </div>
              </div>

              <div
                className={`flex items-end justify-between gap-2 pr-20 text-xs ${theme.meta}`}
              >
                <span>{location}</span>
                <span className="shrink-0 font-medium">{theme.label}</span>
              </div>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Independent mode toggle pill (only shown when portrait image is available) */}
        {!imgFailed && (
          <button
            type="button"
            onClick={() =>
              setMode((prev) => (prev === 'portrait' ? 'monogram' : 'portrait'))
            }
            aria-label={switchAriaLabel}
            className="absolute right-3 bottom-3 z-10 rounded-lg border border-rule bg-paper/90 px-2.5 py-1 text-xs font-medium text-ink backdrop-blur-xs hover:bg-card transition-colors cursor-pointer"
          >
            {switchLabel}
          </button>
        )}
      </motion.div>
    </div>
  );
}
