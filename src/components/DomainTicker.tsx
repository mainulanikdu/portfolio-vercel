import React from 'react';

const CREDENTIAL_ITEMS = [
  { label: 'Key Account Management', emphasis: true },
  { label: 'Business Development', emphasis: false },
  { label: 'Client Relationship Management', emphasis: true },
  { label: 'IT & Tech Services', emphasis: false },
  { label: 'Betopia Group', emphasis: false },
  { label: 'University of Dhaka', emphasis: 'gold' as const },
] as const;

export const DomainTicker: React.FC = () => (
  <div
    className="relative z-10 border-y border-white/[0.08] bg-[#080D18]/85 backdrop-blur-md py-4"
    aria-label="Core Executive Domains"
  >
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
      <ul className="flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-7 gap-y-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-slate-300">
        {CREDENTIAL_ITEMS.map((item, idx) => (
          <li key={item.label} className="inline-flex items-center gap-5 sm:gap-7">
            <span
              className={
                item.emphasis === 'gold'
                  ? 'text-champagne font-semibold'
                  : item.emphasis
                  ? 'text-slate-100 font-semibold'
                  : 'text-slate-300'
              }
            >
              {item.label}
            </span>
            {idx < CREDENTIAL_ITEMS.length - 1 && (
              <span
                className={idx % 2 === 0 ? 'text-champagne/80' : 'text-cyanlux/80'}
                aria-hidden="true"
              >
                &diams;
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  </div>
);
