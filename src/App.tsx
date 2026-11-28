import React, { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from './lib/gsap';
import type { SculptureHandle } from './components/SculptureCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DomainTicker } from './components/DomainTicker';
import { AccountGrowthSection } from './components/AccountGrowthSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactSection, ToastTone } from './components/ContactSection';
import { ToastContainer, ToastItem } from './components/ToastContainer';

const SculptureCanvas = lazy(() => import('./components/SculptureCanvas'));

export const App: React.FC = () => {
  const appRef = useRef<HTMLDivElement | null>(null);
  const sculptureRef = useRef<SculptureHandle | null>(null);
  const cursorAuraRef = useRef<HTMLDivElement | null>(null);
  const toastIdRef = useRef(0);
  const navLockUntilRef = useRef(0);

  const [activeFormationIndex, setActiveFormationIndex] = useState(0);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback((message: string, tone: ToastTone = 'cyan') => {
    const id = ++toastIdRef.current;
    setToasts((prev) => [...prev, { id, message, tone }]);

    window.setTimeout(() => {
      setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, leaving: true } : t)));
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 320);
    }, 2500);
  }, []);

  const handleNavigateSection = useCallback((sectionIndex: number) => {
    navLockUntilRef.current = performance.now() + 900;
    setActiveFormationIndex(sectionIndex);
    sculptureRef.current?.setFormation(sectionIndex, true);
  }, []);

  const handleCustomBurst = useCallback((power = 1.0, hexTint: number | null = null) => {
    sculptureRef.current?.triggerBurst(power, hexTint);
  }, []);

  const handleResumeDownload = useCallback(() => {
    sculptureRef.current?.triggerBurst(1.3, 0xf5c26b);
    showToast('Downloading Mainul_Islam_Anik_Resume.pdf', 'gold');
  }, [showToast]);

  // Global GSAP ScrollTrigger Choreography via @gsap/react useGSAP (100% StrictMode-safe)
  useGSAP(
    () => {
      // 1. Top Gold-Cyan Scroll Progress Hairline
      gsap.to('#scroll-progress-bar', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.12,
        },
      });

      // 2. Scroll-Synced Active Section & 3D Formation Detection
      const sections = gsap.utils.toArray<HTMLElement>('section[data-section-index]');
      const activateSection = (idx: number, burst: boolean) => {
        if (performance.now() < navLockUntilRef.current) return;
        setActiveFormationIndex(idx);
        sculptureRef.current?.setFormation(idx, burst);
      };

      sections.forEach((sec) => {
        const idx = parseInt(sec.getAttribute('data-section-index') || '0', 10);
        ScrollTrigger.create({
          trigger: sec,
          start: 'top 44%',
          end: 'bottom 44%',
          onToggle: (self) => {
            if (self.isActive) activateSection(idx, true);
          },
        });
      });

      // Fallback sync on fast programmatic jumps or reaching top/bottom edges
      const syncClosestSection = () => {
        if (performance.now() < navLockUntilRef.current) return;
        const scrollY = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollY <= 24) {
          activateSection(0, false);
          return;
        }
        if (maxScroll > 0 && scrollY >= maxScroll - 48) {
          activateSection(sections.length - 1, false);
          return;
        }
        const probeY = window.innerHeight * 0.38;
        let matchedIdx = 0;
        for (const sec of sections) {
          const rect = sec.getBoundingClientRect();
          if (rect.top <= probeY) {
            matchedIdx = parseInt(sec.getAttribute('data-section-index') || '0', 10);
          }
        }
        activateSection(matchedIdx, false);
      };

      window.addEventListener('scroll', syncClosestSection, { passive: true });

      // 3. Luminous Vertical Career Spine Draw
      const spineFill = document.getElementById('career-spine-fill');
      const expSection = document.getElementById('experience');
      if (spineFill && expSection) {
        gsap.to(spineFill, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: expSection,
            start: 'top 66%',
            end: 'bottom 70%',
            scrub: 0.25,
          },
        });
      }

      // Refresh ScrollTrigger measurements once Google Fonts settle
      let cancelled = false;
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          if (!cancelled) ScrollTrigger.refresh();
        });
      }

      return () => {
        cancelled = true;
        window.removeEventListener('scroll', syncClosestSection);
      };
    },
    { scope: appRef }
  );

  // Desktop Spotlight Glow + Kinetic Cursor Aura (Fine Pointer Only)
  useEffect(() => {
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!hasFinePointer) return;

    let auraVisible = false;
    const handlePointerMove = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const card = target?.closest<HTMLElement>('.spotlight-surface');
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--spot-x', `${e.clientX - r.left}px`);
        card.style.setProperty('--spot-y', `${e.clientY - r.top}px`);
      }

      const aura = cursorAuraRef.current;
      if (aura && !prefersReducedMotion) {
        if (!auraVisible) {
          aura.style.opacity = '1';
          auraVisible = true;
        }
        aura.style.transform = `translate3d(${e.clientX - 170}px, ${e.clientY - 170}px, 0)`;
      }
    };

    const handlePointerLeave = () => {
      const aura = cursorAuraRef.current;
      if (aura) {
        aura.style.opacity = '0';
        auraVisible = false;
      }
    };

    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);
    return () => {
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <div ref={appRef} className="relative min-h-screen">
      {/* Skip to Main Content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:bg-champagne focus:text-void focus:px-4 focus:py-2.5 focus:rounded-xl focus:text-sm focus:font-bold focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Lazy-Loaded 60FPS Three.js WebGL 3D Micro-Sphere Sculpture Canvas & Ambient Depth */}
      <div className="aurora-orb-a" aria-hidden="true" />
      <div className="aurora-orb-b" aria-hidden="true" />
      <Suspense fallback={null}>
        <SculptureCanvas ref={sculptureRef} onFormationChange={setActiveFormationIndex} />
      </Suspense>
      <div ref={cursorAuraRef} id="cursor-aura" aria-hidden="true" />

      {/* Subtle Edge Scrim ensuring high contrast over particles */}
      <div
        className="fixed inset-0 z-[1] pointer-events-none bg-[radial-gradient(circle_at_center,transparent_30%,rgba(6,8,14,0.62)_100%)]"
        aria-hidden="true"
      />

      {/* Crisp 2px Top Gold-Cyan Scroll Progress Hairline */}
      <div
        className="fixed top-0 left-0 right-0 h-[2px] z-[90] bg-white/5 pointer-events-none"
        aria-hidden="true"
      >
        <div
          id="scroll-progress-bar"
          className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-cyanlux via-cobalt to-champagne shadow-[0_0_12px_rgba(6,182,212,0.85)]"
        />
      </div>

      {/* Navigation Shell (Desktop Floating Nav, Mobile Bar, Mobile Bottom Dock) */}
      <Navbar
        activeFormationIndex={activeFormationIndex}
        onNavigateSection={handleNavigateSection}
      />

      {/* MAIN CONTENT LAYER */}
      <main id="main-content" className="relative z-10">
        <HeroSection
          activeFormationIndex={activeFormationIndex}
          onResumeDownload={handleResumeDownload}
        />
        <DomainTicker />
        <AccountGrowthSection onStageTransitionBurst={() => handleCustomBurst(0.42)} />
        <ExperienceSection />
        <SkillsSection />
        <CredentialsSection />
        <ContactSection
          onToast={showToast}
          onBurst={handleCustomBurst}
          onResumeDownload={handleResumeDownload}
        />
      </main>

      {/* Non-Blocking Executive Toast Container */}
      <ToastContainer toasts={toasts} />
    </div>
  );
};

export default App;
