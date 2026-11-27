import React, { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from './lib/gsap';
import { SculptureCanvas, SculptureHandle } from './components/SculptureCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DomainTicker } from './components/DomainTicker';
import { AccountGrowthSection } from './components/AccountGrowthSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { CredentialsSection } from './components/CredentialsSection';
import { ContactSection, ToastTone } from './components/ContactSection';
import { RoleBottomSheet } from './components/RoleBottomSheet';
import { ToastContainer, ToastItem } from './components/ToastContainer';

export const App: React.FC = () => {
  const appRef = useRef<HTMLDivElement | null>(null);
  const sculptureRef = useRef<SculptureHandle | null>(null);
  const cursorAuraRef = useRef<HTMLDivElement | null>(null);
  const lastRoleTriggerRef = useRef<HTMLElement | null>(null);
  const toastIdRef = useRef(0);

  const [activeFormationIndex, setActiveFormationIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activeRoleKey, setActiveRoleKey] = useState<'beup' | 'bansdoc' | null>(null);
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

  const handleTogglePause = useCallback(() => {
    setIsPaused((prev) => {
      const next = !prev;
      sculptureRef.current?.setPaused(next);
      showToast(next ? '3D Background Paused' : '3D Background Resumed', next ? 'gold' : 'cyan');
      return next;
    });
  }, [showToast]);

  const handleManualBurst = useCallback(() => {
    sculptureRef.current?.triggerBurst(1.15);
    showToast('3D Shockwave Burst Triggered', 'cyan');
  }, [showToast]);

  const handleCustomBurst = useCallback((power = 1.0, hexTint: number | null = null) => {
    sculptureRef.current?.triggerBurst(power, hexTint);
  }, []);

  const handleResumeDownload = useCallback(() => {
    sculptureRef.current?.triggerBurst(1.3, 0xf5c26b);
    showToast('Downloading Mainul_Islam_Anik_Resume.pdf', 'gold');
  }, [showToast]);

  const handleOpenRoleModal = useCallback(
    (key: 'beup' | 'bansdoc', triggerEl: HTMLElement | null) => {
      lastRoleTriggerRef.current = triggerEl;
      setActiveRoleKey(key);
    },
    []
  );

  const handleCloseRoleModal = useCallback(() => {
    setActiveRoleKey(null);
    window.setTimeout(() => {
      lastRoleTriggerRef.current?.focus();
    }, 340);
  }, []);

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

      // 2. Scroll-Triggered 3D Formation Morph on Every Section
      const sections = gsap.utils.toArray<HTMLElement>('section[data-section-index]');
      sections.forEach((sec) => {
        const idx = parseInt(sec.getAttribute('data-section-index') || '0', 10);
        ScrollTrigger.create({
          trigger: sec,
          start: 'top 52%',
          end: 'bottom 48%',
          onEnter: () => sculptureRef.current?.setFormation(idx, true),
          onEnterBack: () => sculptureRef.current?.setFormation(idx, true),
        });
      });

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

      // 4. Architectural 3D Unfold Section Reveals (Reduced-Motion Guarded)
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray<HTMLElement>('.reveal-3d').forEach((el) => {
          gsap.from(el, {
            y: 22,
            rotateX: 6,
            opacity: 0,
            transformOrigin: 'top center',
            transformPerspective: 1050,
            duration: 0.58,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 89%',
              once: true,
            },
          });
        });
      });

      // Refresh ScrollTrigger measurements once Google Fonts settle
      let cancelled = false;
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          if (!cancelled) ScrollTrigger.refresh();
        });
      }

      return () => {
        cancelled = true;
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

      {/* Persistent 60FPS Three.js WebGL 3D Micro-Sphere Sculpture Canvas & Ambient Depth */}
      <div className="aurora-orb-a" aria-hidden="true" />
      <div className="aurora-orb-b" aria-hidden="true" />
      <SculptureCanvas ref={sculptureRef} onFormationChange={setActiveFormationIndex} />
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

      {/* Navigation Shell (Desktop Floating Nav, Mobile Bar, Formation HUD, Mobile Bottom Dock) */}
      <Navbar
        activeFormationIndex={activeFormationIndex}
        isPaused={isPaused}
        onTogglePause={handleTogglePause}
        onBurst={handleManualBurst}
      />

      {/* MAIN CONTENT LAYER */}
      <main id="main-content" className="relative z-10">
        <HeroSection
          activeFormationIndex={activeFormationIndex}
          onResumeDownload={handleResumeDownload}
        />
        <DomainTicker />
        <AccountGrowthSection onStageTransitionBurst={() => handleCustomBurst(0.42)} />
        <ExperienceSection onOpenRoleModal={handleOpenRoleModal} />
        <SkillsSection />
        <CredentialsSection />
        <ContactSection
          onToast={showToast}
          onBurst={handleCustomBurst}
          onResumeDownload={handleResumeDownload}
        />
      </main>

      {/* Spring Bottom-Sheet Modal (Full Role Scope) */}
      <RoleBottomSheet roleKey={activeRoleKey} onClose={handleCloseRoleModal} />

      {/* Non-Blocking Executive Toast Container */}
      <ToastContainer toasts={toasts} />
    </div>
  );
};

export default App;
