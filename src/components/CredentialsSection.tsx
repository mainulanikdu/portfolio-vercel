import React, { useRef, useState } from 'react';
import { Award, BookOpenCheck, GraduationCap, Landmark, Mic, ShieldCheck } from 'lucide-react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap';

type CredView = 'all' | 'education' | 'leadership';

export const CredentialsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const eduBlockRef = useRef<HTMLDivElement | null>(null);
  const leadBlockRef = useRef<HTMLDivElement | null>(null);
  const isFirstRender = useRef(true);
  const [view, setView] = useState<CredView>('all');

  const showEdu = view === 'all' || view === 'education';
  const showLead = view === 'all' || view === 'leadership';

  // Staggered ScrollTrigger viewport reveals (once: true, StrictMode-safe)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.cred-header-reveal', {
          y: 26,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.cred-header-reveal',
            start: 'top 86%',
            once: true,
          },
        });

        gsap.from('.cred-edu-card', {
          y: 28,
          opacity: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#credentials-education-block',
            start: 'top 86%',
            once: true,
          },
        });

        gsap.from('.cred-lead-card', {
          y: 28,
          opacity: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#credentials-leadership-block',
            start: 'top 86%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  // Segmented switcher transition
  useGSAP(
    () => {
      if (isFirstRender.current) {
        isFirstRender.current = false;
        return;
      }
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const targets = [
        showEdu ? eduBlockRef.current : null,
        showLead ? leadBlockRef.current : null,
      ].filter(Boolean);

      if (!prefersReducedMotion && targets.length > 0) {
        gsap.fromTo(
          targets,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out', clearProps: 'transform' }
        );
      }
      ScrollTrigger.refresh();
    },
    { scope: sectionRef, dependencies: [view] }
  );

  return (
    <section
      ref={sectionRef}
      id="credentials"
      data-section-index="4"
      className="relative py-14 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="cred-header-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-9 lg:mb-11">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-champagne mb-3">
              <span>05 / Institutional Credentials</span>
              <span className="text-slate-500">&middot;</span>
              <span className="text-cyanlux">Prestige Crown</span>
            </div>
            <h2 className="font-serif section-heading text-3xl sm:text-4xl lg:text-[3.25rem] font-semibold text-slate-50">
              Academic Credentials &amp; <em className="italic font-medium text-champagne">Leadership</em>
            </h2>
          </div>

          {/* Clean Segmented Switcher */}
          <div
            className="inline-flex flex-nowrap shrink-0 rounded-2xl bg-obsidian/90 border border-white/[0.1] p-1.5 gap-1"
            role="group"
            aria-label="Filter Credentials View"
          >
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'education', label: 'Academic' },
                { id: 'leadership', label: 'Leadership' },
              ] as const
            ).map((opt) => {
              const active = view === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setView(opt.id)}
                  className={`cred-view-btn whitespace-nowrap rounded-xl px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all min-h-[40px] ${
                    active
                      ? 'bg-champagne/20 text-champagne border border-champagne/40'
                      : 'text-slate-300 hover:text-white border border-transparent'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ACADEMIC CREDENTIALS */}
        {showEdu && (
          <div ref={eduBlockRef} id="credentials-education-block" className="space-y-5 sm:space-y-6 mb-9 sm:mb-10">
            {/* Flagship University of Dhaka Tier */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              <article className="cred-edu-card obsidian-card spotlight-surface spotlight-gold rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="inline-flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-2xl bg-champagne/15 border border-champagne/45 text-champagne flex items-center justify-center shrink-0">
                        <GraduationCap className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-champagne font-semibold truncate">
                          University of Dhaka
                        </span>
                        <span className="block font-mono text-xs text-slate-300">
                          Postgraduate Degree
                        </span>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-semibold text-champagne bg-champagne/10 border border-champagne/30 px-3 py-1 rounded-xl shrink-0">
                      2022
                    </span>
                  </div>

                  <h3 className="font-serif card-heading text-2xl font-semibold text-slate-50 mb-1.5">
                    Master of Arts (MA)
                  </h3>
                  <p className="text-sm sm:text-base text-slate-200 font-medium mb-4">
                    Information Science and Library Management
                  </p>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed pt-4 border-t border-white/[0.08]">
                  Graduate specialization in structured information governance, organizational
                  knowledge systems, and analytical documentation.
                </p>
              </article>

              <article className="cred-edu-card obsidian-card spotlight-surface rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="inline-flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-2xl bg-cobalt/20 border border-cyanlux/35 text-cyanlux flex items-center justify-center shrink-0">
                        <BookOpenCheck className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-cyanlux font-semibold truncate">
                          University of Dhaka
                        </span>
                        <span className="block font-mono text-xs text-slate-300">
                          Honours Degree
                        </span>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-semibold text-slate-200 bg-white/[0.05] border border-white/15 px-3 py-1 rounded-xl shrink-0">
                      2021
                    </span>
                  </div>

                  <h3 className="font-serif card-heading text-2xl font-semibold text-slate-50 mb-1.5">
                    Bachelor of Arts (BA)
                  </h3>
                  <p className="text-sm sm:text-base text-slate-200 font-medium mb-4">
                    Information Science and Library Management
                  </p>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed pt-4 border-t border-white/[0.08]">
                  Comprehensive academic grounding in information architecture, digital cataloguing,
                  records management, and research methodology.
                </p>
              </article>
            </div>

            {/* Foundational Academic Milestones */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              <article className="cred-edu-card obsidian-card spotlight-surface rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
                    Higher Secondary &middot; Humanities
                  </span>
                  <span className="font-mono text-xs font-medium text-slate-300 bg-white/[0.04] border border-white/10 px-2.5 py-0.5 rounded-lg shrink-0">
                    2016
                  </span>
                </div>
                <h3 className="font-serif card-heading text-xl font-semibold text-slate-50 mb-1.5">
                  Higher Secondary Certificate (HSC)
                </h3>
                <p className="text-sm text-slate-300">Amrita Lal Day College, Barisal</p>
              </article>

              <article className="cred-edu-card obsidian-card spotlight-surface spotlight-gold rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-champagne font-semibold">
                    <Award className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Academic Distinction</span>
                  </span>
                  <span className="font-mono text-xs font-medium text-champagne bg-champagne/10 border border-champagne/30 px-2.5 py-0.5 rounded-lg shrink-0">
                    2014
                  </span>
                </div>
                <h3 className="font-serif card-heading text-xl font-semibold text-slate-50 mb-1.5">
                  Secondary School Certificate (SSC)
                </h3>
                <p className="text-sm text-slate-300">
                  Jhalakathi Govt. High School, Jhalakathi &middot; Humanities
                </p>
              </article>
            </div>
          </div>
        )}

        {/* LEADERSHIP & GOVERNANCE */}
        {showLead && (
          <div ref={leadBlockRef} id="credentials-leadership-block">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-champagne font-semibold">
                Leadership &amp; Governance &middot; University of Dhaka
              </h3>
              <span className="hidden sm:inline-block font-mono text-[11px] text-slate-400">
                Executive Representation &amp; Debate
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <article className="cred-lead-card obsidian-card spotlight-surface spotlight-gold rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-champagne/15 border border-champagne/35 text-champagne flex items-center justify-center mb-4">
                    <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-champagne mb-1.5">
                    Executive Governance
                  </span>
                  <h4 className="font-serif card-heading text-xl font-semibold text-slate-50 mb-2">
                    Former General Secretary
                  </h4>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    Dhaka University Students Association of Jhalakathi Sadar Upazila (
                    <em>Sugandha</em>)
                  </p>
                </div>
                <p className="text-xs text-slate-400 pt-4 mt-4 border-t border-white/[0.08]">
                  Led member coordination, community programs, and institutional representation.
                </p>
              </article>

              <article className="cred-lead-card obsidian-card spotlight-surface rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-cyanlux/15 border border-cyanlux/35 text-cyanlux flex items-center justify-center mb-4">
                    <Landmark className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-cyanlux mb-1.5">
                    Hall Community Leadership
                  </span>
                  <h4 className="font-serif card-heading text-xl font-semibold text-slate-50 mb-2">
                    Former President
                  </h4>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    &ldquo;Information Parliament&rdquo; hall community, University of Dhaka
                  </p>
                </div>
                <p className="text-xs text-slate-400 pt-4 mt-4 border-t border-white/[0.08]">
                  Presided over student dialogue forums, structured community governance, and
                  collaborative initiatives.
                </p>
              </article>

              <article className="cred-lead-card obsidian-card spotlight-surface spotlight-cobalt rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-cobalt/20 border border-cobalt/45 text-blue-300 flex items-center justify-center mb-4">
                    <Mic className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-blue-300 mb-1.5">
                    Persuasive Oratory
                  </span>
                  <h4 className="font-serif card-heading text-xl font-semibold text-slate-50 mb-2">
                    Former Member
                  </h4>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    Sheikh Mujibur Rahman Hall Debating Club, University of Dhaka
                  </p>
                </div>
                <p className="text-xs text-slate-400 pt-4 mt-4 border-t border-white/[0.08]">
                  Sharpened persuasive argumentation, executive presence, and structured
                  negotiation.
                </p>
              </article>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
