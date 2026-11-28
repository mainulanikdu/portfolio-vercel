import React, { useRef, useState } from 'react';
import {
  Briefcase,
  Database,
  FileSpreadsheet,
  FolderArchive,
  RotateCw,
  Scale,
  Sparkles,
  Target,
  TrendingUp,
  Undo2,
  Users,
  Workflow,
} from 'lucide-react';
import { SkillCategory, VERIFIED_SKILLS, VerifiedSkill } from '../data/portfolioData';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';
import { TechStackMarquee } from './TechStackMarquee';

type SkillFilter = 'all' | SkillCategory;

const BADGE_THEME: Record<SkillCategory, string> = {
  revenue: 'text-cyanlux bg-cyanlux/10 border-cyanlux/35',
  client: 'text-champagne bg-champagne/10 border-champagne/35',
  systems: 'text-blue-300 bg-cobalt/20 border-cobalt/45',
};

const FILTER_OPTIONS: { value: SkillFilter; label: string }[] = [
  { value: 'all', label: 'All Specialized (6)' },
  { value: 'revenue', label: 'Revenue & Growth' },
  { value: 'client', label: 'Client & Operations' },
  { value: 'systems', label: 'Information & Systems' },
];

function renderSkillIcon(icon: VerifiedSkill['icon']) {
  switch (icon) {
    case 'target':
      return <Target className="w-4 h-4" aria-hidden="true" />;
    case 'scale':
      return <Scale className="w-4 h-4" aria-hidden="true" />;
    case 'workflow':
      return <Workflow className="w-4 h-4" aria-hidden="true" />;
    case 'database':
      return <Database className="w-4 h-4" aria-hidden="true" />;
    case 'folder-archive':
      return <FolderArchive className="w-4 h-4" aria-hidden="true" />;
    case 'file-spreadsheet':
      return <FileSpreadsheet className="w-4 h-4" aria-hidden="true" />;
  }
}

export const SkillsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);
  const isFirstRender = useRef(true);
  const [filter, setFilter] = useState<SkillFilter>('all');
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});

  const visibleSkills =
    filter === 'all' ? VERIFIED_SKILLS : VERIFIED_SKILLS.filter((sk) => sk.cat === filter);

  // Staggered ScrollTrigger viewport reveals (once: true, StrictMode-safe)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.skills-header-reveal', {
          y: 26,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.skills-header-reveal',
            start: 'top 86%',
            once: true,
          },
        });

        gsap.from('.skills-reveal', {
          y: 22,
          opacity: 0,
          duration: 0.68,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#skills-tech-marquee',
            start: 'top 88%',
            once: true,
          },
        });

        gsap.from('.skills-pillar-card', {
          y: 28,
          opacity: 0,
          duration: 0.74,
          stagger: 0.11,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.skills-pillars-grid',
            start: 'top 86%',
            once: true,
          },
        });

        gsap.from('.skills-prism-card', {
          y: 26,
          opacity: 0,
          duration: 0.68,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#skills-prism-grid',
            start: 'top 86%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  // Filter switch stagger animation
  useGSAP(
    () => {
      if (isFirstRender.current) {
        isFirstRender.current = false;
        return;
      }
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const cards = gridRef.current?.querySelectorAll('.prism-scene');
      if (!prefersReducedMotion && cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 16, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.34,
            stagger: { amount: 0.18 },
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }
      ScrollTrigger.refresh();
    },
    { scope: sectionRef, dependencies: [filter] }
  );

  const handleFilterChange = (nextFilter: SkillFilter) => {
    setFilter(nextFilter);
    setFlippedMap({});
  };

  const toggleFlip = (title: string) => {
    setFlippedMap((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      data-section-index="3"
      className="relative py-14 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="skills-header-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7 sm:mb-9 lg:mb-10">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-cyanlux mb-3">
              <span>04 / Interactive 3D Prism Lab</span>
              <span className="text-slate-500">&middot;</span>
              <span className="text-champagne">Neural Matrix</span>
            </div>
            <h2 className="font-serif section-heading text-3xl sm:text-4xl lg:text-[3.25rem] font-semibold text-slate-50 mb-2.5">
              Core <em className="italic font-medium text-cyanlux">Competencies</em>
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-[1.68] max-w-2xl">
              Flagship commercial pillars immediately visible for rapid scanning, paired with
              interactive 3D prisms for specialized capabilities.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-2">
            <div
              className="flex flex-wrap gap-1.5 sm:gap-2"
              role="group"
              aria-label="Filter Specialized Competencies"
            >
              {FILTER_OPTIONS.map((opt) => {
                const active = filter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleFilterChange(opt.value)}
                    className={`skill-filter-btn rounded-xl px-3 py-2 sm:px-4 sm:py-2.5 font-mono text-[11px] sm:text-xs uppercase tracking-wider border transition-all min-h-[38px] sm:min-h-[44px] ${
                      active
                        ? 'bg-gradient-to-r from-cobalt to-cyanlux text-white border-transparent'
                        : 'bg-obsidian/90 text-slate-300 border-white/[0.1] hover:border-cyanlux/50 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <span
              id="skills-count-status"
              className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-slate-400"
              aria-live="polite"
            >
              Showing {visibleSkills.length} of {VERIFIED_SKILLS.length} specialized capabilities (+
              3 flagship pillars above)
            </span>
          </div>
        </div>

        {/* Seamless Infinite Core Tech Stack Marquee (Smooth Pause on Hover) */}
        <TechStackMarquee />

        {/* TOP 3 FLAGSHIP PILLARS */}
        <div className="skills-pillars-grid grid grid-cols-1 lg:grid-cols-3 gap-3.5 sm:gap-5 lg:gap-6 mb-5 sm:mb-8">
          <article className="skills-pillar-card obsidian-card spotlight-surface spotlight-gold rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-3 sm:mb-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] px-2.5 py-1 rounded-full bg-champagne/12 border border-champagne/35 text-champagne font-semibold">
                  Flagship Pillar 01
                </span>
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-champagne/15 border border-champagne/35 text-champagne flex items-center justify-center shrink-0">
                  <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                </div>
              </div>
              <h3 className="font-serif card-heading text-lg sm:text-2xl font-semibold text-slate-50 mb-1.5 sm:mb-3">
                Sales &amp; Key Account Management
              </h3>
              <p className="text-[13.5px] sm:text-sm text-slate-300 leading-[1.58] sm:leading-relaxed">
                Primary point of contact for strategic technology client portfolios&mdash;building
                executive trust, protecting satisfaction, and driving sustainable account expansion.
              </p>
            </div>
            <div className="pt-3 mt-3.5 sm:pt-4 sm:mt-6 border-t border-white/[0.08] font-mono text-[10.5px] sm:text-[11px] text-champagne/90">
              Portfolio Stewardship &middot; Retention &amp; Growth
            </div>
          </article>

          <article className="skills-pillar-card obsidian-card spotlight-surface rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-3 sm:mb-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] px-2.5 py-1 rounded-full bg-cyanlux/12 border border-cyanlux/35 text-cyanlux font-semibold">
                  Flagship Pillar 02
                </span>
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-cyanlux/15 border border-cyanlux/35 text-cyanlux flex items-center justify-center shrink-0">
                  <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                </div>
              </div>
              <h3 className="font-serif card-heading text-lg sm:text-2xl font-semibold text-slate-50 mb-1.5 sm:mb-3">
                Business Development &amp; Pipeline
              </h3>
              <p className="text-[13.5px] sm:text-sm text-slate-300 leading-[1.58] sm:leading-relaxed">
                Drives new business acquisition across IT &amp; tech services, structures
                disciplined CRM deal pipelines, and supports commercial reporting for agency
                leadership.
              </p>
            </div>
            <div className="pt-3 mt-3.5 sm:pt-4 sm:mt-6 border-t border-white/[0.08] font-mono text-[10.5px] sm:text-[11px] text-cyanlux/90">
              Opportunity Mapping &middot; Deal Forecasting
            </div>
          </article>

          <article className="skills-pillar-card obsidian-card spotlight-surface spotlight-cobalt rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 mb-3 sm:mb-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] px-2.5 py-1 rounded-full bg-cobalt/20 border border-cobalt/45 text-blue-300 font-semibold">
                  Flagship Pillar 03
                </span>
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-cobalt/20 border border-cobalt/45 text-blue-300 flex items-center justify-center shrink-0">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
                </div>
              </div>
              <h3 className="font-serif card-heading text-lg sm:text-2xl font-semibold text-slate-50 mb-1.5 sm:mb-3">
                Client Relationship Management
              </h3>
              <p className="text-[13.5px] sm:text-sm text-slate-300 leading-[1.58] sm:leading-relaxed">
                Cultivates durable long-term client partnerships centered on clear communication,
                cross-functional accountability, and measurable business outcomes.
              </p>
            </div>
            <div className="pt-3 mt-3.5 sm:pt-4 sm:mt-6 border-t border-white/[0.08] font-mono text-[10.5px] sm:text-[11px] text-blue-300/90">
              Executive Trust &middot; Long-Term Partnerships
            </div>
          </article>
        </div>

        {/* 6 Interactive 3D-Flip Specialized Prism Cards */}
        <div
          ref={gridRef}
          id="skills-prism-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5 lg:gap-6"
        >
          {visibleSkills.map((sk) => {
            const globalIndex = VERIFIED_SKILLS.findIndex((item) => item.title === sk.title);
            const isFlipped = Boolean(flippedMap[sk.title]);
            return (
              <div
                key={sk.title}
                className={`skills-prism-card prism-scene ${isFlipped ? 'is-flipped' : ''}`}
                data-skill-cat={sk.cat}
              >
                <div
                  className="prism-inner"
                  role="button"
                  tabIndex={0}
                  aria-expanded={isFlipped}
                  aria-label={`${sk.title} — Click or press Enter to flip`}
                  onClick={() => toggleFlip(sk.title)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleFlip(sk.title);
                    }
                  }}
                >
                  <div className="prism-face obsidian-card spotlight-surface p-4 sm:p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-4">
                        <span
                          className={`font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-0.5 sm:py-1 rounded-full border ${BADGE_THEME[sk.cat]}`}
                        >
                          {sk.catLabel}
                        </span>
                        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/[0.05] border border-white/10 text-slate-200 flex items-center justify-center shrink-0">
                          {renderSkillIcon(sk.icon)}
                        </div>
                      </div>
                      <h3 className="font-serif card-heading text-[17px] sm:text-xl font-semibold text-slate-50 mb-1.5 sm:mb-2">
                        {sk.title}
                      </h3>
                      <p className="text-[13px] sm:text-sm text-slate-300 leading-[1.52] sm:leading-relaxed">
                        {sk.summary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2.5 mt-3 sm:pt-4 sm:mt-4 border-t border-white/[0.08]">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        0{globalIndex + 1} / 06
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-cyanlux">
                        <span>Flip 3D</span>
                        <RotateCw className="w-3 h-3" aria-hidden="true" />
                      </span>
                    </div>
                  </div>

                  <div className="prism-face prism-back bg-gradient-to-br from-[#0F1B33] via-[#0A0F1C] to-[#06080E] border border-cyanlux/40 shadow-cyan-soft p-4 sm:p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2 sm:mb-3">
                        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-champagne">
                          Executive Context
                        </span>
                        <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyanlux" aria-hidden="true" />
                      </div>
                      <h4 className="font-serif card-heading text-base sm:text-lg font-semibold text-white mb-1.5 sm:mb-2.5">
                        {sk.title}
                      </h4>
                      <p className="text-[12.5px] sm:text-sm text-slate-200 leading-[1.5] sm:leading-relaxed">
                        {sk.detail}
                      </p>
                    </div>
                    <div className="flex items-center justify-end pt-2.5 sm:pt-3 border-t border-white/[0.08]">
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-slate-300">
                        <Undo2 className="w-3 h-3" aria-hidden="true" />
                        <span>Flip Back</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
