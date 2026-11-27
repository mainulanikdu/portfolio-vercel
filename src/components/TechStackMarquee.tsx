import React, { useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  BookMarked,
  Database,
  FileSpreadsheet,
  FileText,
  FolderArchive,
  Handshake,
  Presentation,
  Target,
  Workflow,
} from 'lucide-react';
import { CORE_TECH_STACK, TechStackItem } from '../data/portfolioData';
import { gsap, useGSAP } from '../lib/gsap';

function renderTechIcon(icon: TechStackItem['icon']) {
  switch (icon) {
    case 'database':
      return <Database className="w-4 h-4" aria-hidden="true" />;
    case 'file-spreadsheet':
      return <FileSpreadsheet className="w-4 h-4" aria-hidden="true" />;
    case 'presentation':
      return <Presentation className="w-4 h-4" aria-hidden="true" />;
    case 'file-text':
      return <FileText className="w-4 h-4" aria-hidden="true" />;
    case 'book-marked':
      return <BookMarked className="w-4 h-4" aria-hidden="true" />;
    case 'folder-archive':
      return <FolderArchive className="w-4 h-4" aria-hidden="true" />;
    case 'target':
      return <Target className="w-4 h-4" aria-hidden="true" />;
    case 'bar-chart-3':
      return <BarChart3 className="w-4 h-4" aria-hidden="true" />;
    case 'workflow':
      return <Workflow className="w-4 h-4" aria-hidden="true" />;
    case 'handshake':
      return <Handshake className="w-4 h-4" aria-hidden="true" />;
  }
}

const ACCENT_ICON_CLASS: Record<TechStackItem['accent'], string> = {
  gold: 'bg-champagne/12 border-champagne/30 text-champagne',
  cyan: 'bg-cyanlux/12 border-cyanlux/30 text-cyanlux',
  cobalt: 'bg-cobalt/18 border-cobalt/35 text-blue-300',
};

const TechPill: React.FC<{ item: TechStackItem }> = ({ item }) => (
  <div className="tech-stack-pill shrink-0 inline-flex items-center gap-3 rounded-2xl px-4 py-2.5 select-none">
    <span
      className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${ACCENT_ICON_CLASS[item.accent]}`}
    >
      {renderTechIcon(item.icon)}
    </span>
    <div className="leading-tight pr-1">
      <span className="block text-[13px] font-semibold text-slate-100 whitespace-nowrap tracking-[-0.01em]">
        {item.name}
      </span>
      <span className="block font-mono text-[10px] uppercase tracking-[0.13em] text-slate-400 whitespace-nowrap mt-0.5">
        {item.category}
      </span>
    </div>
  </div>
);

export const TechStackMarquee: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useGSAP(
    (_context, contextSafe) => {
      const wrapper = wrapperRef.current;
      const track = trackRef.current;
      if (!wrapper || !track || !contextSafe || reducedMotion) return;

      const loop = gsap.to(track, {
        xPercent: -50,
        duration: 32,
        ease: 'none',
        repeat: -1,
      });

      const smoothPause = contextSafe(() => {
        gsap.to(loop, {
          timeScale: 0,
          duration: 0.55,
          ease: 'power2.out',
          overwrite: true,
        });
      });

      const smoothResume = contextSafe(() => {
        gsap.to(loop, {
          timeScale: 1,
          duration: 0.65,
          ease: 'power2.inOut',
          overwrite: true,
        });
      });

      wrapper.addEventListener('pointerenter', smoothPause);
      wrapper.addEventListener('pointerleave', smoothResume);
      wrapper.addEventListener('focusin', smoothPause);
      wrapper.addEventListener('focusout', smoothResume);

      return () => {
        wrapper.removeEventListener('pointerenter', smoothPause);
        wrapper.removeEventListener('pointerleave', smoothResume);
        wrapper.removeEventListener('focusin', smoothPause);
        wrapper.removeEventListener('focusout', smoothResume);
      };
    },
    { scope: wrapperRef, dependencies: [reducedMotion] }
  );

  return (
    <div
      ref={wrapperRef}
      id="skills-tech-marquee"
      className="skills-reveal mb-6 sm:mb-9 rounded-2xl sm:rounded-3xl obsidian-card spotlight-surface px-3.5 sm:px-6 py-3.5 sm:py-5"
      aria-label="Core Commercial and Information Systems Tech Stack"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4 px-1">
        <div className="inline-flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-cyanlux" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-300 font-medium">
            Core Commercial &amp; Systems Stack
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">
          {reducedMotion ? 'Static View' : 'Hover to Pause'}
        </span>
      </div>

      {reducedMotion ? (
        <div className="flex flex-wrap gap-2.5">
          {CORE_TECH_STACK.map((item) => (
            <TechPill key={item.name} item={item} />
          ))}
        </div>
      ) : (
        <div className="tech-marquee-viewport py-1">
          <div ref={trackRef} className="tech-marquee-track">
            <div className="flex items-center gap-3 pr-3">
              {CORE_TECH_STACK.map((item) => (
                <TechPill key={`a-${item.name}`} item={item} />
              ))}
            </div>
            <div className="flex items-center gap-3 pr-3" aria-hidden="true">
              {CORE_TECH_STACK.map((item) => (
                <TechPill key={`b-${item.name}`} item={item} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
