import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { AvatarCanvas } from '../components/AvatarCanvas';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { ArrowDown } from '@phosphor-icons/react';

export const HeroSection: React.FC = () => {
  const { scrollTo } = useSmoothScroll();
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const foilRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const title = titleRef.current;
    if (!title) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      if (!prefersReduced) {
        const lines = title.querySelectorAll('.hero-line-inner');
        gsap.fromTo(
          lines,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: 'expo.out',
            clearProps: 'transform,opacity',
          }
        );
      }
    }, titleRef);

    const onAvatarFrame = (event: Event) => {
      const detail = (event as CustomEvent<{ frame: number }>).detail;
      if (!detail || !foilRef.current || prefersReduced) return;
      const pct = Math.min(100, Math.max(0, (detail.frame / 143) * 100));
      foilRef.current.style.backgroundPosition = `${pct}% 50%`;
    };

    window.addEventListener('avatar:frame', onAvatarFrame);
    return () => {
      ctx.revert();
      window.removeEventListener('avatar:frame', onAvatarFrame);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative w-full h-[100dvh] min-h-[640px] flex flex-col justify-between overflow-hidden select-none"
    >
      {/* 1. 3D Avatar Video Canvas (144-frame horizontal cursor scrubbing) */}
      <AvatarCanvas />

      {/* 2. Bare Tagline Only — No Container Box */}
      <div className="relative z-20 pt-24 sm:pt-28 lg:pt-36 px-6 sm:px-10 md:px-14 lg:px-16 pointer-events-none">
        <h1
          ref={titleRef}
          aria-label="AI & ML Engineer"
          className="uppercase drop-shadow-[0_6px_28px_rgba(0,0,0,0.65)]"
        >
          <span className="block overflow-hidden">
            <span className="hero-line-inner flex items-baseline gap-3 font-display text-[clamp(3rem,5.8vw,5.25rem)] leading-[0.88] tracking-tight text-[#F1E8E0]">
              <span>AI</span>
              <span className="text-[#C9B17C]">&amp;</span>
              <span>ML</span>
            </span>
          </span>

          <span className="block overflow-hidden mt-1">
            <span className="hero-line-inner relative inline-block font-display text-[clamp(3.25rem,6.2vw,5.5rem)] leading-[0.88] tracking-tight">
              <span
                aria-hidden="true"
                className="absolute inset-0 select-none pointer-events-none"
                style={{
                  transform: 'translate3d(3px, 3px, 0)',
                  WebkitTextStroke: '1.25px rgba(201, 177, 124, 0.45)',
                  color: 'transparent',
                }}
              >
                ENGINEER
              </span>

              <span
                ref={foilRef}
                className="relative block bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(115deg, #9F8752 0%, #C9B17C 28%, #F7EED7 50%, #DFD2AC 68%, #B39A64 100%)',
                  backgroundSize: '200% 100%',
                  backgroundPosition: '42% 50%',
                }}
              >
                ENGINEER
              </span>
            </span>
          </span>
        </h1>
      </div>

      {/* 3. Bottom Bar: Single Rotating Scroll Badge */}
      <div className="relative z-20 pb-8 sm:pb-10 md:pb-12 px-6 sm:px-10 md:px-16 flex items-end justify-end pointer-events-none">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('#about');
          }}
          data-cursor="pointer"
          aria-label="Scroll to About"
          className="pointer-events-auto relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-110 active:scale-95"
        >
          <svg
            className="w-full h-full animate-spin-nonlinear origin-center"
            viewBox="0 0 100 100"
          >
            <path
              id="circlePath"
              d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
              fill="none"
            />
            <text className="text-[9px] font-mono tracking-[0.2em] uppercase fill-[#C9B17C]">
              <textPath href="#circlePath" startOffset="0%">
                SCROLL TO EXPLORE • DISCOVER WORK •
              </textPath>
            </text>
          </svg>
          <div className="absolute inset-0 m-auto w-8 h-8 rounded-full bg-[#0A0A0A]/80 border border-[#C9B17C]/40 flex items-center justify-center text-[#DFD2AC]">
            <ArrowDown size={14} weight="bold" />
          </div>
        </a>
      </div>
    </section>
  );
};
