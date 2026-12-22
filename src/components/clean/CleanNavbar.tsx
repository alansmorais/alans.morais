import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BookeiLanguage, cleanLandingData } from '../../data/cleanLandingData';
import { getAlanSMBookingUrls } from '../AlanSMBookingDetailView';

interface CleanNavbarProps {
  currentLang: BookeiLanguage;
  onLanguageChange: (lang: BookeiLanguage) => void;
  onResetHome?: () => void;
}

const LANGS: { code: BookeiLanguage; label: string }[] = [
  { code: 'br', label: 'BR' },
  { code: 'pl', label: 'PL' },
  { code: 'no', label: 'NO' },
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
  const { trialUrl, signinUrl } = getAlanSMBookingUrls(currentLang === 'no' ? 'en' : currentLang);

  const navLinks = [
    { href: '#features', label: t.features },
    { href: '#segments', label: t.segments },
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
    <header className="sticky top-0 z-50 bg-[#090d16]/90 backdrop-blur-xl border-b border-slate-800/80">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 h-20 flex items-center justify-between gap-4">
        {/* Brand + Clean Left Nav */}
        <div className="flex items-center gap-7">
          <a
            href={`/${currentLang}/`}
            onClick={handleBrandClick}
            className="flex items-center gap-2.5 shrink-0 group"
          >
            <img
              src="/images/bookei-logo.png"
              alt="Bookei by AlanSM Solutions"
              className="w-9 h-9 rounded-xl shadow-md shadow-blue-600/30 object-contain"
            />
            <div className="flex items-baseline gap-1.5">
              <span className="font-extrabold text-xl tracking-tight text-white">Bookei</span>
              <span className="text-[11px] font-medium text-blue-400/90 hidden sm:inline">by AlanSM</span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={onResetHome}
                className="text-[13.5px] font-medium text-slate-300 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Right Actions: Language Switcher + Sign in + Cobalt Pill CTA */}
        <div className="hidden lg:flex items-center gap-3.5">
          <div className="flex items-center gap-0.5 p-1 rounded-full bg-slate-900 border border-slate-800">
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => onLanguageChange(l.code)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-all ${
                  currentLang === l.code
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-400 hover:text-white'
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
            className="text-[13.5px] font-semibold text-slate-300 hover:text-white transition-colors px-2 py-2"
          >
            {t.signIn}
          </a>

          <a
            href={trialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-[13.5px] font-semibold shadow-lg shadow-blue-600/25 transition-all hover:scale-[1.01]"
          >
            <span>{t.cta}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2.5">
          <div className="flex items-center gap-0.5 p-0.5 rounded-full bg-slate-900 border border-slate-800">
            {LANGS.map((l) => (
              <button
                key={l.code}
                type="button"
                onClick={() => onLanguageChange(l.code)}
                className={`px-2 py-1 rounded-full text-[10px] font-bold transition-all ${
                  currentLang === l.code ? 'bg-blue-600 text-white' : 'text-slate-400'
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
            className="p-2 rounded-xl text-slate-300 hover:bg-slate-800/80 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0c1324] border-t border-slate-800 px-5 py-5 space-y-4 shadow-2xl">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  setMobileOpen(false);
                  if (onResetHome) onResetHome();
                }}
                className="text-sm font-medium text-slate-200 hover:text-blue-400 py-1"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-3 border-t border-slate-800 flex flex-col gap-2.5">
            <a
              href={signinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center py-2.5 rounded-full border border-slate-700 text-sm font-semibold text-slate-200"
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
