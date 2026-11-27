import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Cpu,
  Home,
  Layers,
  Pause,
  Play,
  Send,
  Sparkles,
} from 'lucide-react';
import { FIXED_PROFILE_PHOTO_DATA_URI } from '../constants/profilePhoto';
import { FORMATIONS, LINKS } from '../data/portfolioData';
import { useSmoothScroll } from '../context/SmoothScrollContext';

interface NavbarProps {
  activeFormationIndex: number;
  isPaused: boolean;
  onTogglePause: () => void;
  onBurst: () => void;
}

const DESKTOP_LINKS = [
  { id: 'hero', label: 'Overview', href: '#hero' },
  { id: 'lifecycle', label: 'Growth', href: '#lifecycle' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'credentials', label: 'Credentials', href: '#credentials' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

export const Navbar: React.FC<NavbarProps> = ({
  activeFormationIndex,
  isPaused,
  onTogglePause,
  onBurst,
}) => {
  const { scrollToHash } = useSmoothScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [desktopAvatarErr, setDesktopAvatarErr] = useState(false);
  const [mobileAvatarErr, setMobileAvatarErr] = useState(false);
  const [pillStyle, setPillStyle] = useState<{ width: number; x: number; opacity: number }>({
    width: 0,
    x: 0,
    opacity: 0,
  });

  const navLinkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const activeMeta = FORMATIONS[activeFormationIndex] ?? FORMATIONS[0];
  const activeMobileId = activeMeta.id === 'credentials' ? 'skills' : activeMeta.id;

  const updatePillPosition = useCallback(() => {
    const activeLink = navLinkRefs.current[activeMeta.id];
    if (!activeLink) {
      setPillStyle((prev) => ({ ...prev, opacity: 0 }));
      return;
    }
    setPillStyle({
      width: activeLink.offsetWidth,
      x: activeLink.offsetLeft,
      opacity: 1,
    });
  }, [activeMeta.id]);

  useEffect(() => {
    updatePillPosition();
  }, [updatePillPosition]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updatePillPosition);
    window.addEventListener('load', updatePillPosition);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updatePillPosition);
    }
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updatePillPosition);
      window.removeEventListener('load', updatePillPosition);
    };
  }, [updatePillPosition]);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToHash(href);
  };

  return (
    <>
      {/* DESKTOP FLOATING ARCHITECTURAL GLASS NAVBAR (>= 1024px) */}
      <header
        id="desktop-navbar"
        className={`hidden lg:flex desktop-nav-shell rounded-full px-4 items-center justify-between gap-3 ${
          isScrolled ? 'is-scrolled' : ''
        }`}
      >
        {/* Left Zone: 36x36px Gold-Ring Fixed Portrait Avatar + MAINUL ISLAM ANIK + Emerald Dot */}
        <a
          href="#hero"
          onClick={(e) => handleAnchorClick(e, '#hero')}
          className="flex items-center gap-3 shrink-0 group"
          aria-label="Mainul Islam Anik — Overview"
        >
          <div className="relative w-9 h-9 rounded-full overflow-hidden ring-2 ring-champagne/80 bg-obsidian-deep shrink-0 flex items-center justify-center shadow-[0_0_16px_-4px_rgba(245,194,107,0.5)]">
            {!desktopAvatarErr ? (
              <img
                id="desktop-nav-avatar"
                src={FIXED_PROFILE_PHOTO_DATA_URI}
                alt="Mainul Islam Anik"
                className="w-full h-full object-cover object-top"
                onError={() => setDesktopAvatarErr(true)}
              />
            ) : (
              <span id="desktop-nav-fallback" className="font-serif text-xs font-bold text-champagne">
                MA
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-bold tracking-[0.12em] uppercase text-slate-50 group-hover:text-champagne transition-colors">
              MAINUL ISLAM ANIK
            </span>
            <span
              className="relative flex h-2 w-2 shrink-0"
              title="Available for Key Account & Business Development inquiries"
            >
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emeraldstat opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emeraldstat" />
            </span>
          </div>
        </a>

        {/* Center Zone: 6 Single-Row Links + Smooth Sliding Active Pill */}
        <nav
          id="desktop-nav-links"
          aria-label="Primary Desktop Navigation"
          className="relative flex items-center gap-0.5 px-1 py-1 rounded-full bg-white/[0.03] border border-white/[0.07]"
        >
          <span
            id="desktop-nav-pill"
            className="nav-active-pill"
            style={{
              width: `${pillStyle.width}px`,
              transform: `translateX(${pillStyle.x}px)`,
              opacity: pillStyle.opacity,
            }}
            aria-hidden="true"
          />
          {DESKTOP_LINKS.map((item) => {
            const isCurrent = activeMeta.id === item.id;
            return (
              <a
                key={item.id}
                ref={(el) => {
                  navLinkRefs.current[item.id] = el;
                }}
                href={item.href}
                data-nav={item.id}
                aria-current={isCurrent ? 'true' : undefined}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className="desktop-nav-link relative z-10 px-3 py-1.5 text-[13px] font-medium text-slate-300 hover:text-white transition-colors rounded-full"
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Zone: Pause 3D, Burst Icon-Pill + Champagne Gold Connect CTA (LinkedIn) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            id="desktop-pause-btn"
            type="button"
            aria-pressed={isPaused}
            onClick={onTogglePause}
            className="toggle-3d-btn inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/15 text-slate-300 hover:text-white transition-all active:scale-95"
            aria-label="Pause or resume 3D background animation"
            title={isPaused ? 'Resume 3D Animation' : 'Pause 3D Animation'}
          >
            {isPaused ? (
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            id="desktop-burst-btn"
            type="button"
            onClick={onBurst}
            className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-full bg-white/[0.05] hover:bg-cyanlux/15 border border-white/15 hover:border-cyanlux/50 text-cyanlux text-xs font-mono uppercase tracking-wider transition-all active:scale-95"
            aria-label="Trigger 3D particle explosion"
            title="Burst 3D Sculpture"
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Burst</span>
          </button>

          <a
            href={LINKS.linkedinHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold inline-flex items-center gap-1.5 h-10 px-5 rounded-full text-[13px] tracking-tight"
            title="Connect on LinkedIn"
          >
            <span>Connect</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </header>

      {/* MOBILE & TABLET FIXED 60px FROSTED TOP APP BAR (< 1024px) */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-[60] h-[60px] bg-[#06080E]/90 backdrop-blur-xl border-b border-white/[0.09] px-3.5 sm:px-6 flex items-center justify-between gap-2">
        <a
          href="#hero"
          onClick={(e) => handleAnchorClick(e, '#hero')}
          className="flex items-center gap-2.5 min-w-0"
        >
          <div className="relative w-[34px] h-[34px] rounded-full overflow-hidden ring-[1.5px] ring-champagne/80 bg-obsidian-deep shrink-0 flex items-center justify-center">
            {!mobileAvatarErr ? (
              <img
                id="mobile-nav-avatar"
                src={FIXED_PROFILE_PHOTO_DATA_URI}
                alt="Mainul Islam Anik"
                className="w-full h-full object-cover object-top"
                onError={() => setMobileAvatarErr(true)}
              />
            ) : (
              <span id="mobile-nav-fallback" className="font-serif text-[11px] font-bold text-champagne">
                MA
              </span>
            )}
          </div>
          <div className="min-w-0">
            <span className="block text-[13px] font-bold tracking-[0.06em] uppercase text-slate-50 truncate leading-tight">
              MAINUL ANIK
            </span>
            <span
              id="mobile-formation-telemetry"
              className="block font-mono text-[9.5px] uppercase tracking-[0.12em] text-cyanlux truncate leading-tight mt-0.5"
            >
              {activeMeta.code} &middot; {activeMeta.name}
            </span>
          </div>
        </a>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            id="mobile-pause-btn"
            type="button"
            aria-pressed={isPaused}
            onClick={onTogglePause}
            className="toggle-3d-btn w-9 h-9 rounded-xl bg-white/[0.05] active:scale-95 border border-white/15 text-slate-300 flex items-center justify-center transition-transform"
            aria-label="Pause or resume 3D background"
            title={isPaused ? 'Resume 3D' : 'Pause 3D'}
          >
            {isPaused ? (
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
          <button
            id="mobile-burst-btn"
            type="button"
            onClick={onBurst}
            className="w-10 h-10 rounded-xl bg-white/[0.06] active:scale-95 border border-cyanlux/35 text-cyanlux flex items-center justify-center transition-transform"
            aria-label="Trigger 3D particle shockwave burst"
            title="Burst 3D Sculpture"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
          </button>
          <a
            href={LINKS.linkedinHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold inline-flex items-center justify-center gap-1 min-h-[38px] px-3.5 rounded-full text-xs tracking-tight"
            title="Connect on LinkedIn"
          >
            <span>Connect</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </header>

      {/* DESKTOP BOTTOM-RIGHT 3D FORMATION HUD PILL (>= 1536px so it never overlaps 1280-1440px content) */}
      <aside
        aria-label="Active 3D Formation HUD"
        className="hidden 2xl:flex fixed bottom-5 right-5 z-40 items-center gap-2.5 obsidian-card rounded-full pl-3.5 pr-1.5 py-1.5"
      >
        <span
          className="w-2 h-2 rounded-full bg-cyanlux shadow-[0_0_10px_rgba(6,182,212,0.9)]"
          aria-hidden="true"
        />
        <span
          id="desktop-hud-formation"
          className="font-mono text-[11px] uppercase tracking-[0.13em] text-slate-200 whitespace-nowrap"
        >
          {activeMeta.code} &middot; {activeMeta.name}
        </span>
        <button
          id="hud-burst-btn"
          type="button"
          onClick={onBurst}
          className="inline-flex items-center gap-1 rounded-full bg-cyanlux/15 hover:bg-cyanlux/25 border border-cyanlux/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-cyanlux transition-all active:scale-95"
          aria-label="Trigger 3D shockwave burst"
        >
          <Sparkles className="w-3 h-3" aria-hidden="true" />
          <span>Burst</span>
        </button>
      </aside>

      {/* MOBILE & TABLET FLOATING 5-TAB NATIVE BOTTOM DOCK (< 1024px) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-[65] px-3 pt-2 mobile-dock-wrap bg-gradient-to-t from-[#06080E] via-[#06080E]/92 to-transparent pointer-events-none"
      >
        <div className="pointer-events-auto mx-auto max-w-md rounded-2xl bg-[#0A0F1C]/92 backdrop-blur-xl border border-white/15 shadow-nav-float px-1.5 py-1 grid grid-cols-5 gap-1">
          {[
            { id: 'hero', href: '#hero', label: 'Home', Icon: Home },
            { id: 'lifecycle', href: '#lifecycle', label: 'Growth', Icon: Layers },
            { id: 'experience', href: '#experience', label: 'Work', Icon: Briefcase },
            { id: 'skills', href: '#skills', label: 'Profile', Icon: Cpu },
            { id: 'contact', href: '#contact', label: 'Connect', Icon: Send },
          ].map(({ id, href, label, Icon }) => (
            <a
              key={id}
              href={href}
              data-mobile-nav={id}
              aria-current={activeMobileId === id ? 'true' : undefined}
              onClick={(e) => handleAnchorClick(e, href)}
              className="mobile-dock-tab flex flex-col items-center justify-center gap-1 py-1.5 rounded-xl text-slate-400 transition-colors"
            >
              <span className="dock-icon-wrap w-9 h-7 rounded-lg border border-transparent flex items-center justify-center transition-all">
                <Icon className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="font-mono text-[10px] tracking-wide">{label}</span>
            </a>
          ))}
        </div>
      </nav>
    </>
  );
};
