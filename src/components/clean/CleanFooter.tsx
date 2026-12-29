import React from 'react';
import { ArrowUpRight, Facebook, Instagram, Linkedin, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { BookeiLanguage, cleanLandingData } from '../../data/cleanLandingData';
import { getAlanSMBookingUrls } from '../AlanSMBookingDetailView';

interface CleanFooterProps {
  currentLang: BookeiLanguage;
  onLanguageChange: (lang: BookeiLanguage) => void;
  onOpenLegal: (type: 'terms' | 'privacy') => void;
  onOpenContact: (pkg?: string, price?: string) => void;
  onOpenProductDetails: () => void;
}

export const CleanFooter: React.FC<CleanFooterProps> = ({
  currentLang,
  onLanguageChange,
  onOpenLegal,
  onOpenContact,
  onOpenProductDetails,
}) => {
  const t = cleanLandingData[currentLang]?.footer || cleanLandingData.pl.footer;
  const nav = cleanLandingData[currentLang]?.nav || cleanLandingData.pl.nav;
  const { trialUrl, signinUrl } = getAlanSMBookingUrls(currentLang === 'no' ? 'en' : currentLang);

  return (
    <footer className="bg-[#060911] text-slate-300 pt-16 pb-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Top Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          {/* Brand + Socials */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <img
                src="/images/logo-transparent.png"
                alt="AlanSM Solutions"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 p-1 object-contain"
              />
              <div className="flex items-baseline gap-1">
                <span className="font-extrabold text-lg text-white">AlanSM</span>
                <span className="font-medium text-lg text-blue-400">Solutions</span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xs">
              {t.tagline}
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://www.instagram.com/alanmoraissss/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 hover:border-blue-500/50 text-white flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/alandasm"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 hover:border-blue-500/50 text-white flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/alankmorais"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 hover:border-blue-500/50 text-white flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="mailto:kontakt@alansmsolutions.com"
                aria-label="Email"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 hover:border-blue-500/50 text-white flex items-center justify-center transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/5512982084602"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp: +55 12 98208-4602"
                className="w-9 h-9 rounded-full bg-slate-900 border border-slate-800 hover:border-emerald-500/60 text-emerald-400 flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">{t.navTitle}</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li><a href="#features" className="hover:text-white transition-colors">{nav.features}</a></li>
              <li><a href="#segments" className="hover:text-white transition-colors">{nav.segments}</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">{nav.howItWorks}</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">{nav.pricing}</a></li>
              <li><a href="#portfolio" className="hover:text-white transition-colors">{nav.portfolio}</a></li>
            </ul>
          </div>

          {/* AlanSM Booking */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">{t.productTitle}</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li>
                <a href={trialUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  {t.tryFree}
                </a>
              </li>
              <li>
                <a href={signinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  {t.signIn}
                </a>
              </li>
              <li>
                <button type="button" onClick={onOpenProductDetails} className="hover:text-white transition-colors">
                  {t.productDetails}
                </button>
              </li>
            </ul>
          </div>

          {/* Languages & Local City Hubs (SEO Internal Links) */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">{t.languagesTitle}</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li><button type="button" onClick={() => onLanguageChange('br')} className="hover:text-white transition-colors">Português (/br)</button></li>
              <li><button type="button" onClick={() => onLanguageChange('pl')} className="hover:text-white transition-colors">Polski (/pl)</button></li>
              <li><button type="button" onClick={() => onLanguageChange('no')} className="hover:text-white transition-colors">Norsk (/no)</button></li>
              <li><button type="button" onClick={() => onLanguageChange('es')} className="hover:text-white transition-colors">Español (/es)</button></li>
              <li><button type="button" onClick={() => onLanguageChange('en')} className="hover:text-white transition-colors">English (/en)</button></li>
            </ul>
            <div className="pt-2 border-t border-slate-800/80 space-y-1.5 text-xs text-slate-400">
              <a href="/sao-sebastiao/" className="block hover:text-sky-300 transition-colors">São Sebastião - SP</a>
              <a href="/krakow/" className="block hover:text-sky-300 transition-colors">Kraków &amp; Mogilany</a>
              <a href="/oslo/" className="block hover:text-sky-300 transition-colors">Oslo, Norway</a>
            </div>
          </div>

          {/* Contact */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">{t.contactTitle}</h4>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{t.location}</p>
            <a
              href="mailto:kontakt@alansmsolutions.com"
              className="block text-xs sm:text-sm text-blue-400 hover:text-sky-300 transition-colors break-all"
            >
              kontakt@alansmsolutions.com
            </a>
            <a
              href="https://wa.me/5512982084602"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>+55 12 98208-4602</span>
            </a>
          </div>
        </div>

        {/* Sleek Dark-Blue CTA Banner */}
        <div className="my-8 rounded-2xl bg-[#111a2e] border border-blue-500/25 px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-bold text-sm sm:text-base text-white">{t.bannerTitle}</p>
            <p className="text-xs text-slate-400 mt-0.5">{t.bannerSub}</p>
          </div>
          <button
            type="button"
            onClick={() => onOpenContact('Custom Booking / Web Project', '')}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-bold shrink-0 transition-colors shadow-lg shadow-blue-600/20"
          >
            <span>{t.bannerCta}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom Legal & Security Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{t.securityNote}</span>
          </div>

          <div className="flex items-center gap-5">
            <span>© 2026 AlanSM Solutions. {t.rights}</span>
            <button type="button" onClick={() => onOpenLegal('terms')} className="hover:text-white transition-colors">
              {t.terms}
            </button>
            <button type="button" onClick={() => onOpenLegal('privacy')} className="hover:text-white transition-colors">
              {t.privacy}
            </button>
            <a href="/admin/" className="hover:text-sky-300 transition-colors">
              Admin
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
