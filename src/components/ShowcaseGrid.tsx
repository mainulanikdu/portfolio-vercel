import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EXECUTIVE_SHOWCASES, ExecutiveShowcase } from '../data/portfolioData';
import { useSmoothScroll } from '../context/SmoothScrollContext';

interface ShowcaseGridProps {
  onOpenRoleModal: (key: 'beup' | 'bansdoc', triggerEl: HTMLElement | null) => void;
}

const TONE_SPOTLIGHT: Record<ExecutiveShowcase['tone'], string> = {
  gold: 'spotlight-gold',
  cyan: '',
  cobalt: 'spotlight-cobalt',
};

const TONE_EYEBROW: Record<ExecutiveShowcase['tone'], string> = {
  gold: 'text-champagne',
  cyan: 'text-cyanlux',
  cobalt: 'text-blue-300',
};

const TONE_CTA: Record<ExecutiveShowcase['tone'], string> = {
  gold: 'text-champagne group-hover:text-[#FBE2B0]',
  cyan: 'text-cyanlux group-hover:text-sky-200',
  cobalt: 'text-blue-300 group-hover:text-blue-200',
};

export const ShowcaseGrid: React.FC<ShowcaseGridProps> = ({ onOpenRoleModal }) => {
  const { scrollToHash } = useSmoothScroll();

  return (
    <div className="mt-12 sm:mt-16">
      <div className="growth-showcase-header flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
        <div>
          <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-champagne/90 mb-1.5">
            Selected Commercial &amp; Institutional Showcases
          </span>
          <h3 className="font-serif card-heading text-2xl sm:text-[1.85rem] font-semibold text-slate-50">
            Practice Domains in <em className="italic font-medium text-cyanlux">Focus</em>
          </h3>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
          Verified Portfolio Scope
        </span>
      </div>

      <div className="growth-showcase-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {EXECUTIVE_SHOWCASES.map((item) => (
          <article
            key={item.id}
            className={`growth-showcase-card showcase-card group obsidian-card spotlight-surface ${TONE_SPOTLIGHT[item.tone]} rounded-3xl`}
          >
            {/* Editorial Visual Frame with Smooth Scale Hover Transition */}
            <div className="showcase-media-wrap aspect-[16/10] w-full">
              <img
                src={item.imageSrc}
                alt={item.imageAlt}
                loading="lazy"
                className="showcase-media-img"
              />
              <div className="showcase-media-scrim" aria-hidden="true" />
              <div className="absolute top-3.5 left-4 z-10">
                <span
                  className={`inline-flex items-center rounded-full bg-[#06080E]/75 backdrop-blur-md border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] font-semibold ${TONE_EYEBROW[item.tone]}`}
                >
                  {item.eyebrow}
                </span>
              </div>
            </div>

            {/* Card Content */}
            <div className="flex flex-col justify-between flex-1 p-6 sm:p-7">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400 mb-2">
                  {item.organization}
                </p>
                <h4 className="font-serif card-heading text-[1.35rem] font-semibold text-slate-50 mb-3">
                  {item.title}
                </h4>
                <p className="text-sm text-slate-300 leading-[1.7] mb-5">{item.summary}</p>
              </div>

              <div className="pt-4 border-t border-white/[0.08] space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10.5px] text-slate-300 bg-white/[0.03] border border-white/[0.08] px-2.5 py-1 rounded-lg"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {item.roleModalKey ? (
                  <button
                    type="button"
                    onClick={(e) => onOpenRoleModal(item.roleModalKey!, e.currentTarget)}
                    className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] font-semibold transition-colors ${TONE_CTA[item.tone]}`}
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                ) : (
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToHash('#contact');
                    }}
                    className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] font-semibold transition-colors ${TONE_CTA[item.tone]}`}
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
