import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp } from '@phosphor-icons/react';
import { profileData } from '../data/profile';
import { useSmoothScroll } from '../context/SmoothScrollContext';

gsap.registerPlugin(ScrollTrigger);

const WORDMARK_CHARS = 'ROHIT SHARMA'.split('');

export const Footer: React.FC = () => {
  const { scrollTo } = useSmoothScroll();
  const wordmarkRef = useRef<HTMLDivElement | null>(null);
  const letterOuterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const tapTimerRef = useRef<number | null>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReduced);

    let ctx: gsap.Context | undefined;
    if (!prefersReduced && wordmarkRef.current) {
      const letters = letterOuterRefs.current.filter(
        (el): el is HTMLSpanElement => el !== null
      );
      if (letters.length) {
        ctx = gsap.context(() => {
          gsap.fromTo(
            letters,
            { opacity: 0, y: 24 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.03,
              ease: 'expo.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: wordmarkRef.current,
                start: 'top 92%',
                once: true,
              },
            }
          );
        }, wordmarkRef);
      }
    }

    return () => {
      ctx?.revert();
      if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = wordmarkRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--glow-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--glow-y', `${e.clientY - rect.top}px`);
  };

  const handleLetterClick = (idx: number) => {
    setActiveIdx(idx);
    if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current);
    tapTimerRef.current = window.setTimeout(() => setActiveIdx(null), 900);

    const outer = letterOuterRefs.current[idx];
    if (!outer || reducedMotion) return;

    gsap.fromTo(
      outer,
      { y: 4, scale: 0.96 },
      {
        y: -6,
        scale: 1.04,
        duration: 0.38,
        ease: 'power3.out',
        onComplete: () => {
          gsap.to(outer, {
            y: 0,
            scale: 1,
            duration: 0.3,
            ease: 'power2.out',
            clearProps: 'transform',
          });
        },
      }
    );
  };

  const getLetterStyle = (idx: number): { transform: string; color: string; glowOpacity: number } => {
    if (activeIdx === null) {
      return {
        color: 'rgba(241, 232, 224, 0.06)',
        transform: 'translate3d(0, 0, 0) scale(1)',
        glowOpacity: 0,
      };
    }

    const dist = Math.abs(idx - activeIdx);

    if (dist === 0) {
      return {
        color: '#DFD2AC',
        transform: reducedMotion ? 'none' : 'translate3d(0, -16px, 0) scale(1.12)',
        glowOpacity: 1,
      };
    }

    if (dist === 1) {
      return {
        color: 'rgba(201, 177, 124, 0.44)',
        transform: reducedMotion ? 'none' : 'translate3d(0, -7px, 0) scale(1.045)',
        glowOpacity: 0.45,
      };
    }

    if (dist === 2) {
      return {
        color: 'rgba(201, 177, 124, 0.18)',
        transform: reducedMotion ? 'none' : 'translate3d(0, -2px, 0) scale(1.015)',
        glowOpacity: 0.12,
      };
    }

    return {
      color: 'rgba(241, 232, 224, 0.04)',
      transform: 'translate3d(0, 0, 0) scale(1)',
      glowOpacity: 0,
    };
  };

  return (
    <footer className="relative z-10 w-full bg-[#0A0A0A]/55 text-[#F1E8E0] select-none pt-16 pb-12 border-t border-white/10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-14 flex flex-col justify-between">
        {/* Top Info Bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-10 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="font-script text-3xl text-[#C9B17C]">rohit</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-mono">
            {profileData.socials.map((s, idx) => (
              <a
                key={idx}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="pointer"
                className="text-[#9A9A9A] hover:text-[#C9B17C] transition-colors duration-200"
              >
                {s.name} ↗
              </a>
            ))}
          </div>

          <button
            onClick={() => scrollTo(0)}
            data-cursor="pointer"
            className="flex items-center gap-2 text-xs font-mono text-[#9A9A9A] hover:text-[#C9B17C] transition-colors duration-200 cursor-pointer"
            aria-label="Back to top"
          >
            <span>BACK TO TOP</span>
            <div className="w-7 h-7 rounded-full border border-white/10 flex items-center justify-center">
              <ArrowUp size={12} weight="bold" />
            </div>
          </button>
        </div>

        {/* Display Wordmark */}
        <div
          ref={wordmarkRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setActiveIdx(null)}
          style={{ containerType: 'inline-size' }}
          className="relative py-12 md:py-16 select-none text-center"
        >
          {/* Pointer-tracked ambient radial gold bloom */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -inset-x-10 inset-y-0 transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              activeIdx !== null ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              background:
                'radial-gradient(280px circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(201, 177, 124, 0.14), rgba(201, 177, 124, 0.04) 45%, transparent 72%)',
            }}
          />

          <h2
            aria-label="ROHIT SHARMA"
            onMouseLeave={() => setActiveIdx(null)}
            className="relative z-10 font-display whitespace-nowrap text-[17.5cqw] leading-[0.8] tracking-tighter uppercase font-black"
          >
            {WORDMARK_CHARS.map((char, idx) => {
              if (char === ' ') {
                return (
                  <span key={idx} aria-hidden="true" className="inline-block w-[0.22em]">
                    {' '}
                  </span>
                );
              }
              const s = getLetterStyle(idx);
              return (
                <span
                  key={idx}
                  ref={(el) => {
                    letterOuterRefs.current[idx] = el;
                  }}
                  aria-hidden="true"
                  className="inline-block"
                >
                  <span
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => handleLetterClick(idx)}
                    style={{ transform: s.transform, color: s.color }}
                    className="relative inline-block transition-[transform,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  >
                    {/* Static pre-rendered gold glow layer animated strictly via GPU opacity */}
                    <span
                      aria-hidden="true"
                      style={{
                        opacity: s.glowOpacity,
                        textShadow:
                          '0 0 26px rgba(223, 210, 172, 0.78), 0 0 60px rgba(201, 177, 124, 0.48)',
                      }}
                      className="pointer-events-none absolute inset-0 text-transparent transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    >
                      {char}
                    </span>
                    {char}
                  </span>
                </span>
              );
            })}
          </h2>
        </div>

        {/* Bottom Credits */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-[#9A9A9A] pt-6 border-t border-white/5">
          <div>© {new Date().getFullYear()} Rohit Sharma</div>
        </div>
      </div>
    </footer>
  );
};
