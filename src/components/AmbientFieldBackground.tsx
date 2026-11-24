import React, { useEffect, useRef } from 'react';

interface FieldNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  isCream: boolean;
}

const NODE_COUNT = 72;
const LINK_DIST = 140;

export const AmbientFieldBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.25);

    const nodes: FieldNode[] = Array.from({ length: NODE_COUNT }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 22,
      vy: (Math.random() - 0.5) * 18 - 8,
      radius: 0.9 + Math.random() * 1.6,
      phase: i * 0.45,
      isCream: i % 4 === 0,
    }));

    const resize = () => {
      const prevW = width || 1;
      const prevH = height || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      for (const n of nodes) {
        n.x = (n.x / prevW) * width;
        n.y = (n.y / prevH) * height;
      }
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    let pointerX = -9999;
    let pointerY = -9999;
    let scrollOffset = window.scrollY;
    let lastScroll = window.scrollY;
    let scrollDelta = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
    };
    const onPointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };
    const onScroll = () => {
      scrollOffset = window.scrollY;
      scrollDelta += (scrollOffset - lastScroll) * 0.25;
      lastScroll = scrollOffset;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('scroll', onScroll, { passive: true });

    let rafId = 0;
    let isTabVisible = !document.hidden;
    let lastTime = performance.now();

    const drawScene = (now: number, dt: number) => {
      ctx.clearRect(0, 0, width, height);

      const t = now * 0.00035;

      // 1. Subtle drifting warm-gold atmospheric light currents
      const gx1 = width * (0.28 + 0.18 * Math.sin(t * 0.9));
      const gy1 = height * (0.32 + 0.16 * Math.cos(t * 0.7));
      const grad1 = ctx.createRadialGradient(gx1, gy1, 0, gx1, gy1, Math.max(width, height) * 0.45);
      grad1.addColorStop(0, 'rgba(201, 177, 124, 0.055)');
      grad1.addColorStop(0.5, 'rgba(201, 177, 124, 0.015)');
      grad1.addColorStop(1, 'rgba(10, 10, 10, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const gx2 = width * (0.74 + 0.16 * Math.cos(t * 0.8));
      const gy2 = height * (0.68 + 0.18 * Math.sin(t * 0.65));
      const grad2 = ctx.createRadialGradient(gx2, gy2, 0, gx2, gy2, Math.max(width, height) * 0.4);
      grad2.addColorStop(0, 'rgba(223, 210, 172, 0.038)');
      grad2.addColorStop(1, 'rgba(10, 10, 10, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // Smoothly decay scroll impulse
      const appliedScroll = scrollDelta * 0.28;
      scrollDelta *= 0.85;

      // 2. Advance flowing nodes
      if (!prefersReduced) {
        for (const n of nodes) {
          const flowX = Math.sin(t * 1.8 + n.phase + n.y * 0.004) * 14;
          const flowY = Math.cos(t * 1.5 + n.phase + n.x * 0.004) * 10;
          n.x += (n.vx + flowX) * dt;
          n.y += (n.vy + flowY) * dt - appliedScroll * (0.35 + n.radius * 0.2);

          // Gentle cursor wake
          const dx = n.x - pointerX;
          const dy = n.y - pointerY;
          const distSq = dx * dx + dy * dy;
          if (distSq > 1 && distSq < 25600) {
            const dist = Math.sqrt(distSq);
            const push = (1 - dist / 160) * 18 * dt;
            n.x += (dx / dist) * push;
            n.y += (dy / dist) * push;
          }

          if (n.x < -20) n.x = width + 20;
          else if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height + 20;
          else if (n.y > height + 20) n.y = -20;
        }
      }

      // 3. Connect nearby constellation filaments
      ctx.lineWidth = 0.65;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK_DIST * LINK_DIST) {
            const alpha = (1 - Math.sqrt(d2) / LINK_DIST) * 0.14;
            ctx.strokeStyle = `rgba(201, 177, 124, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // 4. Draw luminous particles
      for (const n of nodes) {
        ctx.fillStyle = n.isCream ? 'rgba(241, 232, 224, 0.28)' : 'rgba(201, 177, 124, 0.34)';
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!isTabVisible) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      drawScene(now, dt);
      if (!prefersReduced) {
        rafId = requestAnimationFrame(tick);
      }
    };

    if (prefersReduced) {
      drawScene(performance.now(), 0);
    } else if (isTabVisible) {
      rafId = requestAnimationFrame(tick);
    }

    const onVisibility = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible && !prefersReduced && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      } else if (!isTabVisible && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full z-0 pointer-events-none"
    />
  );
};
