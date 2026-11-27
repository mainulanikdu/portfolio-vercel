import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { GROWTH_STAGES } from '../data/portfolioData';
import { gsap, useGSAP } from '../lib/gsap';
import { ShowcaseGrid } from './ShowcaseGrid';

interface AccountGrowthSectionProps {
  onStageTransitionBurst: () => void;
  onOpenRoleModal: (key: 'beup' | 'bansdoc', triggerEl: HTMLElement | null) => void;
}

const PILLAR_ACCENTS = [
  'bg-cyanlux/15 border-cyanlux/35 text-cyanlux',
  'bg-champagne/15 border-champagne/35 text-champagne',
  'bg-cobalt/20 border-cobalt/45 text-blue-300',
] as const;

export const AccountGrowthSection: React.FC<AccountGrowthSectionProps> = ({
  onStageTransitionBurst,
  onOpenRoleModal,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardBodyRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.growth-header-reveal', {
          y: 26,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.growth-header-reveal',
            start: 'top 86%',
            once: true,
          },
        });

        gsap.from('.growth-deck-reveal', {
          y: 28,
          opacity: 0,
          duration: 0.76,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.growth-deck-reveal',
            start: 'top 86%',
            once: true,
          },
        });

        gsap.from('.growth-showcase-header', {
          y: 22,
          opacity: 0,
          duration: 0.68,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.growth-showcase-header',
            start: 'top 88%',
            once: true,
          },
        });

        gsap.from('.growth-showcase-card', {
          y: 30,
          opacity: 0,
          duration: 0.74,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.growth-showcase-grid',
            start: 'top 86%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  const switchStage = contextSafe((nextIdx: number) => {
    if (nextIdx === activeIdx) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    onStageTransitionBurst();

    if (prefersReducedMotion || !cardBodyRef.current) {
      setActiveIdx(nextIdx);
      return;
    }

    const card = cardBodyRef.current;
    gsap.to(card, {
      opacity: 0,
      rotateX: -6,
      y: 10,
      duration: 0.16,
      ease: 'power2.in',
      onComplete: () => {
        setActiveIdx(nextIdx);
        gsap.fromTo(
          card,
          { opacity: 0, rotateX: 6, y: -10 },
          {
            opacity: 1,
            rotateX: 0,
            y: 0,
            duration: 0.3,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      },
    });
  });

  const stage = GROWTH_STAGES[activeIdx];
  const pctNum = Math.round(((activeIdx + 1) / GROWTH_STAGES.length) * 100);
  const strokeDashoffset = (175.93 * (1 - (activeIdx + 1) / GROWTH_STAGES.length)).toFixed(2);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let next: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      next = (idx + 1) % GROWTH_STAGES.length;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      next = (idx - 1 + GROWTH_STAGES.length) % GROWTH_STAGES.length;
    } else if (e.key === 'Home') {
      next = 0;
    } else if (e.key === 'End') {
      next = GROWTH_STAGES.length - 1;
    }
    if (next !== null) {
      e.preventDefault();
      tabRefs.current[next]?.focus();
      switchStage(next);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="lifecycle"
      data-section-index="1"
      className="relative py-14 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="growth-header-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8 sm:mb-10 lg:mb-11">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-cyanlux mb-3">
              <span>02 / Commercial Lifecycle</span>
              <span className="text-slate-500">&middot;</span>
              <span className="text-champagne">Growth Helix</span>
            </div>
            <h2 className="font-serif section-heading text-3xl sm:text-4xl lg:text-[3.25rem] font-semibold text-slate-50">
              Account Growth <em className="italic font-medium text-cyanlux">Engine</em>
            </h2>
          </div>
          <p className="text-[15px] sm:text-base text-slate-300 max-w-xl leading-[1.72]">
            A structured four-stage commercial methodology guiding technology prospects from initial
            qualification to enduring key account partnerships.
          </p>
        </div>

        <div className="growth-deck-reveal obsidian-card spotlight-surface rounded-3xl p-6 sm:p-8 lg:p-11">
          {/* Clickable 4-Stage Holographic Stepper Tabs */}
          <div
            role="tablist"
            aria-label="Account Growth Lifecycle Stages"
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8"
          >
            {GROWTH_STAGES.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.badge}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`growth-tab-${idx}`}
                  aria-selected={active}
                  aria-controls="growth-stage-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => switchStage(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`growth-tab text-left rounded-2xl p-3.5 sm:p-4 border transition-all ${
                    active
                      ? 'bg-cobalt/20 border-cyanlux/55 text-white shadow-cyan-soft'
                      : 'bg-white/[0.03] border-white/[0.08] text-slate-300 hover:border-white/20 hover:text-white'
                  }`}
                >
                  <span
                    className={`block font-mono text-[10px] uppercase tracking-[0.14em] mb-1 ${
                      active ? 'text-cyanlux' : 'text-slate-400'
                    }`}
                  >
                    Stage 0{idx + 1}
                  </span>
                  <span className="block text-xs sm:text-sm font-semibold leading-snug">
                    {item.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Animated Progress Track */}
          <div
            className="w-full h-1 rounded-full bg-slate-800/90 overflow-hidden mb-8"
            aria-hidden="true"
          >
            <div
              id="growth-progress-line"
              className="h-full rounded-full bg-gradient-to-r from-cyanlux via-cobalt to-champagne transition-all duration-500"
              style={{ width: `${pctNum}%` }}
            />
          </div>

          {/* Active Stage 3D Display Deck */}
          <div
            id="growth-stage-panel"
            role="tabpanel"
            aria-labelledby={`growth-tab-${activeIdx}`}
            style={{ perspective: '1000px' }}
          >
            <div
              ref={cardBodyRef}
              id="growth-card-body"
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl bg-obsidian-deep/90 border border-white/[0.08] p-6 sm:p-9"
            >
              <div className="lg:col-span-7">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs uppercase tracking-[0.14em] text-cyanlux bg-cyanlux/10 border border-cyanlux/35 px-3 py-1 rounded-full">
                      {stage.badge}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-champagne">
                      {stage.tag}
                    </span>
                  </div>
                  <div
                    className="relative w-14 h-14 shrink-0 hidden sm:flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <svg className="w-14 h-14 -rotate-90" viewBox="0 0 64 64">
                      <circle
                        cx="32"
                        cy="32"
                        r="28"
                        fill="none"
                        stroke="rgba(148,163,184,0.16)"
                        strokeWidth="4.5"
                      />
                      <circle
                        className="growth-ring-fg"
                        cx="32"
                        cy="32"
                        r="28"
                        fill="none"
                        stroke="#F5C26B"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        style={{ strokeDashoffset }}
                      />
                    </svg>
                    <span className="absolute font-mono text-[11px] font-bold text-champagne">
                      {pctNum}%
                    </span>
                  </div>
                </div>

                <h3 className="font-serif card-heading text-2xl sm:text-3xl font-semibold text-slate-50 mb-4">
                  {stage.title}
                </h3>

                <p className="text-[15px] sm:text-base text-slate-300 leading-[1.72] max-w-[58ch] mb-7">
                  {stage.desc}
                </p>

                <div className="flex items-center gap-3">
                  <button
                    id="growth-prev-btn"
                    type="button"
                    onClick={() =>
                      switchStage((activeIdx - 1 + GROWTH_STAGES.length) % GROWTH_STAGES.length)
                    }
                    className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/[0.05] hover:bg-white/[0.12] border border-white/15 text-slate-200 transition-colors"
                    aria-label="Previous lifecycle stage"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    id="growth-next-btn"
                    type="button"
                    onClick={() => switchStage((activeIdx + 1) % GROWTH_STAGES.length)}
                    className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl bg-cobalt/25 hover:bg-cobalt/40 border border-cyanlux/40 text-cyanlux text-xs font-mono uppercase tracking-wider transition-colors"
                    aria-label="Next lifecycle stage"
                  >
                    <span>Next Stage</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-slate-400 mb-2">
                  Operational Focus
                </p>
                <div className="space-y-3">
                  {stage.pillars.map((pillar, pIdx) => (
                    <div
                      key={pillar}
                      className="flex items-start gap-3 rounded-xl bg-white/[0.03] border border-white/[0.08] p-3.5"
                    >
                      <span
                        className={`w-6 h-6 rounded-lg border flex items-center justify-center font-mono text-[11px] shrink-0 mt-0.5 ${PILLAR_ACCENTS[pIdx]}`}
                      >
                        0{pIdx + 1}
                      </span>
                      <p className="text-sm text-slate-200 leading-relaxed">{pillar}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sleek 1px-Bordered Executive Showcase Cards with Spotlight Glow & Smooth Image Scale */}
        <ShowcaseGrid onOpenRoleModal={onOpenRoleModal} />
      </div>
    </section>
  );
};
