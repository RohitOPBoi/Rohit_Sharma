import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from '@phosphor-icons/react';
import { WorkDripping } from '../components/WorkDripping';
import { expertiseData } from '../data/expertise';

gsap.registerPlugin(ScrollTrigger);

export const PinnedWorkSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const workPanelRef = useRef<HTMLDivElement | null>(null);

  const tickerItems = [
    'MULTI-AGENT',
    'DIGITAL TWINS',
    'PYTORCH',
    'FASTAPI',
    'THREE.JS',
    'OPENCV',
    'DOCKER',
  ];
  const [activeTicker, setActiveTicker] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTicker((prev) => (prev + 1) % tickerItems.length);
    }, 1000);
    return () => clearInterval(timer);
  }, [tickerItems.length]);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    const workPanel = workPanelRef.current;
    if (!container || !track) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: '+=150%',
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      tl.to(track, {
        x: '-100vw',
        ease: 'power3.inOut',
      });

      if (workPanel) {
        tl.fromTo(
          workPanel,
          { scale: 0.94 },
          { scale: 1, ease: 'expo.out' },
          0
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="expertise"
      ref={containerRef}
      className="relative w-full h-screen bg-[#0A0A0A]/55 text-[#F1E8E0] overflow-hidden select-none border-t border-white/10"
    >
      <div
        ref={trackRef}
        className="flex flex-row w-[200vw] h-full will-change-transform"
      >
        {/* ========================================================= */}
        {/* PANEL 1: EXPERTISE & ENGINEERING STACK BUBBLES            */}
        {/* ========================================================= */}
        <div className="w-[100vw] h-full flex flex-col justify-center px-6 sm:px-12 md:px-16 lg:px-24 py-12 relative shrink-0 overflow-y-auto">
          <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start relative z-20">
            {/* Left Column */}
            <div className="lg:col-span-5 flex flex-col space-y-6">
              <div className="overflow-hidden">
                <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight leading-[0.95] text-[#F1E8E0]">
                  EXPERTISE
                </h2>
              </div>

              <p className="font-sans text-sm sm:text-base leading-relaxed text-[#9A9A9A] max-w-md">
                {expertiseData.introBody}
              </p>

              {/* Interactive Floating AI & ML Engineering Stack Bubbles */}
              <div className="pt-2">
                <div className="flex flex-wrap gap-2.5">
                  {expertiseData.stackBubbles.map((bubble) => (
                    <div
                      key={bubble.name}
                      style={
                        {
                          '--float-dur': `${bubble.floatDuration}s`,
                          '--float-delay': `${bubble.floatDelay}s`,
                        } as React.CSSProperties
                      }
                      className="animate-bubble-float group/bubble flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#111111]/90 border border-white/10 hover:border-[#C9B17C] hover:bg-[#181714] hover:scale-110 hover:-translate-y-1 hover:shadow-[0_0_24px_rgba(201,177,124,0.28)] transition-[transform,border-color,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-default"
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/bubble:scale-125"
                        style={{
                          backgroundColor: bubble.accent,
                          boxShadow: `0 0 8px ${bubble.accent}80`,
                        }}
                      />
                      <span className="text-[9px] font-mono tracking-wider text-[#9A9A9A] group-hover/bubble:text-[#C9B17C] transition-colors duration-200">
                        {bubble.category}
                      </span>
                      <span className="text-xs font-mono font-medium text-[#F1E8E0] group-hover/bubble:text-[#DFD2AC] transition-colors duration-200">
                        {bubble.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Expertise Domain Rows */}
            <div className="lg:col-span-7 flex flex-col divide-y divide-white/10 border-y border-white/10">
              {expertiseData.rows.map((row) => (
                <div
                  key={row.index}
                  className="group relative py-5 sm:py-6 px-4 transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-white/[0.03] hover:translate-x-1"
                >
                  <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#C9B17C] scale-y-0 group-hover:scale-y-100 origin-center transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]" />

                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span className="font-mono text-xs sm:text-sm text-[#C9B17C] font-semibold mt-0.5">
                        {row.index}
                      </span>

                      <div className="space-y-1.5">
                        <h3 className="font-sans font-bold text-lg sm:text-xl text-[#F1E8E0] tracking-wide group-hover:text-[#C9B17C] transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]">
                          {row.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#9A9A9A] font-sans leading-relaxed max-w-xl">
                          {row.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {row.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] text-[#9A9A9A] border border-white/5"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="text-[#9A9A9A] group-hover:text-[#C9B17C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-[transform,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                      <ArrowUpRight size={18} weight="bold" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* PANEL 2: WORK TITLE                                       */}
        {/* ========================================================= */}
        <div
          id="work"
          ref={workPanelRef}
          className="w-[100vw] h-full flex flex-col justify-between px-6 sm:px-12 md:px-16 lg:px-24 py-12 relative shrink-0 bg-[#0A0A0A]/45"
        >
          {/* Center: Dripping Gold "WORK" */}
          <div className="w-full flex items-center justify-center my-auto">
            <WorkDripping />
          </div>

          {/* Bottom: Marquee Strip */}
          <div className="w-full max-w-6xl mx-auto pb-4">
            <div
              data-cursor="difference"
              className="w-full overflow-hidden py-3 bg-[#111111]/80 rounded-full border border-white/10 backdrop-blur-md cursor-pointer"
            >
              <div className="flex items-center whitespace-nowrap animate-marquee">
                <span className="text-xs sm:text-sm font-mono tracking-widest text-white uppercase px-6">
                  AGENTIC AI • MULTI-AGENT ORCHESTRATION • DIGITAL TWINS • COMPUTER VISION • PRODUCTION ML •
                </span>
                <span className="text-xs sm:text-sm font-mono tracking-widest text-white uppercase px-6">
                  AGENTIC AI • MULTI-AGENT ORCHESTRATION • DIGITAL TWINS • COMPUTER VISION • PRODUCTION ML •
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
