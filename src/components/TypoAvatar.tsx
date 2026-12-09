import { useState } from 'react';
import type { Lang } from '../data/portfolio';

interface TypoAvatarProps {
  lang: Lang;
  location: string;
  hint: string;
}

export function TypoAvatar({ lang, location, hint }: TypoAvatarProps) {
  const [darkPlate, setDarkPlate] = useState(true);

  const ariaLabel =
    lang === 'vi'
      ? `Bảng chữ đại diện NTĐ của Nguyễn Thiện Đức. ${hint}`
      : `NTĐ typographic monogram for Nguyễn Thiện Đức. ${hint}`;

  return (
    <button
      type="button"
      onClick={() => setDarkPlate((prev) => !prev)}
      aria-label={ariaLabel}
      aria-pressed={!darkPlate}
      title={hint}
      className={`group relative w-full max-w-[280px] md:max-w-[300px] aspect-[4/5] rounded-2xl border p-6 flex flex-col justify-between text-left transition-colors duration-200 cursor-pointer select-none ${
        darkPlate
          ? 'bg-pine text-paper border-pine'
          : 'bg-stone text-ink border-rule'
      }`}
    >
      {/* Top registration row */}
      <div className="flex items-start justify-between text-xs font-medium tabular-nums">
        <span className={darkPlate ? 'text-paper/80' : 'text-muted'}>
          Duc-bug
        </span>
        <span className={darkPlate ? 'text-paper/80' : 'text-muted'}>
          2023–2027
        </span>
      </div>

      {/* Subtle architectural guide lines */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-6 top-14 bottom-16 border-y ${
          darkPlate ? 'border-paper/20' : 'border-rule'
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-14 bottom-16 left-1/2 w-px ${
          darkPlate ? 'bg-paper/15' : 'bg-rule'
        }`}
      />

      {/* Sculptural Vietnamese monogram */}
      <div className="relative my-auto py-4">
        <div
          style={{ fontFamily: 'var(--font-display)' }}
          className="font-extrabold tracking-[-0.06em] leading-[0.86]"
        >
          <span className="block text-[3.25rem] sm:text-[3.75rem]">NT</span>
          <span
            className={`block text-[5.75rem] sm:text-[6.5rem] pl-10 -mt-3 transition-colors duration-200 ${
              darkPlate ? 'text-pine-soft' : 'text-pine'
            }`}
          >
            Đ
          </span>
        </div>
      </div>

      {/* Bottom specimen metadata */}
      <div className="flex items-end justify-between gap-2 text-xs">
        <span className={darkPlate ? 'text-paper/85' : 'text-muted'}>
          {location}
        </span>
        <span
          className={`shrink-0 transition-opacity duration-200 ${
            darkPlate ? 'text-paper/75' : 'text-muted'
          }`}
        >
          {darkPlate ? 'Pine' : 'Stone'}
        </span>
      </div>
    </button>
  );
}
