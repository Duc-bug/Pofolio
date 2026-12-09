import { useState, type PointerEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import type { Lang } from '../data/portfolio';

interface TypoAvatarProps {
  lang: Lang;
  location: string;
  hint: string;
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

export function TypoAvatar({ lang, location, hint }: TypoAvatarProps) {
  const [themeIndex, setThemeIndex] = useState(0);
  const theme = THEMES[themeIndex];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 22 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [5, -5]);

  function handlePointerMove(e: PointerEvent<HTMLButtonElement>) {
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

  const ariaLabel =
    lang === 'vi'
      ? `Bảng chữ đại diện Đ của Nguyễn Thiện Đức. ${hint}`
      : `Typographic monogram Đ for Nguyễn Thiện Đức. ${hint}`;

  return (
    <div style={{ perspective: 900 }} className="w-full max-w-[290px]">
      <motion.button
        type="button"
        onClick={() => setThemeIndex((prev) => (prev + 1) % THEMES.length)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        whileTap={{ scale: 0.985 }}
        aria-label={ariaLabel}
        title={hint}
        className={`group relative w-full aspect-[4/5] rounded-2xl border p-6 flex flex-col justify-between text-left transition-colors duration-200 cursor-pointer select-none ${theme.container}`}
      >
        {/* Top metadata */}
        <div className={`flex items-center justify-between text-xs font-medium tabular-nums ${theme.meta}`}>
          <span>Duc-bug</span>
          <span>2023–2027</span>
        </div>

        {/* Center geometric crosshair & centered monogram */}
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

        {/* Bottom metadata */}
        <div className={`flex items-end justify-between gap-2 text-xs ${theme.meta}`}>
          <span>{location}</span>
          <span className="shrink-0 font-medium">{theme.label}</span>
        </div>
      </motion.button>
    </div>
  );
}
