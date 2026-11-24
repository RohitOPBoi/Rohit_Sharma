import React, { useEffect } from 'react';
import { X } from '@phosphor-icons/react';
import { useSmoothScroll } from '../context/SmoothScrollContext';

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MenuOverlay: React.FC<MenuOverlayProps> = ({ isOpen, onClose }) => {
  const { scrollTo, stopScroll, startScroll } = useSmoothScroll();

  useEffect(() => {
    if (isOpen) {
      stopScroll();
      return () => startScroll();
    }
  }, [isOpen, stopScroll, startScroll]);

  const links = [
    { name: 'WORK', href: '#work' },
    { name: 'ABOUT', href: '#about' },
    { name: 'EXPERTISE', href: '#expertise' },
    { name: 'RESEARCH', href: '#research' },
    { name: 'CONTACT', href: '#contact' },
  ];

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Navigation Menu"
      className="fixed inset-0 z-50 bg-[#0C0C0C] text-[#F1E8E0] select-none flex flex-col justify-between p-8 md:p-16 animate-curtain-down"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <span className="font-script text-3xl font-bold tracking-wide text-[#F1E8E0]">
            rohit
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#C9B17C]" />
        </div>

        <button
          onClick={onClose}
          data-cursor="pointer"
          className="p-3 rounded-full border border-white/10 hover:border-[#C9B17C] text-[#F1E8E0] hover:text-[#C9B17C] transition-[transform,border-color,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-110 active:scale-95 cursor-pointer"
          aria-label="Close Menu"
        >
          <X size={22} weight="bold" />
        </button>
      </div>

      {/* Center: Navigation Links */}
      <nav className="flex flex-col items-center justify-center space-y-4 md:space-y-6 my-auto">
        {links.map((link, idx) => (
          <a
            key={link.name}
            href={link.href}
            onClick={(e) => {
              e.preventDefault();
              onClose();
              requestAnimationFrame(() => scrollTo(link.href));
            }}
            data-cursor="pointer"
            className="group text-4xl sm:text-6xl md:text-7xl font-display uppercase tracking-wider text-white/90 hover:text-[#C9B17C] transition-[transform,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 py-1 overflow-hidden"
            style={{
              animation: `menuRiseIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) ${idx * 0.05}s both`,
            }}
          >
            <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
              {link.name}
            </span>
          </a>
        ))}
      </nav>

      {/* Bottom Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-[#9A9A9A] tracking-widest uppercase max-w-7xl mx-auto w-full border-t border-white/10 pt-6 gap-4">
        <span>ROHIT SHARMA</span>
        <div className="flex items-center gap-6">
          <a
            href="https://linkedin.com/in/rohitsharma-764866340"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F1E8E0] transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
          >
            LINKEDIN
          </a>
          <a
            href="https://github.com/RohitOPBoi"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F1E8E0] transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
          >
            GITHUB
          </a>
          <a
            href="mailto:rohitvani07@gmail.com"
            className="hover:text-[#F1E8E0] transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
          >
            EMAIL
          </a>
        </div>
      </div>

      <style>{`
        @keyframes curtainDown {
          from { transform: translate3d(0, -100%, 0); opacity: 0.7; }
          to { transform: translate3d(0, 0, 0); opacity: 1; }
        }
        @keyframes menuRiseIn {
          from { opacity: 0; transform: translate3d(0, 26px, 0); }
          to { opacity: 1; transform: translate3d(0, 0, 0); }
        }
        .animate-curtain-down {
          animation: curtainDown 0.42s cubic-bezier(0.76, 0, 0.24, 1) forwards;
        }
      `}</style>
    </div>
  );
};
