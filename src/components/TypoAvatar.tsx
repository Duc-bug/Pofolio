import type { PointerEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

interface TypoAvatarProps {
  location: string;
}

export function TypoAvatar({ location }: TypoAvatarProps) {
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

  return (
    <div style={{ perspective: 900 }} className="w-full max-w-[290px]">
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-rule bg-stone"
      >
        <img
          src="/portrait-pixel.png"
          alt="Nguyễn Thiện Đức"
          width={800}
          height={1000}
          className="h-full w-full object-cover object-top"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink/55 via-ink/15 to-transparent"
        />
        <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 text-paper">
          <p className="text-xs font-medium text-paper/95">{location}</p>
        </div>
      </motion.div>
    </div>
  );
}
