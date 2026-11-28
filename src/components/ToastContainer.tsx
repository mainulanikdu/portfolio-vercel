import React from 'react';
import { ToastTone } from './ContactSection';

export interface ToastItem {
  id: number;
  message: string;
  tone: ToastTone;
  leaving?: boolean;
}

const ACCENT_MAP: Record<ToastTone, string> = {
  cyan: 'border-cyanlux/45 text-cyanlux',
  gold: 'border-champagne/50 text-champagne',
  emerald: 'border-emeraldstat/45 text-emerald-300',
};

export const ToastContainer: React.FC<{ toasts: ToastItem[] }> = ({ toasts }) => (
  <div
    id="toast-container"
    className="fixed top-[72px] lg:top-24 right-4 left-4 lg:left-auto z-[110] flex flex-col items-center lg:items-end gap-2 pointer-events-none"
    aria-live="polite"
    aria-atomic="true"
  >
    {toasts.map((toast) => (
      <div
        key={toast.id}
        className={`pointer-events-auto flex items-center gap-2.5 rounded-2xl bg-[#0A0F1C]/95 backdrop-blur-xl border ${
          ACCENT_MAP[toast.tone]
        } px-4 py-2.5 shadow-2xl text-xs sm:text-sm font-medium text-slate-100 transition-all duration-300 ${
          toast.leaving ? '-translate-y-1 opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <span className="w-2 h-2 rounded-full bg-current shrink-0" />
        <span>{toast.message}</span>
      </div>
    ))}
  </div>
);
