import React from 'react';

const TickerItems: React.FC<{ ariaHidden?: boolean }> = ({ ariaHidden = false }) => (
  <div
    className="flex items-center gap-8 pr-8 font-mono text-xs uppercase tracking-[0.18em] text-slate-300"
    aria-hidden={ariaHidden || undefined}
  >
    <span className="text-slate-100 font-semibold">Key Account Management</span>
    <span className="text-champagne" aria-hidden="true">&diams;</span>
    <span>Business Development</span>
    <span className="text-cyanlux" aria-hidden="true">&diams;</span>
    <span className="text-slate-100 font-semibold">Client Relationship Management</span>
    <span className="text-champagne" aria-hidden="true">&diams;</span>
    <span>Pipeline Management</span>
    <span className="text-cyanlux" aria-hidden="true">&diams;</span>
    <span className="text-slate-100 font-semibold">IT &amp; Tech Services</span>
    <span className="text-champagne" aria-hidden="true">&diams;</span>
    <span>Betopia Group</span>
    <span className="text-cyanlux" aria-hidden="true">&diams;</span>
    <span className="text-champagne font-semibold">University of Dhaka</span>
    <span className="text-cyanlux" aria-hidden="true">&diams;</span>
  </div>
);

export const DomainTicker: React.FC = () => (
  <div
    className="ticker-wrap relative z-10 border-y border-white/10 bg-[#080D18]/88 backdrop-blur-md py-4 overflow-hidden select-none"
    aria-label="Core Executive Domains"
  >
    <div className="ticker-track items-center gap-8">
      <TickerItems />
      <TickerItems ariaHidden />
    </div>
  </div>
);
