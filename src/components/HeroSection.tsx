import React, { useRef, useState } from 'react';
import { ArrowRight, Download, Mail, Phone } from 'lucide-react';
import { FIXED_PROFILE_PHOTO_DATA_URI } from '../constants/profilePhoto';
import { FORMATIONS, LINKS } from '../data/portfolioData';
import { gsap, useGSAP } from '../lib/gsap';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  activeFormationIndex: number;
  onResumeDownload: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeFormationIndex,
  onResumeDownload,
}) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const portraitCardRef = useRef<HTMLDivElement | null>(null);
  const portraitSheenRef = useRef<HTMLDivElement | null>(null);
  const radialPrimaryRef = useRef<HTMLDivElement | null>(null);
  const radialSecondaryRef = useRef<HTMLDivElement | null>(null);
  const [portraitErr, setPortraitErr] = useState(false);
  const { scrollToHash } = useSmoothScroll();

  const activeMeta = FORMATIONS[activeFormationIndex] ?? FORMATIONS[0];

  useGSAP(
    () => {
      const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // 1. Staggered Masked Text Reveal + Editorial Entrance Choreography
        const tl = gsap.timeline({
          defaults: { ease: 'expo.out' },
        });

        tl.fromTo(
          '.hero-ambient-layer',
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 1.35, ease: 'power2.out' },
          0
        )
          .fromTo(
            '.hero-eyebrow-mask',
            { yPercent: 115, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 0.85 },
            0.06
          )
          .fromTo(
            '.hero-mask-line',
            { yPercent: 118, rotateZ: 1.1, opacity: 0 },
            {
              yPercent: 0,
              rotateZ: 0,
              opacity: 1,
              duration: 1.05,
              stagger: 0.11,
              clearProps: 'transform',
            },
            0.14
          )
          .fromTo(
            '.hero-stagger',
            { y: 22, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.78,
              stagger: 0.085,
              clearProps: 'transform',
            },
            0.44
          )
          .fromTo(
            '#portrait-card-3d',
            { y: 28, scale: 0.955, opacity: 0 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.95,
              clearProps: 'transform',
            },
            0.28
          );

        // 2. Subtle Organic Breathing on Ambient Radial Glow
        if (radialPrimaryRef.current) {
          gsap.to(radialPrimaryRef.current, {
            x: 24,
            y: -18,
            scale: 1.07,
            duration: 9.5,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });
        }
        if (radialSecondaryRef.current) {
          gsap.to(radialSecondaryRef.current, {
            x: -22,
            y: 20,
            scale: 1.05,
            duration: 11.5,
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
          });
        }

        // 3. Smooth 3D Pointer Tilt on Executive Portrait Card (Fine Pointer)
        const card = portraitCardRef.current;
        if (card && hasFinePointer) {
          const rxTo = gsap.quickTo(card, 'rotateX', { duration: 0.42, ease: 'power3.out' });
          const ryTo = gsap.quickTo(card, 'rotateY', { duration: 0.42, ease: 'power3.out' });

          const onCardMove = (e: PointerEvent) => {
            const r = card.getBoundingClientRect();
            const nx = (e.clientX - r.left) / r.width - 0.5;
            const ny = (e.clientY - r.top) / r.height - 0.5;
            rxTo(-ny * 13);
            ryTo(nx * 13);
            if (portraitSheenRef.current) {
              portraitSheenRef.current.style.background = `linear-gradient(${
                118 + nx * 46
              }deg, transparent 20%, rgba(255,255,255,0.16) ${48 + ny * 20}%, transparent 76%)`;
            }
          };

          const onCardLeave = () => {
            rxTo(0);
            ryTo(0);
          };

          card.addEventListener('pointermove', onCardMove);
          card.addEventListener('pointerleave', onCardLeave);

          return () => {
            card.removeEventListener('pointermove', onCardMove);
            card.removeEventListener('pointerleave', onCardLeave);
          };
        }
      });
    },
    { scope: heroRef }
  );

  return (
    <section
      ref={heroRef}
      id="hero"
      data-section-index="0"
      className="relative min-h-[100dvh] flex items-center pt-[74px] sm:pt-[104px] lg:pt-[124px] pb-24 sm:pb-24 lg:pb-28 overflow-x-clip"
    >
      {/* Subtle Ambient Radial Glow Layer */}
      <div className="hero-ambient-glow hero-ambient-layer" aria-hidden="true">
        <div ref={radialPrimaryRef} className="hero-radial-primary" />
        <div ref={radialSecondaryRef} className="hero-radial-secondary" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-16 items-center">
          {/* LEFT 7 COLUMNS (Desktop) / BELOW PORTRAIT (Mobile): Editorial Typography & CTAs */}
          <div className="lg:col-span-7 order-2 lg:order-1 text-center lg:text-left">
            <div className="relative lg:pr-6">
              {/* Crisp Architectural Eyebrow Metadata */}
              <div className="hero-mask mb-3.5 sm:mb-7">
                <div className="hero-eyebrow-mask inline-flex items-center gap-3 text-center lg:text-left max-w-full">
                  <span
                    className="hidden sm:inline-block w-8 h-[1px] bg-gradient-to-r from-champagne/80 to-cyanlux/60 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.11em] sm:tracking-[0.18em] text-cyanlux/95 font-medium">
                    Key Account Manager &middot; Be-Up Tech Agency &middot; Dhaka
                  </span>
                </div>
              </div>

              {/* Tightly Tracked Masked Playfair Display Headline */}
              <h1 className="font-serif hero-headline font-semibold text-slate-50 mb-4 sm:mb-7 drop-shadow-[0_6px_30px_rgba(6,8,14,0.85)]">
                <span className="hero-mask">
                  <span className="hero-mask-line">Mainul Islam</span>
                </span>
                <span className="hero-mask">
                  <span className="hero-mask-line">
                    <em className="italic font-medium text-champagne">Anik</em>
                  </span>
                </span>
              </h1>

              {/* Concise High-Impact Executive Summary with Generous Measure */}
              <p className="hero-stagger text-[14.5px] sm:text-[17.5px] text-slate-200/88 leading-[1.68] sm:leading-[1.78] max-w-[52ch] mx-auto lg:mx-0 mb-6 sm:mb-10">
                Business Development &amp; Sales specialist driving{' '}
                <strong className="text-white font-semibold">
                  key account growth, client acquisition, and retention
                </strong>{' '}
                across IT &amp; technology services&mdash;grounded in a University of Dhaka MA in
                Information Science.
              </p>

              {/* Primary & Secondary CTAs with Subtle Magnetic Hover Effect */}
              <div className="hero-stagger grid grid-cols-1 min-[420px]:grid-cols-2 lg:flex lg:flex-wrap items-center gap-3 sm:gap-4 mb-6 sm:mb-10">
                <MagneticButton
                  as="a"
                  id="hero-resume-btn"
                  href={LINKS.resumeHref}
                  download={LINKS.resumeDownload}
                  onClick={onResumeDownload}
                  strength={0.2}
                  maxShift={9}
                  className="resume-dl-trigger btn-gold inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-3.5 sm:py-4 text-sm sm:text-[15px] tracking-[-0.01em] min-h-[48px] sm:min-h-[52px]"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Download Resume</span>
                </MagneticButton>

                <MagneticButton
                  as="a"
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToHash('#contact');
                  }}
                  strength={0.2}
                  maxShift={9}
                  className="btn-hero-secondary inline-flex items-center justify-center gap-2.5 rounded-xl px-7 py-3.5 sm:py-4 text-sm sm:text-[15px] font-semibold tracking-[-0.01em] text-slate-100 min-h-[48px] sm:min-h-[52px]"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight className="w-4 h-4 text-cyanlux shrink-0" aria-hidden="true" />
                </MagneticButton>
              </div>

              {/* Direct One-Tap Action Bar: Call, Email, WhatsApp, LinkedIn (Preserved Verbatim) */}
              <div className="hero-stagger flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 pt-5 sm:pt-7 border-t border-white/[0.09]">
                <a
                  href={LINKS.phoneHref}
                  className="quick-action-chip inline-flex items-center gap-2 rounded-xl bg-obsidian/80 backdrop-blur-md border border-white/15 hover:border-champagne/60 hover:text-champagne px-3.5 py-2 text-xs font-semibold text-slate-200 min-h-[40px]"
                  title="Call +880 1865-633433"
                >
                  <Phone className="w-3.5 h-3.5 text-champagne shrink-0" aria-hidden="true" />
                  <span>Call</span>
                </a>

                <a
                  href={LINKS.emailHref}
                  className="quick-action-chip inline-flex items-center gap-2 rounded-xl bg-obsidian/80 backdrop-blur-md border border-white/15 hover:border-cyanlux/60 hover:text-cyanlux px-3.5 py-2 text-xs font-semibold text-slate-200 min-h-[40px]"
                  title="Email mainul.anik.du@gmail.com"
                >
                  <Mail className="w-3.5 h-3.5 text-cyanlux shrink-0" aria-hidden="true" />
                  <span>Email</span>
                </a>

                <a
                  href={LINKS.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="quick-action-chip inline-flex items-center gap-2 rounded-xl bg-[#25D366]/12 backdrop-blur-md border border-[#25D366]/35 hover:bg-[#25D366]/22 hover:border-[#25D366]/70 text-emerald-300 px-3.5 py-2 text-xs font-semibold min-h-[40px]"
                  title="Chat on WhatsApp (+880 1865-633433)"
                >
                  <svg
                    className="w-3.5 h-3.5 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                  <span>WhatsApp</span>
                </a>

                <a
                  href={LINKS.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="quick-action-chip inline-flex items-center gap-2 rounded-xl bg-[#0A66C2]/18 backdrop-blur-md border border-[#0A66C2]/45 hover:bg-[#0A66C2]/28 hover:border-sky-400 text-sky-300 px-3.5 py-2 text-xs font-semibold min-h-[40px]"
                  title="LinkedIn Profile"
                >
                  <svg
                    className="w-3.5 h-3.5 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT 5 COLUMNS (Desktop) / TOP CENTERPIECE (Mobile): Fixed 3D Executive Portrait Studio Card */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
            <div className="portrait-stage w-full max-w-[206px] sm:max-w-[290px] lg:max-w-[392px]">
              <div ref={portraitCardRef} id="portrait-card-3d" className="portrait-frame-shell">
                <div className="portrait-frame-inner">
                  {/* Sculpted Portrait Aperture */}
                  <div className="relative aspect-[1/1] sm:aspect-[4/4.3] lg:aspect-[4/4.75] w-full bg-[#0A0F1C] overflow-hidden">
                    {!portraitErr ? (
                      <img
                        id="hero-portrait-img"
                        src={FIXED_PROFILE_PHOTO_DATA_URI}
                        alt="Mainul Islam Anik — Executive Portrait"
                        className="portrait-photo-img"
                        onError={() => setPortraitErr(true)}
                      />
                    ) : (
                      <div
                        id="hero-portrait-fallback"
                        className="absolute inset-0 z-[5] bg-gradient-to-b from-[#0E172A] via-[#09101E] to-[#06080E] flex flex-col items-center justify-center text-center p-5"
                      >
                        <div className="w-20 h-20 rounded-full bg-obsidian border border-champagne/60 flex items-center justify-center mb-3">
                          <span className="font-serif text-3xl font-bold text-champagne">MA</span>
                        </div>
                        <p className="font-serif text-base font-semibold text-slate-100">
                          Mainul Islam Anik
                        </p>
                      </div>
                    )}

                    {/* Multi-Layered Dark-Studio Vignette + Bottom Obsidian Fade + Glass Sheen */}
                    <div className="portrait-studio-vignette" aria-hidden="true" />
                    <div className="portrait-bottom-fade" aria-hidden="true" />
                    <div
                      ref={portraitSheenRef}
                      id="portrait-glass-sheen"
                      className="portrait-glass-sheen"
                      aria-hidden="true"
                    />

                    {/* Executive Caption Strip Blended Organically at Bottom */}
                    <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-3.5 pt-8 flex items-end justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-serif text-sm sm:text-base font-semibold text-slate-50 leading-tight truncate tracking-[-0.015em]">
                          Mainul Islam Anik
                        </p>
                        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-champagne truncate mt-0.5">
                          Key Account Manager
                        </p>
                      </div>
                      <span
                        id="hero-formation-pill"
                        className="hidden sm:inline-block font-mono text-[9.5px] uppercase tracking-[0.12em] text-cyanlux bg-[#06080E]/75 border border-cyanlux/35 backdrop-blur-md px-2.5 py-1 rounded-full shrink-0"
                      >
                        {activeMeta.code} &middot; {activeMeta.name}
                      </span>
                    </div>
                  </div>

                  {/* Executive Trust Bar */}
                  <div className="px-3.5 sm:px-4 py-2.5 sm:py-3 bg-[#070B14] border-t border-white/[0.08] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-2 h-2 rounded-full bg-emeraldstat shadow-[0_0_8px_rgba(16,185,129,0.85)] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="sm:hidden font-mono text-[10px] uppercase tracking-[0.1em] text-slate-200 whitespace-nowrap">
                        Available
                      </span>
                      <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.1em] text-slate-200 truncate">
                        Open for Partnerships
                      </span>
                    </div>
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-champagne bg-champagne/10 border border-champagne/30 px-2 py-0.5 rounded-md shrink-0">
                      Reply &lt; 24h
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
