import React, { useRef } from 'react';
import { PanelBottomOpen } from 'lucide-react';
import { gsap, useGSAP } from '../lib/gsap';

interface ExperienceSectionProps {
  onOpenRoleModal: (key: 'beup' | 'bansdoc', triggerEl: HTMLElement | null) => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ onOpenRoleModal }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.exp-header-reveal', {
          y: 26,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.exp-header-reveal',
            start: 'top 86%',
            once: true,
          },
        });

        gsap.from('.exp-role-card', {
          y: 30,
          opacity: 0,
          duration: 0.76,
          stagger: 0.14,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.exp-roles-list',
            start: 'top 85%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="experience"
      data-section-index="2"
      className="relative py-20 sm:py-28 lg:py-36"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="exp-header-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 lg:mb-16">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-cyanlux mb-3.5">
              <span>03 / Professional Experience</span>
              <span className="text-slate-500">&middot;</span>
              <span className="text-champagne">Executive Prism</span>
            </div>
            <h2 className="font-serif section-heading text-3xl sm:text-4xl lg:text-[3.25rem] font-semibold text-slate-50">
              Career <em className="italic font-medium text-champagne">Trajectory</em>
            </h2>
          </div>
          <p className="text-[15px] sm:text-base text-slate-300 max-w-xl leading-[1.72]">
            Hands-on commercial ownership in IT &amp; technology services anchored by institutional
            documentation and records management discipline.
          </p>
        </div>

        {/* Luminous Scroll-Drawn Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10">
          <div
            className="absolute left-[9px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-slate-800 rounded-full"
            aria-hidden="true"
          />
          <div
            id="career-spine-fill"
            className="absolute left-[9px] sm:left-[15px] top-3 bottom-3 w-[2px] origin-top scale-y-0 bg-gradient-to-b from-cyanlux via-cobalt to-champagne rounded-full shadow-[0_0_12px_rgba(6,182,212,0.85)]"
            aria-hidden="true"
          />

          <div className="exp-roles-list space-y-9">
            {/* ROLE 1: Be-Up Tech Agency (Betopia Group) */}
            <article className="exp-role-card relative">
              <span
                className="absolute -left-[23px] sm:-left-[33px] top-7 w-4 h-4 rounded-full bg-void border-2 border-cyanlux shadow-[0_0_14px_rgba(6,182,212,0.9)] flex items-center justify-center"
                aria-hidden="true"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyanlux" />
              </span>

              <div className="obsidian-card spotlight-surface rounded-3xl p-6 sm:p-8 lg:p-10">
                <div className="flex flex-wrap items-start justify-between gap-4 pb-6 mb-6 border-b border-white/[0.08]">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full bg-emeraldstat/15 border border-emeraldstat/35 px-3 py-1 mb-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-emeraldstat" />
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-emerald-300 font-semibold">
                        Current Position
                      </span>
                    </div>
                    <h3 className="font-serif card-heading text-2xl sm:text-3xl font-semibold text-slate-50">
                      Sales Executive &amp; Key Account Manager
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-cyanlux mt-1.5">
                      Be-Up Tech Agency (Betopia Group), Dhaka
                    </p>
                  </div>

                  <span className="font-mono text-xs uppercase tracking-[0.12em] bg-obsidian-deep border border-white/15 text-slate-200 px-3.5 py-2 rounded-xl shrink-0">
                    Apr 2025 &ndash; Present
                  </span>
                </div>

                <ul className="space-y-3.5 text-[15px] sm:text-base text-slate-200 leading-[1.7] mb-7">
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-cyanlux font-semibold mt-1 shrink-0">
                      01
                    </span>
                    <span>
                      Manage a portfolio of key client accounts, serving as the primary point of
                      contact for relationship management and account growth.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-cyanlux font-semibold mt-1 shrink-0">
                      02
                    </span>
                    <span>
                      Drive new business development initiatives, identifying opportunities and
                      converting leads into long-term clients.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-cyanlux font-semibold mt-1 shrink-0">
                      03
                    </span>
                    <span>
                      Coordinate with internal teams to ensure timely delivery of services and high
                      client satisfaction.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-cyanlux font-semibold mt-1 shrink-0">
                      04
                    </span>
                    <span>
                      Support sales strategy, pipeline management, and reporting for the
                      agency&rsquo;s client base.
                    </span>
                  </li>
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/[0.08]">
                  <div className="flex flex-wrap gap-2">
                    <span className="font-mono text-[11px] text-slate-300 bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 rounded-lg">
                      Key Accounts
                    </span>
                    <span className="font-mono text-[11px] text-slate-300 bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 rounded-lg">
                      Business Development
                    </span>
                    <span className="font-mono text-[11px] text-slate-300 bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 rounded-lg">
                      Pipeline Reporting
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => onOpenRoleModal('beup', e.currentTarget)}
                    className="role-inspect-btn inline-flex items-center gap-2 rounded-xl bg-cobalt/20 hover:bg-cobalt/35 border border-cyanlux/40 px-4 py-2.5 text-xs font-mono uppercase tracking-wider text-cyanlux transition-all min-h-[44px]"
                  >
                    <span>Inspect Full Scope</span>
                    <PanelBottomOpen className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>

            {/* ROLE 2: BANSDOC / Dhaka University Library */}
            <article className="exp-role-card relative">
              <span
                className="absolute -left-[23px] sm:-left-[33px] top-7 w-4 h-4 rounded-full bg-void border-2 border-champagne shadow-[0_0_14px_rgba(245,194,107,0.85)] flex items-center justify-center"
                aria-hidden="true"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-champagne" />
              </span>

              <div className="obsidian-card spotlight-surface spotlight-gold rounded-3xl p-6 sm:p-8 lg:p-10">
                <div className="flex flex-wrap items-start justify-between gap-4 pb-6 mb-6 border-b border-white/[0.08]">
                  <div>
                    <span className="inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-champagne bg-champagne/10 border border-champagne/35 px-3 py-1 rounded-full mb-3">
                      Institutional Foundation
                    </span>
                    <h3 className="font-serif card-heading text-2xl sm:text-3xl font-semibold text-slate-50">
                      Intern, Documentation &amp; Library Services
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-champagne mt-1.5">
                      BANSDOC / Dhaka University Library
                    </p>
                  </div>

                  <span className="font-mono text-xs uppercase tracking-[0.12em] bg-obsidian-deep border border-white/15 text-slate-200 px-3.5 py-2 rounded-xl shrink-0">
                    Dec 2019 &ndash; Apr 2020
                  </span>
                </div>

                <ul className="space-y-3.5 text-[15px] sm:text-base text-slate-200 leading-[1.7] mb-7">
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-champagne font-semibold mt-1 shrink-0">
                      01
                    </span>
                    <span>
                      Gained hands-on experience in archive management, records management, and
                      information accessibility within government and academic institutions.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs text-champagne font-semibold mt-1 shrink-0">
                      02
                    </span>
                    <span>
                      Supported digitalization, cataloguing (MARC/OPAC), and reference services.
                    </span>
                  </li>
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/[0.08]">
                  <div className="flex flex-wrap gap-2">
                    <span className="font-mono text-[11px] text-slate-300 bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 rounded-lg">
                      Archive &amp; Records
                    </span>
                    <span className="font-mono text-[11px] text-slate-300 bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 rounded-lg">
                      MARC / OPAC
                    </span>
                    <span className="font-mono text-[11px] text-slate-300 bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 rounded-lg">
                      Digitalization
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => onOpenRoleModal('bansdoc', e.currentTarget)}
                    className="role-inspect-btn inline-flex items-center gap-2 rounded-xl bg-champagne/15 hover:bg-champagne/25 border border-champagne/40 px-4 py-2.5 text-xs font-mono uppercase tracking-wider text-champagne transition-all min-h-[44px]"
                  >
                    <span>Inspect Full Scope</span>
                    <PanelBottomOpen className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};
