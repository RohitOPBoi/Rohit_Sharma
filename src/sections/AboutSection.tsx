import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AboutAvatarCanvas } from '../components/AboutAvatarCanvas';
import { aboutData } from '../data/about';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const avatarWrapRef = useRef<HTMLDivElement | null>(null);
  const bloomAuraRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsPlaying(true);
      return;
    }

    const ctx = gsap.context(() => {
      // Bottom-origin blooming entrance + trigger walking-to-greeting sprite sequence
      if (avatarWrapRef.current) {
        gsap.fromTo(
          avatarWrapRef.current,
          { opacity: 0, y: 84, scale: 0.72, transformOrigin: '50% 100%' },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.0,
            ease: 'expo.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 76%',
              once: true,
              onEnter: () => setIsPlaying(true),
            },
          }
        );
      }

      if (bloomAuraRef.current) {
        gsap.fromTo(
          bloomAuraRef.current,
          { opacity: 0, scale: 0.45, y: 40 },
          {
            opacity: 0.9,
            scale: 1,
            y: 0,
            duration: 1.2,
            ease: 'expo.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: section,
              start: 'top 76%',
              once: true,
            },
          }
        );
      }

      if (contentRef.current) {
        const items = contentRef.current.querySelectorAll('.about-item');
        gsap.fromTo(
          items,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: 'expo.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 74%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full min-h-[88svh] bg-transparent text-[#F1E8E0] py-24 md:py-36 border-t border-white/10 select-none overflow-hidden flex items-center"
    >
      <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left: Still 2D Retro Pixel Avatar Blooming Upward from Bottom */}
        <div className="lg:col-span-5 w-full flex justify-center relative overflow-hidden pt-6">
          <div
            ref={bloomAuraRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[340px] h-[340px] rounded-full"
            style={{
              background:
                'radial-gradient(circle at 50% 62%, rgba(201, 177, 124, 0.2), rgba(201, 177, 124, 0.05) 45%, transparent 72%)',
            }}
          />
          <div ref={avatarWrapRef} className="relative z-10 w-full">
            <AboutAvatarCanvas isPlaying={isPlaying} />
          </div>
        </div>

        {/* Right: Concise Bio and Experience */}
        <div ref={contentRef} className="lg:col-span-7 space-y-10">
          <div className="space-y-5 max-w-2xl">
            <h2 className="about-item font-display text-4xl sm:text-5xl md:text-[3.5rem] uppercase tracking-tight text-[#F1E8E0] leading-[0.96]">
              {aboutData.headlineParts.map((part, idx) => (
                <span
                  key={idx}
                  className={part.highlight ? 'text-[#C9B17C]' : undefined}
                >
                  {part.text}
                </span>
              ))}
            </h2>

            <p className="about-item font-sans text-base sm:text-lg text-[#F1E8E0]/85 leading-relaxed">
              {aboutData.bio}
            </p>
          </div>

          <div className="about-item grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-7 pt-8 border-t border-white/10">
            {aboutData.experiences.map((exp) => (
              <div
                key={`${exp.role}-${exp.org}`}
                className="group space-y-1.5 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-x-1"
              >
                <span className="block font-mono text-[10px] tracking-[0.2em] text-[#C9B17C] uppercase">
                  {exp.org} · {exp.period}
                </span>
                <h3 className="font-sans font-semibold text-base sm:text-lg text-[#F1E8E0] group-hover:text-[#DFD2AC] transition-colors duration-200">
                  {exp.role}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#9A9A9A] leading-relaxed">
                  {exp.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
