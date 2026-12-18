import { useEffect, useRef } from 'react';
import { useIsFinePointer, usePrefersReducedMotion } from '../../lib/motion';

export function CustomCursor() {
  const finePointer = useIsFinePointer();
  const reducedMotion = usePrefersReducedMotion();
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!finePointer || reducedMotion) return;
    const ring = ringRef.current;
    if (!ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let posX = -100;
    let posY = -100;
    let rafId = 0;
    let isInteractive = false;

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      ring.style.opacity = '1';

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, select, input, textarea, [data-interactive]')
      );
      if (interactive !== isInteractive) {
        isInteractive = interactive;
        ring.dataset.active = interactive ? 'true' : 'false';
      }
    };

    const onLeave = () => {
      ring.style.opacity = '0';
    };

    const tick = () => {
      posX += (mouseX - posX) * 0.18;
      posY += (mouseY - posY) * 0.18;
      const scale = isInteractive ? 1.55 : 1;
      ring.style.transform = `translate3d(${posX - 16}px, ${posY - 16}px, 0) scale(${scale})`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [finePointer, reducedMotion]);

  if (!finePointer || reducedMotion) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 w-8 h-8 rounded-full border border-[#168BFF]/60 bg-[#168BFF]/5 opacity-0 transition-[border-color,background-color,opacity] duration-150 data-[active=true]:border-[#168BFF] data-[active=true]:bg-[#168BFF]/15"
      style={{ willChange: 'transform' }}
    />
  );
}
