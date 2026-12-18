import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../lib/motion';

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

const OCTA_VERTICES: Point3D[] = [
  { x: 0, y: 1.35, z: 0 },
  { x: 1.25, y: 0, z: 0 },
  { x: 0, y: 0, z: 1.25 },
  { x: -1.25, y: 0, z: 0 },
  { x: 0, y: 0, z: -1.25 },
  { x: 0, y: -1.35, z: 0 },
];

const OCTA_EDGES: [number, number][] = [
  [0, 1], [0, 2], [0, 3], [0, 4],
  [5, 1], [5, 2], [5, 3], [5, 4],
  [1, 2], [2, 3], [3, 4], [4, 1],
];

export function HeroCanvas3D() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;

    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 16 : 34;

    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00035,
      vy: (Math.random() - 0.5) * 0.00035,
      r: Math.random() * 1.4 + 0.8,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const onPointerMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !rafId) {
          rafId = requestAnimationFrame(render);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    let angle = 0;
    const render = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      pointerX += (targetX - pointerX) * 0.05;
      pointerY += (targetY - pointerY) * 0.05;
      angle += 0.004;

      // 1. Subtle particle constellation
      ctx.fillStyle = 'rgba(142, 197, 255, 0.35)';
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x = (p.x + p.vx + 1) % 1;
        p.y = (p.y + p.vy + 1) % 1;
        const px = p.x * width + pointerX * 14;
        const py = p.y * height + pointerY * 14;

        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();

        if (!isMobile) {
          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const qx = q.x * width + pointerX * 14;
            const qy = q.y * height + pointerY * 14;
            const dist = Math.hypot(px - qx, py - qy);
            if (dist < 130) {
              ctx.strokeStyle = `rgba(22, 139, 255, ${0.14 * (1 - dist / 130)})`;
              ctx.lineWidth = 0.8;
              ctx.beginPath();
              ctx.moveTo(px, py);
              ctx.lineTo(qx, qy);
              ctx.stroke();
            }
          }
        }
      }

      // 2. 3D-projected geometric wireframe on right side (desktop/tablet)
      if (width >= 640) {
        const cx = width * 0.74 + pointerX * 22;
        const cy = height * 0.48 + pointerY * 18;
        const scale = Math.min(width, height) * 0.24;

        const rotY = angle + pointerX * 0.45;
        const rotX = 0.35 + pointerY * 0.35;

        const projected = OCTA_VERTICES.map((v) => {
          // Rotate Y
          const x1 = v.x * Math.cos(rotY) - v.z * Math.sin(rotY);
          const z1 = v.x * Math.sin(rotY) + v.z * Math.cos(rotY);
          // Rotate X
          const y2 = v.y * Math.cos(rotX) - z1 * Math.sin(rotX);
          const z2 = v.y * Math.sin(rotX) + z1 * Math.cos(rotX);

          const perspective = 4 / (4 + z2);
          return {
            x: cx + x1 * scale * perspective,
            y: cy + y2 * scale * perspective,
          };
        });

        ctx.strokeStyle = 'rgba(22, 139, 255, 0.22)';
        ctx.lineWidth = 1.2;
        for (const [a, b] of OCTA_EDGES) {
          ctx.beginPath();
          ctx.moveTo(projected[a].x, projected[a].y);
          ctx.lineTo(projected[b].x, projected[b].y);
          ctx.stroke();
        }

        ctx.fillStyle = 'rgba(142, 197, 255, 0.45)';
        for (const pt of projected) {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
    />
  );
}
