import type { PointerEvent } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';

export function TypoAvatar() {
  const reduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 22 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4.5, -4.5]);

  function reset() {
    mouseX.set(0);
    mouseY.set(0);
  }

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || !window.matchMedia(FINE_POINTER_QUERY).matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  return (
    <div style={{ perspective: 900 }} className="w-full max-w-[290px]">
      <motion.div
        onPointerMove={handlePointerMove}
        onPointerLeave={reset}
        onPointerCancel={reset}
        style={
          reduceMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: 'preserve-3d' }
        }
        className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-rule bg-stone sm:rounded-2xl"
      >
        <img
          src="/portrait-pixel.webp"
          alt="Nguyễn Thiện Đức"
          width={800}
          height={1000}
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-top"
        />
      </motion.div>
    </div>
  );
}
