import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { ROLE_DATA } from '../data/portfolioData';
import { useSmoothScroll } from '../context/SmoothScrollContext';

interface RoleBottomSheetProps {
  roleKey: 'beup' | 'bansdoc' | null;
  onClose: () => void;
}

export const RoleBottomSheet: React.FC<RoleBottomSheetProps> = ({ roleKey, onClose }) => {
  const { pauseScroll, resumeScroll } = useSmoothScroll();
  const [mountedKey, setMountedKey] = useState<'beup' | 'bansdoc' | null>(null);
  const [visible, setVisible] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (roleKey) {
      setMountedKey(roleKey);
      document.body.style.overflow = 'hidden';
      pauseScroll();
      const raf = requestAnimationFrame(() => {
        setVisible(true);
        closeBtnRef.current?.focus();
      });
      return () => cancelAnimationFrame(raf);
    } else if (mountedKey) {
      setVisible(false);
      document.body.style.overflow = '';
      resumeScroll();
      const timer = window.setTimeout(() => {
        setMountedKey(null);
      }, 320);
      return () => window.clearTimeout(timer);
    }
  }, [roleKey, mountedKey, pauseScroll, resumeScroll]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = '';
      resumeScroll();
    };
  }, [resumeScroll]);

  useEffect(() => {
    if (!mountedKey) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'button, a, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mountedKey, onClose]);

  if (!mountedKey) return null;
  const data = ROLE_DATA[mountedKey];

  return (
    <div
      id="role-sheet"
      className="fixed inset-0 z-[100]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sheet-role-title"
    >
      <div
        id="role-sheet-backdrop"
        onClick={onClose}
        className={`sheet-backdrop fixed inset-0 bg-black/75 backdrop-blur-sm ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div className="fixed inset-x-0 bottom-0 flex justify-center px-2 sm:px-6 pointer-events-none">
        <div
          ref={panelRef}
          id="role-sheet-panel"
          data-lenis-prevent
          className={`sheet-panel pointer-events-auto w-full max-w-2xl rounded-t-3xl bg-[#0A0F1C] border-t border-x border-white/15 shadow-2xl p-6 sm:p-8 max-h-[86vh] overflow-y-auto ${
            visible ? 'translate-y-0' : 'translate-y-full'
          }`}
        >
          <div className="w-12 h-1.5 rounded-full bg-slate-600/70 mx-auto mb-6" aria-hidden="true" />

          <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-white/10">
            <div>
              <span
                id="sheet-role-period"
                className="font-mono text-xs uppercase tracking-[0.14em] text-cyanlux block mb-1.5"
              >
                {data.period}
              </span>
              <h3
                id="sheet-role-title"
                className="font-serif card-heading text-2xl sm:text-3xl font-semibold text-slate-50"
              >
                {data.title}
              </h3>
              <p id="sheet-role-org" className="text-sm sm:text-base text-champagne font-medium mt-1">
                {data.org}
              </p>
            </div>
            <button
              ref={closeBtnRef}
              id="role-sheet-close"
              type="button"
              onClick={onClose}
              className="w-10 h-10 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-slate-200 flex items-center justify-center shrink-0"
              aria-label="Close role details"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400 mb-2">
                Role Mandate
              </h4>
              <p id="sheet-role-overview" className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {data.overview}
              </p>
            </div>

            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400 mb-3">
                Verified Responsibilities
              </h4>
              <ul id="sheet-role-deliverables" className="space-y-3 text-sm sm:text-base text-slate-200">
                {data.deliverables.map((item, i) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl bg-white/[0.03] border border-white/10 p-3.5"
                  >
                    <span className="font-mono text-xs text-cyanlux font-semibold mt-0.5">
                      0{i + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400 mb-3">
                Core Focus Areas
              </h4>
              <div id="sheet-role-tags" className="flex flex-wrap gap-2">
                {data.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[11px] text-slate-200 bg-cobalt/15 border border-cyanlux/35 px-3 py-1 rounded-lg"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
