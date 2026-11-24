import React, { createContext, useContext, useRef, useCallback } from 'react';
import Lenis from 'lenis';

export interface ScrollToOptions {
  offset?: number;
  duration?: number;
  immediate?: boolean;
}

interface SmoothScrollContextValue {
  lenisRef: React.MutableRefObject<Lenis | null>;
  scrollTo: (target: string | number | HTMLElement, options?: ScrollToOptions) => void;
  stopScroll: () => void;
  startScroll: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

export const SmoothScrollProvider: React.FC<{
  lenisRef: React.MutableRefObject<Lenis | null>;
  children: React.ReactNode;
}> = ({ lenisRef, children }) => {
  const scrollTo = useCallback(
    (target: string | number | HTMLElement, options?: ScrollToOptions) => {
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(target, {
          duration: options?.duration ?? 1.15,
          offset: options?.offset ?? 0,
          immediate: options?.immediate ?? false,
        });
        return;
      }

      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: options?.immediate ? 'auto' : 'smooth' });
      } else if (typeof target === 'string') {
        const el = document.querySelector(target);
        el?.scrollIntoView({ behavior: options?.immediate ? 'auto' : 'smooth' });
      } else {
        target.scrollIntoView({ behavior: options?.immediate ? 'auto' : 'smooth' });
      }
    },
    [lenisRef]
  );

  const stopScroll = useCallback(() => {
    lenisRef.current?.stop();
  }, [lenisRef]);

  const startScroll = useCallback(() => {
    lenisRef.current?.start();
  }, [lenisRef]);

  return (
    <SmoothScrollContext.Provider value={{ lenisRef, scrollTo, stopScroll, startScroll }}>
      {children}
    </SmoothScrollContext.Provider>
  );
};

export const useSmoothScroll = (): SmoothScrollContextValue => {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) {
    throw new Error('useSmoothScroll must be used within SmoothScrollProvider');
  }
  return ctx;
};
