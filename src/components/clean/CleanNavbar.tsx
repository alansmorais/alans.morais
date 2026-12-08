import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Language } from '../../types';
import { cleanLandingData } from '../../data/cleanLandingData';
import { getAlanSMBookingUrls } from '../AlanSMBookingDetailView';

interface CleanNavbarProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  onResetHome?: () => void;
}

const LANGS: { code: Language; label: string }[] = [
  { code: 'pl', label: 'PL' },
  { code: 'br', label: 'BR' },
  { code: 'es', label: 'ES' },
  { code: 'en', label: 'EN' },
];

export const CleanNavbar: React.FC<CleanNavbarProps> = ({
  currentLang,
  onLanguageChange,
  onResetHome,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = cleanLandingData[currentLang]?.nav || cleanLandingData.pl.nav;
  const { trialUrl, signinUrl } = getAlanSMBookingUrls(currentLang);

  const navLinks = [
    { href: '#features', label: t.features },
    { href: '#how-it-works', label: t.howItWorks },
    { href: '#pricing', label: t.pricing },
    { href: '#portfolio', label: t.portfolio },
    { href: '#faq', label: t.faq },
  ];

  const handleBrandClick = (e: React.MouseEvent) => {
    if (onResetHome) {
      e.preventDefault();
      onResetHome();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 h-20 flex items-center justify-between gap-6">
        {/* Brand + Left Nav (matching Pratti's ultra-clean single row) */}
        <div className="flex items-center gap-9">
          <a
            href={`/${currentLang}/`}
            onClick={handleBrandClick}
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-sm shadow-blue-600/20">
              <span className="text-white font-extrabold text-base tracking-tight">A</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="font-extrabold text-lg tracking-tight text-[#0B132B]">AlanSM</span>
              <span className="font-medium text-lg tracking-tight text-slate-500">Booking</span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={onResetHome}
                className="text-[14px] font-medium text-slate-600 hover:text-[#0B132B] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Right Actions: Language Pills + Sign in + Primary Pill CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center gap-0.5 p-1 rounded-full bg-slate-100/90 border border-slate-200/70">
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => onLanguageChange(l.code)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                  currentLang === l.code
                    ? 'bg-white text-[#0B132B] shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          <a
            href={signinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[14px] font-semibold text-slate-700 hover:text-blue-600 transition-colors px-2 py-2"
          >
            {t.signIn}
          </a>

          <a
            href={trialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-[14px] font-semibold shadow-sm shadow-blue-600/20 transition-all hover:scale-[1.01]"
          >
            <span>{t.cta}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-2.5">
          <div className="flex items-center gap-0.5 p-0.5 rounded-full bg-slate-100 border border-slate-200/70">
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => onLanguageChange(l.code)}
                className={`px-2 py-1 rounded-full text-[10px] font-bold transition-all ${
                  currentLang === l.code
                    ? 'bg-white text-[#0B132B] shadow-xs'
                    : 'text-slate-500'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-5 py-5 space-y-4 shadow-lg">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  setMobileOpen(false);
                  if (onResetHome) onResetHome();
                }}
                className="text-sm font-medium text-slate-700 hover:text-blue-600 py-1"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
            <a
              href={signinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center py-2.5 rounded-full border border-slate-200 text-sm font-semibold text-slate-700"
            >
              {t.signIn}
            </a>
            <a
              href={trialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-1.5 py-3 rounded-full bg-blue-600 text-white text-sm font-semibold"
            >
              <span>{t.cta}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
