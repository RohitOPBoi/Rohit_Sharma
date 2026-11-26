import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FileText, Trophy, GraduationCap } from '@phosphor-icons/react';
import { publicationsData, achievementsData } from '../data/research';

gsap.registerPlugin(ScrollTrigger);

export const ResearchSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const leftRef = useRef<HTMLDivElement | null>(null);
  const rightRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      if (leftRef.current) {
        gsap.fromTo(
          leftRef.current.children,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: 'expo.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 78%',
              once: true,
            },
          }
        );
      }

      if (rightRef.current) {
        gsap.fromTo(
          rightRef.current.children,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.1,
            ease: 'expo.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: rightRef.current,
              start: 'top 80%',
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
      id="research"
      ref={sectionRef}
      className="relative w-full py-24 md:py-32 bg-transparent text-[#F1E8E0] select-none border-t border-white/10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10 md:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading & Education */}
          <div ref={leftRef} className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-[#F1E8E0] leading-[0.95]">
                Honors <br />
                <span className="text-[#C9B17C]">&amp; Research</span>
              </h2>
            </div>

            <div className="p-6 rounded-xl bg-[#111111] border border-white/10 space-y-4">
              <div className="flex items-center gap-2 text-[10px] font-mono tracking-widest text-[#C9B17C] uppercase font-semibold">
                <GraduationCap size={16} weight="bold" />
                <span>EDUCATION &amp; CERTIFICATION</span>
              </div>
              <div className="space-y-1">
                <h3 className="font-sans font-semibold text-base text-[#F1E8E0]">
                  B.Tech, Artificial Intelligence &amp; Machine Learning
                </h3>
                <p className="font-sans text-xs text-[#9A9A9A]">
                  VIPS-TC, New Delhi · Aug 2024 – Jul 2028
                </p>
                <span className="inline-block pt-1 font-mono text-xs text-[#DFD2AC] font-semibold">
                  CGPA: 9.4 / 10
                </span>
              </div>
              <div className="pt-3 border-t border-white/10">
                <p className="font-sans text-xs text-[#F1E8E0]/90">
                  Machine Learning Specialization
                </p>
                <p className="font-mono text-[10px] text-[#9A9A9A] mt-0.5">
                  Stanford University / Coursera (Andrew Ng)
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Achievements & Publication */}
          <div ref={rightRef} className="lg:col-span-7 flex flex-col space-y-10">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#9A9A9A] uppercase mb-4">
                <Trophy size={16} className="text-[#C9B17C]" weight="bold" />
                <span>ACHIEVEMENTS</span>
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10">
                {achievementsData.map((ach, idx) => (
                  <div
                    key={idx}
                    className="py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:translate-x-1"
                  >
                    <div className="space-y-1">
                      <h3 className="text-base font-sans font-bold text-[#F1E8E0]">
                        {ach.title}
                      </h3>
                      <p className="text-xs font-sans text-[#C9B17C]/90">
                        {ach.issuer} · {ach.year}
                      </p>
                      <p className="text-xs font-sans text-[#9A9A9A] leading-relaxed max-w-xl">
                        {ach.description}
                      </p>
                    </div>
                    <span className="text-xs font-mono text-[#C9B17C] font-semibold shrink-0 self-start sm:self-center">
                      {ach.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#9A9A9A] uppercase mb-4">
                <FileText size={16} className="text-[#C9B17C]" weight="bold" />
                <span>PUBLICATION</span>
              </div>

              {publicationsData.map((pub) => (
                <div
                  key={pub.id}
                  className="p-6 rounded-xl bg-[#111111] border border-white/10 hover:border-[#C9B17C]/50 transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 shadow-xl"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#C9B17C] mb-2">
                    <span>{pub.conference}</span>
                    <span className="text-[#9A9A9A]">{pub.authors} · {pub.year}</span>
                  </div>

                  <h3 className="font-sans font-bold text-base sm:text-lg text-[#F1E8E0] leading-snug">
                    {pub.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm text-[#9A9A9A] leading-relaxed font-sans">
                    {pub.abstract}
                  </p>

                  <div className="mt-4 pt-3 border-t border-white/10">
                    <span className="text-xs font-mono font-medium text-[#C9B17C]">
                      {pub.metrics}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
