import React, { useEffect, useState, useRef } from 'react';

interface PreloaderProps {
  onComplete: () => void;
  totalFrames?: number;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete, totalFrames = 144 }) => {
  const [phase, setPhase] = useState<'counter' | 'hello' | 'pixel' | 'done'>('counter');
  const [pixelStep, setPixelStep] = useState<number>(0);
  const progressTextRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPhase('done');
      onComplete();
      return;
    }

    for (let i = 0; i < Math.min(totalFrames, 36); i++) {
      const img = new Image();
      const pad = String(i).padStart(3, '0');
      img.src = `/frames/frame_${pad}.webp`;
    }

    const startTime = performance.now();
    const duration = 2600;
    let lastValue = -1;
    let animId = 0;
    let phaseTimer = 0;

    const updateCounter = (now: number) => {
      const elapsed = (now - startTime) / duration;
      let val = 0;

      if (elapsed < 0.2) {
        val = Math.floor((elapsed / 0.2) * 6);
      } else if (elapsed < 0.5) {
        val = Math.floor(6 + ((elapsed - 0.2) / 0.3) * 59);
      } else if (elapsed < 0.8) {
        val = Math.floor(65 + ((elapsed - 0.5) / 0.3) * 33);
      } else if (elapsed < 0.95) {
        val = 99;
      } else {
        val = 100;
      }

      if (val !== lastValue && progressTextRef.current) {
        lastValue = val;
        progressTextRef.current.textContent = `${val}%`;
      }

      if (elapsed >= 1.0) {
        phaseTimer = window.setTimeout(() => setPhase('hello'), 260);
        return;
      }

      animId = requestAnimationFrame(updateCounter);
    };

    animId = requestAnimationFrame(updateCounter);
    return () => {
      cancelAnimationFrame(animId);
      if (phaseTimer) window.clearTimeout(phaseTimer);
    };
  }, [totalFrames, onComplete]);

  useEffect(() => {
    if (phase === 'hello') {
      const timer = window.setTimeout(() => {
        setPhase('pixel');
      }, 1450);
      return () => window.clearTimeout(timer);
    }
  }, [phase]);

  useEffect(() => {
    if (phase === 'pixel') {
      let step = 0;
      let doneTimer = 0;
      const interval = window.setInterval(() => {
        step++;
        setPixelStep(step);
        if (step >= 7) {
          window.clearInterval(interval);
          doneTimer = window.setTimeout(() => {
            setPhase('done');
            onComplete();
          }, 140);
        }
      }, 90);

      return () => {
        window.clearInterval(interval);
        if (doneTimer) window.clearTimeout(doneTimer);
      };
    }
  }, [phase, onComplete]);

  if (phase === 'done') return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#0A0A0A] text-[#DFD2AC] select-none flex items-center justify-center">
      {phase === 'counter' && (
        <div className="relative flex flex-col items-center">
          <div className="h-24 overflow-hidden flex items-center justify-center">
            <span
              ref={progressTextRef}
              className="font-display text-6xl sm:text-7xl font-bold tracking-wider text-[#DFD2AC] tabular-nums"
            >
              0%
            </span>
          </div>

          <div className="relative w-36 h-36 mt-4 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-white/10" />
            <svg className="w-full h-full animate-spin-nonlinear" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                stroke="#DFD2AC"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
                strokeDasharray="70 200"
              />
            </svg>
          </div>
        </div>
      )}

      {phase === 'hello' && (
        <div className="relative flex flex-col items-center justify-center">
          <svg
            className="w-72 sm:w-80 h-32 text-[#DFD2AC]"
            viewBox="0 0 280 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M35,80 Q50,20 65,75 Q75,105 90,50 Q95,85 110,50 Q120,85 135,55 Q140,35 155,75 Q170,75 185,50 Q195,75 215,75 Q230,75 245,55"
              stroke="#DFD2AC"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                strokeDasharray: 400,
                strokeDashoffset: 0,
                animation: 'drawScript 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards',
              }}
            />
            <text
              x="140"
              y="85"
              fill="#DFD2AC"
              fontFamily="var(--font-script)"
              fontSize="64"
              textAnchor="middle"
              className="font-bold select-none tracking-wider opacity-95"
            >
              hello
            </text>
          </svg>
          <style>{`
            @keyframes drawScript {
              from { stroke-dashoffset: 400; opacity: 0; }
              to { stroke-dashoffset: 0; opacity: 1; }
            }
          `}</style>
        </div>
      )}

      {/* GPU-composited reveal using transform scaleX + circular scale + opacity */}
      {phase === 'pixel' && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div
            className="w-full h-[1px] bg-[#F1E8E0] transition-transform duration-100 ease-[cubic-bezier(0.16,1,0.3,1)] origin-center"
            style={{ transform: `scaleX(${Math.min(1, pixelStep * 0.16)})` }}
          />

          <div
            className="w-[150vmax] h-[150vmax] rounded-full bg-[#F1E8E0] transition-[transform,opacity] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] absolute"
            style={{
              opacity: pixelStep >= 6 ? 1 : pixelStep * 0.15,
              transform: `scale(${Math.min(1.05, pixelStep * 0.16)})`,
            }}
          />
        </div>
      )}
    </div>
  );
};
