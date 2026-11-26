import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Envelope, LinkedinLogo, GithubLogo, ArrowUpRight, CheckCircle } from '@phosphor-icons/react';
import { profileData } from '../data/profile';

gsap.registerPlugin(ScrollTrigger);

export const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const ghostWordRef = useRef<HTMLDivElement | null>(null);
  const headlineLinesRef = useRef<(HTMLSpanElement | null)[]>([]);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // Subtle GPU parallax on the restored giant "CONTACT" ghost wordmark
      if (ghostWordRef.current) {
        gsap.fromTo(
          ghostWordRef.current,
          { yPercent: 12 },
          {
            yPercent: -8,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          }
        );
      }

      const lines = headlineLinesRef.current.filter((el): el is HTMLSpanElement => el !== null);
      if (lines.length) {
        gsap.fromTo(
          lines,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.09,
            ease: 'expo.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 76%',
              once: true,
            },
          }
        );
      }

      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.querySelectorAll('.stagger-item'),
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: 'expo.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(profileData.email)}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: formState.name,
            email: formState.email,
            _replyto: formState.email,
            _subject: `Portfolio Inquiry from ${formState.name}`,
            message: formState.message,
            _template: 'table',
          }),
        }
      );

      const data = await response.json().catch(() => null);
      if (!response.ok || (data && data.success === false)) {
        throw new Error(data?.message || 'Failed to deliver message.');
      }

      setSubmitted(true);
      setFormState({ name: '', email: '', message: '' });
      window.setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Could not send message right now. Please use direct email.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full min-h-[90svh] bg-transparent text-[#F1E8E0] py-28 md:py-36 px-6 sm:px-12 md:px-16 lg:px-24 border-t border-white/10 select-none overflow-hidden"
    >
      {/* Restored Top Warm Gold Radial Glow Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80"
        style={{
          background:
            'radial-gradient(60% 55% at 50% 0%, rgba(201, 177, 124, 0.16), rgba(201, 177, 124, 0.04) 50%, transparent 78%)',
        }}
      />

      {/* Restored Giant Faint Ghost Wordmark "CONTACT" */}
      <div
        ref={ghostWordRef}
        aria-hidden="true"
        className="absolute top-12 left-1/2 -translate-x-1/2 font-display text-[19vw] leading-none text-[#F1E8E0]/[0.045] tracking-tighter pointer-events-none select-none z-0 whitespace-nowrap"
      >
        CONTACT
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div
          ref={contentRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
        >
          {/* Left Column: Headline & Direct Channels */}
          <div className="lg:col-span-6 flex flex-col space-y-8">
            <div>
              <h2 className="font-display uppercase text-4xl sm:text-5xl md:text-6xl tracking-tight leading-[0.96]">
                <span className="block overflow-hidden">
                  <span
                    ref={(el) => {
                      headlineLinesRef.current[0] = el;
                    }}
                    className="block"
                  >
                    Let&apos;s create
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span
                    ref={(el) => {
                      headlineLinesRef.current[1] = el;
                    }}
                    className="block text-[#C9B17C]"
                  >
                    something
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span
                    ref={(el) => {
                      headlineLinesRef.current[2] = el;
                    }}
                    className="block"
                  >
                    meaningful.
                  </span>
                </span>
              </h2>
            </div>

            <div className="flex flex-col space-y-3.5 pt-2">
              <a
                href={`mailto:${profileData.email}`}
                data-cursor="pointer"
                className="stagger-item group flex items-center justify-between p-4 rounded-xl bg-[#111111]/90 border border-white/10 hover:border-[#C9B17C]/60 hover:-translate-y-0.5 transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-white/5 text-[#C9B17C] flex items-center justify-center">
                    <Envelope size={20} weight="bold" />
                  </div>
                  <div>
                    <span className="block text-[9px] font-mono tracking-widest text-[#9A9A9A] uppercase">
                      EMAIL
                    </span>
                    <span className="font-mono text-xs sm:text-sm text-[#F1E8E0] font-medium group-hover:text-[#C9B17C] transition-colors duration-200">
                      {profileData.email}
                    </span>
                  </div>
                </div>
                <div className="text-[#9A9A9A] group-hover:text-[#C9B17C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-[transform,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                  <ArrowUpRight size={16} weight="bold" />
                </div>
              </a>

              {profileData.socials.map((social) => {
                const Icon = social.name === 'GitHub' ? GithubLogo : LinkedinLogo;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="pointer"
                    className="stagger-item group flex items-center justify-between p-4 rounded-xl bg-[#111111]/90 border border-white/10 hover:border-[#C9B17C]/60 hover:-translate-y-0.5 transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-lg bg-white/5 text-[#C9B17C] flex items-center justify-center">
                        <Icon size={20} weight="bold" />
                      </div>
                      <div>
                        <span className="block text-[9px] font-mono tracking-widest text-[#9A9A9A] uppercase">
                          {social.name}
                        </span>
                        <span className="font-mono text-xs sm:text-sm text-[#F1E8E0] font-medium group-hover:text-[#C9B17C] transition-colors duration-200">
                          {social.label}
                        </span>
                      </div>
                    </div>
                    <div className="text-[#9A9A9A] group-hover:text-[#C9B17C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-[transform,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                      <ArrowUpRight size={16} weight="bold" />
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-6 stagger-item">
            <div className="p-8 sm:p-10 rounded-[10px] bg-[#111111] border border-white/10 shadow-2xl relative">
              {submitted ? (
                <div className="py-16 text-center space-y-4">
                  <CheckCircle size={48} className="mx-auto text-[#C9B17C]" weight="fill" />
                  <h3 className="font-sans font-bold text-xl text-[#F1E8E0]">
                    Message Sent
                  </h3>
                  <p className="text-sm font-sans text-[#9A9A9A] max-w-xs mx-auto">
                    Thanks for reaching out. I&apos;ll reply shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="block text-[10px] font-mono tracking-widest text-[#9A9A9A] uppercase">
                      NAME
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-md bg-[#0A0A0A] border border-white/10 text-sm font-sans text-[#F1E8E0] placeholder-[#555] focus:outline-none focus:border-[#C9B17C] transition-colors duration-200"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[10px] font-mono tracking-widest text-[#9A9A9A] uppercase">
                      EMAIL
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-md bg-[#0A0A0A] border border-white/10 text-sm font-sans text-[#F1E8E0] placeholder-[#555] focus:outline-none focus:border-[#C9B17C] transition-colors duration-200"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[10px] font-mono tracking-widest text-[#9A9A9A] uppercase">
                      MESSAGE
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Tell me about your project, research, or role..."
                      className="w-full px-4 py-3 rounded-md bg-[#0A0A0A] border border-white/10 text-sm font-sans text-[#F1E8E0] placeholder-[#555] focus:outline-none focus:border-[#C9B17C] transition-colors duration-200 resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <div role="alert" className="text-xs font-mono text-red-400 bg-red-500/10 border border-red-500/25 rounded-md px-3.5 py-2.5 flex items-center justify-between gap-3">
                      <span>{errorMsg}</span>
                      <a
                        href={`mailto:${profileData.email}?subject=${encodeURIComponent(`Portfolio Inquiry from ${formState.name}`)}&body=${encodeURIComponent(formState.message)}`}
                        className="underline text-[#DFD2AC] shrink-0"
                      >
                        Open Mail App
                      </a>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    data-cursor="pointer"
                    className="w-full py-3.5 px-6 rounded-md bg-[#F2F0EC] hover:bg-[#C9B17C] text-[#0A0A0A] font-sans font-semibold text-xs tracking-wider uppercase transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.015] active:scale-[0.985] flex items-center justify-center gap-2 cursor-pointer shadow-lg disabled:opacity-50"
                  >
                    <span>{loading ? 'Sending...' : 'Send Message'}</span>
                    <ArrowUpRight size={14} weight="bold" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
