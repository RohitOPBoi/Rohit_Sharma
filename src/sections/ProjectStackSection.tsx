import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from '@phosphor-icons/react';
import { projectsData, ProjectItem } from '../data/projects';
import { useSmoothScroll } from '../context/SmoothScrollContext';

gsap.registerPlugin(ScrollTrigger);

const ProjectVisualDiagram: React.FC<{ id: string }> = ({ id }) => {
  if (id === 'robofleet-digital-twin') {
    return (
      <div className="w-full rounded-lg bg-[#0B0B0A] border border-white/10 p-5 space-y-4">
        <svg viewBox="0 0 320 132" className="w-full h-auto" fill="none">
          {[32, 68, 104].map((y) => (
            <line key={y} x1="16" y1={y} x2="304" y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          ))}
          {[76, 136, 196, 256].map((x) => (
            <line key={x} x1={x} y1="12" x2={x} y2="122" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          ))}
          <path d="M24 32 H136 V68 H256" stroke="#C9B17C" strokeWidth="1.75" />
          <path d="M24 104 H76 V68 H196 V32 H292" stroke="#DFD2AC" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M136 104 H256 V68" stroke="#9A9A9A" strokeWidth="1.25" strokeOpacity="0.6" />
          <rect x="130" y="62" width="12" height="12" rx="2" fill="#0A0A0A" stroke="#DFD2AC" strokeWidth="1.5" />
          <circle cx="256" cy="68" r="5" fill="#C9B17C" />
          <circle cx="76" cy="68" r="5" fill="#DFD2AC" />
          <circle cx="292" cy="32" r="4" fill="#F1E8E0" />
        </svg>
        <div className="space-y-1.5 pt-2 border-t border-white/[0.06]">
          <div className="flex justify-between font-mono text-[10px] text-[#9A9A9A]">
            <span>CHAOS RECOVERY (10 MODES)</span>
            <span className="text-[#DFD2AC]">105 / 105 PASS</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
            <div className="h-full w-full rounded-full bg-gradient-to-r from-[#8B7A4F] to-[#DFD2AC]" />
          </div>
        </div>
      </div>
    );
  }

  if (id === 'schooltwin-agent-sim') {
    return (
      <div className="w-full rounded-lg bg-[#0B0B0A] border border-white/10 p-5">
        <svg viewBox="0 0 320 132" className="w-full h-auto" fill="none">
          <rect x="96" y="8" width="128" height="28" rx="4" fill="#141412" stroke="#DFD2AC" strokeWidth="1.2" />
          <text x="160" y="25" textAnchor="middle" fill="#DFD2AC" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            4-TIER AI PRINCIPAL
          </text>
          <line x1="160" y1="36" x2="72" y2="62" stroke="#C9B17C" strokeOpacity="0.6" strokeWidth="1" />
          <line x1="160" y1="36" x2="160" y2="62" stroke="#C9B17C" strokeOpacity="0.6" strokeWidth="1" />
          <line x1="160" y1="36" x2="248" y2="62" stroke="#C9B17C" strokeOpacity="0.6" strokeWidth="1" />
          <rect x="20" y="62" width="104" height="24" rx="4" fill="#111111" stroke="rgba(255,255,255,0.16)" />
          <text x="72" y="77" textAnchor="middle" fill="#F1E8E0" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            MEMORY
          </text>
          <rect x="132" y="62" width="56" height="24" rx="4" fill="#111111" stroke="#C9B17C" strokeOpacity="0.5" />
          <text x="160" y="77" textAnchor="middle" fill="#C9B17C" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            GRAPH
          </text>
          <rect x="196" y="62" width="104" height="24" rx="4" fill="#111111" stroke="rgba(255,255,255,0.16)" />
          <text x="248" y="77" textAnchor="middle" fill="#F1E8E0" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            OLLAMA + RULES
          </text>
          <path d="M24 118 Q96 114 152 104 T296 94" stroke="#C9B17C" strokeWidth="1.75" />
          <circle cx="296" cy="94" r="3.5" fill="#DFD2AC" />
        </svg>
      </div>
    );
  }

  if (id === 'quorum-multimodal') {
    return (
      <div className="w-full rounded-lg bg-[#0B0B0A] border border-white/10 p-5">
        <svg viewBox="0 0 320 132" className="w-full h-auto" fill="none">
          <rect x="12" y="50" width="58" height="32" rx="4" fill="#141412" stroke="rgba(255,255,255,0.2)" />
          <text x="41" y="69" textAnchor="middle" fill="#F1E8E0" fontSize="9" fontFamily="JetBrains Mono, monospace">
            INPUT
          </text>
          <path d="M70 66 C92 66, 96 22, 118 22" stroke="#C9B17C" strokeWidth="1.2" />
          <path d="M70 66 H118" stroke="#DFD2AC" strokeWidth="1.6" />
          <path d="M70 66 C92 66, 96 110, 118 110" stroke="#C9B17C" strokeWidth="1.2" />

          <rect x="118" y="9" width="76" height="26" rx="4" fill="#111111" stroke="rgba(255,255,255,0.16)" />
          <text x="156" y="25" textAnchor="middle" fill="#9A9A9A" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            BRANCH A
          </text>
          <rect x="118" y="53" width="76" height="26" rx="4" fill="#191712" stroke="#DFD2AC" strokeWidth="1.4" />
          <text x="156" y="69" textAnchor="middle" fill="#DFD2AC" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            BRANCH B ★
          </text>
          <rect x="118" y="97" width="76" height="26" rx="4" fill="#111111" stroke="rgba(255,255,255,0.16)" />
          <text x="156" y="113" textAnchor="middle" fill="#9A9A9A" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            BRANCH C
          </text>

          <path d="M194 22 C214 22, 214 66, 234 66" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="3 3" />
          <path d="M194 66 H234" stroke="#DFD2AC" strokeWidth="1.75" />
          <path d="M194 110 C214 110, 214 66, 234 66" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="3 3" />

          <rect x="234" y="46" width="74" height="40" rx="4" fill="#191712" stroke="#C9B17C" strokeWidth="1.4" />
          <text x="271" y="64" textAnchor="middle" fill="#DFD2AC" fontSize="9" fontFamily="JetBrains Mono, monospace">
            VERIFIED
          </text>
          <text x="271" y="77" textAnchor="middle" fill="#C9B17C" fontSize="8" fontFamily="JetBrains Mono, monospace">
            BEST-OF-N
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full rounded-lg bg-[#0B0B0A] border border-white/10 p-5 space-y-3">
      {[
        { label: 'DDPM + U-Net', val: '13.20', pct: '30%', highlight: true },
        { label: 'StyleGAN2', val: '21.4', pct: '52%', highlight: false },
        { label: 'CycleGAN', val: '28.9', pct: '72%', highlight: false },
        { label: 'DCGAN', val: '39.6', pct: '94%', highlight: false },
      ].map((bar) => (
        <div key={bar.label} className="space-y-1">
          <div className="flex justify-between font-mono text-[10px]">
            <span className={bar.highlight ? 'text-[#DFD2AC] font-semibold' : 'text-[#9A9A9A]'}>
              {bar.label}
            </span>
            <span className={bar.highlight ? 'text-[#C9B17C]' : 'text-[#9A9A9A]'}>
              FID {bar.val}
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className={`h-full rounded-full ${
                bar.highlight ? 'bg-[#DFD2AC]' : 'bg-white/20'
              }`}
              style={{ width: bar.pct }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export const ProjectStackSection: React.FC = () => {
  const { scrollTo } = useSmoothScroll();
  const shaftRef = useRef<HTMLElement | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const leftGateRef = useRef<HTMLDivElement | null>(null);
  const rightGateRef = useRef<HTMLDivElement | null>(null);
  const drumReelRef = useRef<HTMLDivElement | null>(null);
  const rulerTicksRef = useRef<HTMLDivElement | null>(null);
  const cableFillRef = useRef<HTMLDivElement | null>(null);
  const doorNumLeftRef = useRef<HTMLSpanElement | null>(null);
  const doorNumRightRef = useRef<HTMLSpanElement | null>(null);
  const floorRefs = useRef<(HTMLDivElement | null)[]>([]);
  const callBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const shaft = shaftRef.current;
    if (!shaft) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const leftGate = leftGateRef.current;
      const rightGate = rightGateRef.current;
      const drumReel = drumReelRef.current;
      const ruler = rulerTicksRef.current;
      const cable = cableFillRef.current;
      const floors = floorRefs.current.filter((el): el is HTMLDivElement => el !== null);
      if (!leftGate || !rightGate || floors.length !== projectsData.length) return;

      gsap.set([leftGate, rightGate], { xPercent: 0 });
      floors.forEach((floor, idx) => {
        gsap.set(floor, {
          opacity: idx === 0 ? 1 : 0,
          yPercent: idx === 0 ? 0 : 16,
          scale: idx === 0 ? 1 : 0.96,
        });
        floor.style.pointerEvents = 'none';
      });
      if (drumReel) gsap.set(drumReel, { yPercent: 0 });
      if (ruler) gsap.set(ruler, { yPercent: 0 });
      if (cable) gsap.set(cable, { scaleY: 0.08 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: shaft,
          start: 'top top',
          end: () => `+=${window.innerHeight * 4.8}`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            const totalUnits = projectsData.length;
            const t = p * totalUnits;
            const floorIdx = Math.min(totalUnits - 1, Math.floor(t));
            const localT = t - floorIdx;
            const isOpen = floorIdx === totalUnits - 1 ? localT >= 0.14 : localT >= 0.14 && localT <= 0.72;

            floors.forEach((f, idx) => {
              f.style.pointerEvents = isOpen && idx === floorIdx ? 'auto' : 'none';
            });

            callBtnRefs.current.forEach((btn, idx) => {
              if (!btn) return;
              btn.dataset.active = idx === floorIdx ? 'true' : 'false';
            });

            const num = projectsData[floorIdx].number;
            if (doorNumLeftRef.current) doorNumLeftRef.current.textContent = num;
            if (doorNumRightRef.current) doorNumRightRef.current.textContent = num;
          },
        },
      });

      triggerRef.current = tl.scrollTrigger ?? null;

      if (cable) {
        tl.to(cable, { scaleY: 1, duration: 4.0, ease: 'none' }, 0);
      }

      projectsData.forEach((_, i) => {
        const start = i;

        tl.to(leftGate, { xPercent: -96, duration: 0.2, ease: 'power3.inOut' }, start);
        tl.to(rightGate, { xPercent: 96, duration: 0.2, ease: 'power3.inOut' }, start);

        if (i < projectsData.length - 1) {
          tl.to(leftGate, { xPercent: 0, duration: 0.15, ease: 'power3.inOut' }, start + 0.65);
          tl.to(rightGate, { xPercent: 0, duration: 0.15, ease: 'power3.inOut' }, start + 0.65);

          if (drumReel) {
            tl.to(drumReel, { yPercent: -(i + 1) * 25, duration: 0.2, ease: 'power3.inOut' }, start + 0.8);
          }
          if (ruler) {
            tl.to(ruler, { yPercent: -(i + 1) * 20, duration: 0.2, ease: 'power3.inOut' }, start + 0.8);
          }

          tl.to(floors[i], { yPercent: -16, opacity: 0, scale: 0.96, duration: 0.1, ease: 'power2.in' }, start + 0.8);
          tl.to(floors[i + 1], { yPercent: 0, opacity: 1, scale: 1, duration: 0.12, ease: 'expo.out' }, start + 0.88);
        }
      });

      tl.to({}, { duration: 0.8 }, 3.2);

      return () => {
        triggerRef.current = null;
      };
    });

    return () => mm.revert();
  }, []);

  const jumpToFloor = (floorIndex: number) => {
    const st = triggerRef.current;
    if (!st) return;
    const total = projectsData.length;
    const dwellUnit = floorIndex === total - 1 ? floorIndex + 0.52 : floorIndex + 0.42;
    const targetScroll = st.start + (st.end - st.start) * (dwellUnit / total);
    scrollTo(targetScroll, { duration: 1.05 });
  };

  return (
    <section
      id="projects"
      ref={shaftRef}
      className="relative w-full bg-transparent text-[#F1E8E0] border-t border-white/10 select-none overflow-hidden"
    >
      {/* DESKTOP & TABLET (>= 768px): PINNED ELEVATOR SHAFT */}
      <div className="hidden md:flex relative w-full h-[100dvh] flex-col justify-between overflow-hidden">
        {/* Layer 0: Shaft Guide Rails & Depth Ruler Ticks */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          <div className="absolute inset-y-0 left-8 lg:left-14 w-[1px] bg-white/[0.06]" />
          <div className="absolute inset-y-0 right-8 lg:right-14 w-[1px] bg-white/[0.06]" />

          <div className="absolute inset-y-0 left-10 lg:left-16 w-4 overflow-hidden opacity-40">
            <div ref={rulerTicksRef} className="flex flex-col gap-6 py-4">
              {Array.from({ length: 48 }).map((_, idx) => (
                <span
                  key={idx}
                  className={`block h-[1px] bg-[#C9B17C] ${idx % 4 === 0 ? 'w-3.5 opacity-80' : 'w-1.5 opacity-35'}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Shaft Cable & Clickable Floor Call Buttons */}
        <div className="absolute right-4 lg:right-7 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-4">
          <div className="relative w-[2px] h-28 bg-white/10 rounded-full overflow-hidden">
            <div
              ref={cableFillRef}
              className="origin-top w-full h-full bg-[#C9B17C]"
              style={{ transform: 'scaleY(0.08)' }}
            />
          </div>

          <div className="flex flex-col gap-2">
            {projectsData.map((p, idx) => (
              <button
                key={p.id}
                ref={(el) => {
                  callBtnRefs.current[idx] = el;
                }}
                type="button"
                data-active={idx === 0 ? 'true' : 'false'}
                onClick={() => jumpToFloor(idx)}
                data-cursor="pointer"
                aria-label={`Go to Floor ${p.number}: ${p.title}`}
                className="w-8 h-8 rounded-full font-mono text-[10px] tracking-wider border border-white/15 bg-[#111111]/90 text-[#9A9A9A] hover:border-[#C9B17C] hover:text-[#DFD2AC] data-[active=true]:border-[#C9B17C] data-[active=true]:bg-[#C9B17C] data-[active=true]:text-[#0A0A0A] data-[active=true]:font-bold transition-[transform,background-color,border-color,color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-110 cursor-pointer"
              >
                {p.number}
              </button>
            ))}
          </div>
        </div>

        {/* Layer 1: Clean Centered Rolling Drum Floor Counter (Zero Extra Headings) */}
        <div className="relative z-30 w-full max-w-6xl mx-auto px-14 lg:px-20 pt-24 pb-3 flex items-center justify-center">
          <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#DFD2AC] uppercase px-3 py-1 rounded bg-[#111111] border border-[#C9B17C]/35">
            <span>0</span>
            <div className="relative h-[1.25em] w-[0.8em] overflow-hidden inline-block">
              <div
                ref={drumReelRef}
                className="absolute top-0 left-0 right-0 flex flex-col items-center"
              >
                {projectsData.map((p, idx) => (
                  <span
                    key={p.id}
                    className="h-[1.25em] shrink-0 flex items-center justify-center leading-none"
                  >
                    {idx + 1}
                  </span>
                ))}
              </div>
            </div>
            <span className="text-[#9A9A9A]">/ 0{projectsData.length}</span>
          </div>
        </div>

        {/* Layer 2 & Layer 3: Spacious Project Chambers + Bi-Parting Gates */}
        <div className="relative flex-1 w-full max-w-6xl mx-auto px-12 lg:px-16 pb-10 pt-2 flex items-center justify-center">
          <div className="relative w-full h-full max-h-[600px] rounded-[10px] border border-white/10 bg-[#0D0D0D] overflow-hidden shadow-[0_32px_96px_rgba(0,0,0,0.85)]">
            {projectsData.map((project: ProjectItem, idx: number) => (
              <div
                key={project.id}
                ref={(el) => {
                  floorRefs.current[idx] = el;
                }}
                className="absolute inset-0 z-10 p-8 lg:p-12 bg-[#111111] flex flex-col justify-between"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto">
                  {/* Left: Spacious Narrative & Key Bullets */}
                  <div className="lg:col-span-7 space-y-5">
                    <h3 className="font-display text-3xl lg:text-[2.75rem] uppercase text-[#F1E8E0] tracking-tight leading-[0.98]">
                      {project.title}
                    </h3>

                    <p className="font-sans text-sm lg:text-base text-[#9A9A9A] leading-relaxed max-w-xl">
                      {project.description}
                    </p>

                    <ul className="space-y-2 pt-1">
                      {project.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 font-sans text-xs lg:text-sm text-[#F1E8E0]/85 leading-relaxed"
                        >
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C9B17C] shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Right: Architecture Diagram / Performance Graph */}
                  <div className="lg:col-span-5 flex flex-col gap-5">
                    <ProjectVisualDiagram id={project.id} />

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full text-xs font-mono bg-white/[0.05] text-[#DFD2AC] border border-white/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Metrics Bar */}
                <div className="pt-5 border-t border-white/10 flex items-center justify-between gap-6">
                  <div className="flex flex-wrap items-center gap-8 text-xs font-mono">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="flex items-baseline gap-2">
                        <span className="text-[#9A9A9A] text-[10px] tracking-wider uppercase">
                          {m.label}:
                        </span>
                        <span className="text-[#DFD2AC] font-semibold">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="pointer"
                      className="px-4 py-2 rounded-full border border-[#C9B17C]/40 text-xs font-mono text-[#DFD2AC] hover:bg-[#C9B17C] hover:text-[#0A0A0A] transition-[background-color,color] duration-200 flex items-center gap-1.5"
                    >
                      <span>VIEW CODE</span>
                      <ArrowUpRight size={14} weight="bold" />
                    </a>
                  )}
                </div>
              </div>
            ))}

            {/* Layer 3: Bi-Parting Brushed Steel & Gold Elevator Gates */}
            <div
              ref={leftGateRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 z-20 flex items-center justify-end overflow-hidden border-r-2 border-[#C9B17C]/70"
              style={{
                background: 'linear-gradient(180deg, #161616 0%, #0D0D0D 52%, #131313 100%)',
              }}
            >
              <div className="absolute inset-y-0 left-6 w-[1px] bg-white/[0.04]" />
              <div className="absolute inset-y-0 left-12 w-[1px] bg-white/[0.03]" />
              <span
                ref={doorNumLeftRef}
                className="font-display text-[14vw] leading-none text-white/[0.045] translate-x-1/2 select-none"
              >
                01
              </span>
            </div>

            <div
              ref={rightGateRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-1/2 z-20 flex items-center justify-start overflow-hidden border-l-2 border-[#C9B17C]/70"
              style={{
                background: 'linear-gradient(180deg, #161616 0%, #0D0D0D 52%, #131313 100%)',
              }}
            >
              <div className="absolute inset-y-0 right-6 w-[1px] bg-white/[0.04]" />
              <div className="absolute inset-y-0 right-12 w-[1px] bg-white/[0.03]" />
              <span
                ref={doorNumRightRef}
                className="font-display text-[14vw] leading-none text-white/[0.045] -translate-x-1/2 select-none"
              >
                01
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE & REDUCED MOTION: CLEAN OPEN VERTICAL FLOOR STACK */}
      <div className="md:hidden py-20 px-6 space-y-6">
        {projectsData.map((project: ProjectItem) => (
          <article
            key={project.id}
            className="p-6 rounded-xl bg-[#111111] border border-white/10 space-y-5"
          >
            <span className="font-mono text-[11px] tracking-[0.2em] text-[#C9B17C] uppercase block">
              {project.number}
            </span>

            <h3 className="font-display text-2xl uppercase text-[#F1E8E0] leading-tight">
              {project.title}
            </h3>

            <p className="font-sans text-sm text-[#9A9A9A] leading-relaxed">
              {project.description}
            </p>

            <ProjectVisualDiagram id={project.id} />

            <div className="flex flex-wrap gap-4 pt-3 border-t border-white/10 text-xs font-mono">
              {project.metrics.map((m) => (
                <div key={m.label}>
                  <span className="text-[#9A9A9A] mr-1">{m.label}:</span>
                  <span className="text-[#DFD2AC] font-semibold">{m.value}</span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
