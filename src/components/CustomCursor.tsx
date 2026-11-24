import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const cursorDotRef = useRef<HTMLDivElement | null>(null);
  const [cursorState, setCursorState] = useState<'normal' | 'pointer' | 'difference' | 'hidden'>('normal');
  const [isEnabled, setIsEnabled] = useState<boolean>(true);

  const posRef = useRef({ x: -100, y: -100 });
  const targetRef = useRef({ x: -100, y: -100 });
  const animIdRef = useRef<number>(0);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || isReduced) {
      setIsEnabled(false);
      return;
    }

    const render = () => {
      animIdRef.current = 0;
      const dx = targetRef.current.x - posRef.current.x;
      const dy = targetRef.current.y - posRef.current.y;

      posRef.current.x += dx * 0.22;
      posRef.current.y += dy * 0.22;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0) translate(-50%, -50%)`;
      }

      // Sleep rAF when cursor catches up to pointer (< 0.1px delta)
      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        animIdRef.current = requestAnimationFrame(render);
      }
    };

    const wake = () => {
      if (!animIdRef.current) {
        animIdRef.current = requestAnimationFrame(render);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      wake();

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const diffEl = target.closest('[data-cursor="difference"]');
      const cardEl = target.closest('[data-cursor="card"]');
      const interactiveEl = target.closest('a, button, input, textarea, [role="button"], [data-cursor="pointer"]');

      const nextState = diffEl
        ? 'difference'
        : cardEl
        ? 'hidden'
        : interactiveEl
        ? 'pointer'
        : 'normal';

      setCursorState((prev) => (prev === nextState ? prev : nextState));
    };

    const handleMouseLeave = () => {
      setCursorState('hidden');
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (animIdRef.current) cancelAnimationFrame(animIdRef.current);
    };
  }, []);

  if (!isEnabled) return null;

  const visualScale =
    cursorState === 'difference'
      ? 'scale(1)'
      : cursorState === 'pointer'
      ? 'scale(0.5)'
      : 'scale(0.22)';

  return (
    <div
      ref={cursorDotRef}
      className="fixed top-0 left-0 pointer-events-none z-50 w-16 h-16"
      style={{ transform: 'translate3d(-100px, -100px, 0)' }}
    >
      <div
        className={`w-full h-full rounded-full transition-[transform,background-color,border-color,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center justify-center ${
          cursorState === 'hidden'
            ? 'opacity-0'
            : cursorState === 'difference'
            ? 'bg-white mix-blend-difference opacity-100'
            : cursorState === 'pointer'
            ? 'bg-[#C9B17C]/25 border border-[#C9B17C] opacity-90'
            : 'bg-[#C9B17C] border border-[#0A0A0A]/40 opacity-85'
        }`}
        style={{ transform: visualScale }}
      />
    </div>
  );
};
