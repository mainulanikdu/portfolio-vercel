import React, { useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  ClipboardCopy,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  PhoneOutgoing,
  Send,
} from 'lucide-react';
import { LINKS } from '../data/portfolioData';
import { gsap, useGSAP } from '../lib/gsap';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { MagneticButton } from './MagneticButton';

export type ToastTone = 'cyan' | 'gold' | 'emerald';

interface ContactSectionProps {
  onToast: (message: string, tone?: ToastTone) => void;
  onBurst: (power?: number, hexTint?: number | null) => void;
  onResumeDownload: () => void;
}

const TOPICS = [
  'Key Account Partnership',
  'Business Development',
  'Client Consultation',
  'General Inquiry',
] as const;

function copyToClipboardSafe(text: string): boolean {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).catch(() => {});
    return true;
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.top = '-9999px';
  ta.style.left = '-9999px';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(ta);
  return ok;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onToast,
  onBurst,
  onResumeDownload,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollToHash } = useSmoothScroll();
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string>(TOPICS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [readyMailto, setReadyMailto] = useState<string | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.contact-header-reveal', {
          y: 26,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.contact-header-reveal',
            start: 'top 86%',
            once: true,
          },
        });

        gsap.from('.contact-card-reveal', {
          y: 28,
          opacity: 0,
          duration: 0.74,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.contact-cards-grid',
            start: 'top 86%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  const handleCopy = (key: string, value: string, label: string) => {
    copyToClipboardSafe(value);
    onBurst(0.55, 0x10b981);
    setCopiedKey(key);
    onToast(`${label} copied to clipboard`, 'emerald');
    window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 2000);
  };

  const validate = () => {
    const nextErrors: { name?: string; email?: string; message?: string } = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please share a brief message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return nextErrors;
  };

  const buildDraftPayload = () => {
    const safeName = name.trim() || 'Prospective Partner';
    const safeEmail = email.trim();
    const safeMessage =
      message.trim() || 'I would like to connect regarding a potential opportunity.';
    const subject = `[${selectedTopic}] Inquiry from ${safeName}`;
    const body = `Hello Mainul,\n\nTopic: ${selectedTopic}\n\n${safeMessage}\n\nBest regards,\n${safeName}${
      safeEmail ? '\n' + safeEmail : ''
    }`;
    return {
      subject,
      body,
      fullText: `To: ${LINKS.email}\nSubject: ${subject}\n\n${body}`,
      href: `${LINKS.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        body
      )}`,
    };
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      const firstId = nextErrors.name
        ? 'composer-name'
        : nextErrors.email
        ? 'composer-email'
        : 'composer-message';
      document.getElementById(firstId)?.focus();
      return;
    }

    const draft = buildDraftPayload();
    setReadyMailto(draft.href);
    onBurst(1.45, 0xf5c26b);
    onToast('Email draft launched — 3D supernova triggered!', 'emerald');

    const a = document.createElement('a');
    a.href = draft.href;
    a.click();
  };

  const handleCopyDraft = () => {
    const draft = buildDraftPayload();
    copyToClipboardSafe(draft.fullText);
    onBurst(0.65, 0x06b6d4);
    onToast('Formatted email draft copied to clipboard!', 'emerald');
  };

  const handleWhatsAppComposer = () => {
    const safeName = name.trim() || 'Website Visitor';
    const safeMessage =
      message.trim() || `Hello Mainul, I would like to connect regarding ${selectedTopic}.`;
    const waText = `Hello Mainul,\n\n*Topic:* ${selectedTopic}\n*From:* ${safeName}\n\n${safeMessage}`;
    const waUrl = `${LINKS.whatsappHref}?text=${encodeURIComponent(waText)}`;
    onBurst(1.35, 0x10b981);
    onToast('Opening WhatsApp with your message...', 'emerald');
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const year = new Date().getFullYear();

  return (
    <section
      ref={sectionRef}
      id="contact"
      data-section-index="5"
      className="relative py-20 sm:py-28 lg:py-36 pb-28 lg:pb-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="contact-header-reveal mb-12 lg:mb-14">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-cyanlux mb-3.5">
            <span>06 / Direct Connect Hub</span>
            <span className="text-slate-500">&middot;</span>
            <span className="text-champagne">Signal Beacon</span>
          </div>
          <h2 className="font-serif section-heading text-3xl sm:text-4xl lg:text-[3.25rem] font-semibold text-slate-50 max-w-3xl">
            Let&rsquo;s Build Your Next{' '}
            <em className="italic font-medium text-champagne">Strategic Partnership.</em>
          </h2>
        </div>

        <div className="contact-cards-grid grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left 5 Cols: Direct Executive Contact Cards */}
          <div className="contact-card-reveal lg:col-span-5 obsidian-card spotlight-surface rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-serif card-heading text-2xl font-semibold text-slate-50 mb-2">
                Direct Channels
              </h3>
              <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed mb-7">
                Reach out directly for key account partnerships, business development initiatives,
                or client consultation across IT &amp; technology services.
              </p>

              <div className="space-y-4">
                {/* Email */}
                <div className="rounded-2xl bg-obsidian-deep/90 border border-white/10 p-4">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-slate-400">
                      Direct Email
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', LINKS.email, 'Email')}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-all min-h-[32px] ${
                        copiedKey === 'email'
                          ? 'bg-emeraldstat/25 border-emeraldstat/50 text-emerald-300'
                          : 'bg-white/[0.05] hover:bg-cyanlux/20 border-white/15 hover:border-cyanlux/45 text-cyanlux'
                      }`}
                    >
                      <Copy className="w-3 h-3" aria-hidden="true" />
                      <span>{copiedKey === 'email' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <a
                    href={LINKS.emailHref}
                    className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-slate-50 hover:text-cyanlux transition-colors break-all"
                  >
                    <span>{LINKS.email}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-cyanlux" aria-hidden="true" />
                  </a>
                </div>

                {/* Phone */}
                <div className="rounded-2xl bg-obsidian-deep/90 border border-white/10 p-4">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-slate-400">
                      Direct Telephone
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy('phone', LINKS.phoneDisplay, 'Phone number')}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-all min-h-[32px] ${
                        copiedKey === 'phone'
                          ? 'bg-emeraldstat/25 border-emeraldstat/50 text-emerald-300'
                          : 'bg-white/[0.05] hover:bg-cyanlux/20 border-white/15 hover:border-cyanlux/45 text-cyanlux'
                      }`}
                    >
                      <Copy className="w-3 h-3" aria-hidden="true" />
                      <span>{copiedKey === 'phone' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <a
                    href={LINKS.phoneHref}
                    className="inline-flex items-center gap-2 font-mono text-sm sm:text-base font-semibold text-slate-50 hover:text-cyanlux transition-colors"
                  >
                    <span>{LINKS.phoneDisplay}</span>
                    <PhoneOutgoing className="w-4 h-4 shrink-0 text-champagne" aria-hidden="true" />
                  </a>
                </div>

                {/* WhatsApp Direct */}
                <div className="rounded-2xl bg-obsidian-deep/90 border border-[#25D366]/25 p-4">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-emerald-300">
                      WhatsApp Direct
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy('whatsapp', LINKS.phoneCompact, 'WhatsApp number')}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-all min-h-[32px] ${
                        copiedKey === 'whatsapp'
                          ? 'bg-emeraldstat/25 border-emeraldstat/50 text-emerald-300'
                          : 'bg-white/[0.05] hover:bg-emeraldstat/20 border-white/15 hover:border-emeraldstat/45 text-emerald-300'
                      }`}
                    >
                      <Copy className="w-3 h-3" aria-hidden="true" />
                      <span>{copiedKey === 'whatsapp' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <a
                    href={LINKS.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-sm sm:text-base font-semibold text-slate-50 hover:text-emerald-300 transition-colors"
                  >
                    <span>{LINKS.whatsappDisplay}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  </a>
                </div>

                {/* LinkedIn Profile */}
                <div className="rounded-2xl bg-obsidian-deep/90 border border-sky-500/25 p-4">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-sky-300">
                      LinkedIn Profile
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy('linkedin', LINKS.linkedinHref, 'LinkedIn URL')}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-all min-h-[32px] ${
                        copiedKey === 'linkedin'
                          ? 'bg-emeraldstat/25 border-emeraldstat/50 text-emerald-300'
                          : 'bg-white/[0.05] hover:bg-sky-500/20 border-white/15 hover:border-sky-400/50 text-sky-300'
                      }`}
                    >
                      <Copy className="w-3 h-3" aria-hidden="true" />
                      <span>{copiedKey === 'linkedin' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <a
                    href={LINKS.linkedinHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-slate-50 hover:text-sky-300 transition-colors break-all"
                  >
                    <span>{LINKS.linkedinDisplay}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-sky-400" aria-hidden="true" />
                  </a>
                </div>

                {/* Location */}
                <div className="rounded-2xl bg-obsidian-deep/90 border border-white/10 p-4">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-slate-400">
                      Location
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy('location', LINKS.location, 'Location')}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider transition-all min-h-[32px] ${
                        copiedKey === 'location'
                          ? 'bg-emeraldstat/25 border-emeraldstat/50 text-emerald-300'
                          : 'bg-white/[0.05] hover:bg-cyanlux/20 border-white/15 hover:border-cyanlux/45 text-cyanlux'
                      }`}
                    >
                      <Copy className="w-3 h-3" aria-hidden="true" />
                      <span>{copiedKey === 'location' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <div className="flex items-center gap-2 text-sm sm:text-base font-medium text-slate-200">
                    <MapPin className="w-4 h-4 text-champagne shrink-0" aria-hidden="true" />
                    <span>{LINKS.location}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 mt-7 pt-6 border-t border-white/10">
              <a
                href={LINKS.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 py-3 text-xs font-mono uppercase tracking-wider text-slate-100 transition-colors min-h-[44px]"
              >
                <Phone className="w-3.5 h-3.5 text-champagne" aria-hidden="true" />
                <span>Call Now</span>
              </a>
              <a
                href={LINKS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/12 hover:bg-[#25D366]/22 border border-[#25D366]/35 py-3 text-xs font-mono uppercase tracking-wider text-emerald-300 transition-colors min-h-[44px]"
              >
                <svg
                  className="w-3.5 h-3.5 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  aria-hidden="true"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                <span>WhatsApp</span>
              </a>
              <a
                href={LINKS.emailHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 py-3 text-xs font-mono uppercase tracking-wider text-slate-100 transition-colors min-h-[44px]"
              >
                <Mail className="w-3.5 h-3.5 text-cyanlux" aria-hidden="true" />
                <span>Email Direct</span>
              </a>
              <a
                href={LINKS.resumeHref}
                download={LINKS.resumeDownload}
                onClick={onResumeDownload}
                className="resume-dl-trigger inline-flex items-center justify-center gap-2 rounded-xl bg-champagne/15 hover:bg-champagne/25 border border-champagne/40 py-3 text-xs font-mono uppercase tracking-wider text-champagne transition-colors min-h-[44px]"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>

          {/* Right 7 Cols: Interactive Quick Inquiry Composer */}
          <div className="contact-card-reveal lg:col-span-7 obsidian-card spotlight-surface rounded-3xl p-6 sm:p-8 lg:p-10">
            <div className="flex items-center justify-between pb-5 mb-6 border-b border-white/10">
              <div>
                <h3 className="font-serif card-heading text-2xl font-semibold text-slate-50">
                  Quick Inquiry Composer
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Select a topic to compose a structured email brief.
                </p>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-300 bg-emeraldstat/15 border border-emeraldstat/30 px-2.5 py-1 rounded-full shrink-0">
                Direct Brief
              </span>
            </div>

            <form id="inquiry-form" noValidate onSubmit={handleSubmit} className="space-y-5">
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-300 mb-2.5">
                  Inquiry Topic
                </span>
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Inquiry Topic">
                  {TOPICS.map((topic) => {
                    const active = selectedTopic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setSelectedTopic(topic)}
                        className={`topic-chip rounded-xl px-3.5 py-2 text-xs font-medium border transition-all min-h-[40px] ${
                          active
                            ? 'bg-cobalt/25 border-cyanlux/55 text-white'
                            : 'bg-obsidian-deep/85 border-white/15 text-slate-300 hover:border-white/35 hover:text-white'
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="composer-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-300 mb-2"
                  >
                    Your Name <span className="text-champagne" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="composer-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Full name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby="composer-name-err"
                    className={`w-full rounded-xl bg-obsidian-deep/90 border focus:border-cyanlux text-slate-50 placeholder-slate-500 px-4 py-3 text-base sm:text-sm transition-colors ${
                      errors.name ? 'border-rose-400' : 'border-white/15'
                    }`}
                  />
                  {errors.name && (
                    <p id="composer-name-err" className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="composer-email"
                    className="block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-300 mb-2"
                  >
                    Your Email <span className="text-champagne" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="composer-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby="composer-email-err"
                    className={`w-full rounded-xl bg-obsidian-deep/90 border focus:border-cyanlux text-slate-50 placeholder-slate-500 px-4 py-3 text-base sm:text-sm transition-colors ${
                      errors.email ? 'border-rose-400' : 'border-white/15'
                    }`}
                  />
                  {errors.email && (
                    <p id="composer-email-err" className="mt-1.5 text-xs text-rose-400" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="composer-message"
                  className="block font-mono text-[11px] uppercase tracking-[0.14em] text-slate-300 mb-2"
                >
                  Message <span className="text-champagne" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="composer-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Share context about your organization, partnership goals, or consultation request..."
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={errors.message ? 'true' : 'false'}
                  aria-describedby="composer-message-err"
                  className={`w-full rounded-xl bg-obsidian-deep/90 border focus:border-cyanlux text-slate-50 placeholder-slate-500 px-4 py-3 text-base sm:text-sm transition-colors resize-y ${
                    errors.message ? 'border-rose-400' : 'border-white/15'
                  }`}
                />
                {errors.message && (
                  <p id="composer-message-err" className="mt-1.5 text-xs text-rose-400" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  id="composer-copy-draft-btn"
                  type="button"
                  onClick={handleCopyDraft}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 px-4 py-3.5 text-xs font-mono uppercase tracking-wider text-slate-200 transition-colors min-h-[48px]"
                >
                  <ClipboardCopy className="w-4 h-4 text-cyanlux" aria-hidden="true" />
                  <span>Copy Draft</span>
                </button>

                <div className="flex flex-wrap items-center gap-2.5 flex-1 sm:flex-initial justify-end">
                  <MagneticButton
                    id="composer-whatsapp-btn"
                    type="button"
                    onClick={handleWhatsAppComposer}
                    strength={0.18}
                    maxShift={8}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366]/18 hover:bg-[#25D366]/30 border border-[#25D366]/55 text-emerald-200 px-5 py-3.5 text-sm font-bold transition-colors min-h-[48px]"
                  >
                    <svg
                      className="w-4 h-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      aria-hidden="true"
                    >
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                    <span>Send via WhatsApp</span>
                  </MagneticButton>

                  <MagneticButton
                    type="submit"
                    strength={0.18}
                    maxShift={8}
                    className="btn-gold inline-flex items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm min-h-[48px]"
                  >
                    <span>Launch Email</span>
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </MagneticButton>
                </div>
              </div>
            </form>

            {/* Post-Submit Confirmation Panel */}
            {readyMailto && (
              <div
                id="composer-ready-box"
                className="mt-5 rounded-2xl bg-emeraldstat/10 border border-emeraldstat/35 p-4 sm:p-5"
                role="status"
                aria-live="polite"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emeraldstat/20 border border-emeraldstat/40 text-emerald-300 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Executive Email Draft Launched
                      </p>
                      <p className="text-xs text-slate-300 mt-0.5">
                        If your mail client did not open automatically, click below or copy the
                        draft.
                      </p>
                    </div>
                  </div>
                  <a
                    id="composer-mailto-btn"
                    href={readyMailto}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-cobalt hover:bg-blue-600 text-white px-4 py-2 text-xs font-semibold transition-colors min-h-[40px]"
                  >
                    <span>Open Mail Client</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Executive Footer */}
        <footer className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <span className="font-serif text-base font-bold text-slate-100 tracking-[-0.015em]">
              Mainul Islam Anik<span className="text-champagne">.</span>
            </span>
            <span className="text-slate-600" aria-hidden="true">
              |
            </span>
            <span>
              &copy; <span id="footer-year">{year}</span> &middot; {LINKS.location}
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-[11px] uppercase tracking-[0.12em]">
            <a
              href={LINKS.resumeHref}
              download={LINKS.resumeDownload}
              onClick={onResumeDownload}
              className="resume-dl-trigger text-champagne hover:text-white transition-colors"
            >
              Resume PDF
            </a>
            <a href={LINKS.phoneHref} className="text-slate-300 hover:text-cyanlux transition-colors">
              Call
            </a>
            <a
              href={LINKS.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-300 hover:text-emerald-200 transition-colors"
            >
              WhatsApp
            </a>
            <a href={LINKS.emailHref} className="text-slate-300 hover:text-cyanlux transition-colors">
              Email
            </a>
            <a
              href={LINKS.linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-300 hover:text-sky-200 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToHash('#hero');
              }}
              className="inline-flex items-center gap-1.5 text-slate-300 hover:text-cyanlux transition-colors py-1.5"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
};
