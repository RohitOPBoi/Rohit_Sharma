import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MenuOverlay } from './MenuOverlay';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { List } from '@phosphor-icons/react';

export const Navbar: React.FC = () => {
  const { scrollTo } = useSmoothScroll();
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 40;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { y: -20, scale: 0.96, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.7,
          ease: 'expo.out',
          clearProps: 'transform,opacity',
        }
      );
    }, barRef);

    return () => ctx.revert();
  }, []);

  const navLinks = [
    { name: 'WORK', href: '#work' },
    { name: 'ABOUT', href: '#about' },
    { name: 'EXPERTISE', href: '#expertise' },
    { name: 'RESEARCH', href: '#research' },
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 pt-4 sm:pt-5 px-4 sm:px-6 md:px-10 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none ${
          scrolled ? '-translate-y-1.5' : 'translate-y-0'
        }`}
      >
        <div
          ref={barRef}
          className={`max-w-7xl mx-auto px-5 sm:px-7 py-2.5 sm:py-3 rounded-full flex items-center justify-between pointer-events-auto border transition-[background-color,border-color,scale] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#C9B17C]/35 ${
            scrolled
              ? 'bg-[#0A0A0A]/90 backdrop-blur-xl border-white/15 shadow-2xl shadow-black/50 scale-[0.985]'
              : 'bg-[#0A0A0A]/60 backdrop-blur-md border-white/10 shadow-lg'
          }`}
        >
          {/* Left: Signature wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#hero');
            }}
            data-cursor="pointer"
            className="group flex items-center gap-2 select-none"
          >
            <span className="font-script text-3xl font-bold tracking-wide text-[#F1E8E0] transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-[#C9B17C]">
              rohit
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C9B17C] shadow-[0_0_8px_#C9B17C]" />
          </a>

          {/* Center: Desktop Nav Links (only hovered section zooms) */}
          <nav className="hidden md:flex items-center gap-3 lg:gap-5 text-[11px] font-mono tracking-widest uppercase">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                data-cursor="pointer"
                className="nav-link-jiggle relative px-3 py-1.5 rounded-full text-[#9A9A9A] hover:text-[#DFD2AC] hover:bg-[#C9B17C]/10 transition-[color,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-95 link-draw"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right: Menu Trigger Button */}
          <button
            onClick={() => setMenuOpen(true)}
            data-cursor="pointer"
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-[#C9B17C] hover:text-[#0A0A0A] border border-white/10 hover:border-[#C9B17C] text-xs font-mono font-medium tracking-wider text-[#F1E8E0] transition-[background-color,color,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer shadow-sm"
            aria-label="Open Menu Curtain"
          >
            <List size={16} weight="bold" />
            <span>MENU</span>
          </button>
        </div>
      </header>

      <MenuOverlay isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
};
