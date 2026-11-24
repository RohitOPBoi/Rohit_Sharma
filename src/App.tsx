import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { SmoothScrollProvider } from './context/SmoothScrollContext';
import { AmbientFieldBackground } from './components/AmbientFieldBackground';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';

import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { PinnedWorkSection } from './sections/PinnedWorkSection';
import { ProjectStackSection } from './sections/ProjectStackSection';
import { ResearchSection } from './sections/ResearchSection';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export const App: React.FC = () => {
  const [preloaderDone, setPreloaderDone] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scroll and synchronize with GSAP ScrollTrigger
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis: Lenis | null = null;
    let updateLenis: ((time: number) => void) | null = null;

    const setup = () => {
      if (mediaQuery.matches) {
        if (lenis) {
          lenis.destroy();
          lenis = null;
          lenisRef.current = null;
        }
        if (updateLenis) {
          gsap.ticker.remove(updateLenis);
          updateLenis = null;
        }
        return;
      }

      if (lenis) return;

      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.5,
      });

      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);

      updateLenis = (time: number) => {
        lenis?.raf(time * 1000);
      };

      gsap.ticker.add(updateLenis);
      gsap.ticker.lagSmoothing(0);
    };

    setup();
    mediaQuery.addEventListener?.('change', setup);

    return () => {
      mediaQuery.removeEventListener?.('change', setup);
      if (lenis) lenis.destroy();
      lenisRef.current = null;
      if (updateLenis) gsap.ticker.remove(updateLenis);
    };
  }, []);

  const handlePreloaderComplete = () => {
    setPreloaderDone(true);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };

  return (
    <SmoothScrollProvider lenisRef={lenisRef}>
      <div className="relative min-h-screen bg-[#0A0A0A] text-[#F1E8E0] selection:bg-[#C9B17C]/30 selection:text-[#F1E8E0]">
        <AmbientFieldBackground />
        <CustomCursor />

        {!preloaderDone && (
          <Preloader onComplete={handlePreloaderComplete} totalFrames={144} />
        )}

        <Navbar />

        <main className="relative z-10 w-full">
          <HeroSection />
          <AboutSection />
          <PinnedWorkSection />
          <ProjectStackSection />
          <ResearchSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </SmoothScrollProvider>
  );
};

export default App;
