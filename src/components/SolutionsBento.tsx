import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles, LogIn } from 'lucide-react';
import { Language, SolutionId, Theme } from '../types';
import { translations } from '../translations';
import { getAlanSMBookingUrls } from './AlanSMBookingDetailView';
import { getBookeiScreenshots } from '../utils/bookeiScreenshots';

interface SolutionsBentoProps {
  currentLang: Language;
  theme: Theme;
  onOpenContact: (pkg?: string, price?: string) => void;
  onSelectSolution?: (solutionId: Exclude<SolutionId, 'referral'>) => void;
}

export const SolutionsBento: React.FC<SolutionsBentoProps> = ({ currentLang, theme }) => {
  const t = translations[currentLang]?.solutions || translations.pl.solutions;
  const bookingProduct = translations[currentLang]?.alansmBooking || translations.pl.alansmBooking;
  const { trialUrl: bookingTrialUrl, signinUrl: bookingSigninUrl } = getAlanSMBookingUrls(currentLang);
  const bookeiSiteUrl = `https://bookei.app.br/${currentLang}/`;
  const isDark = theme === 'dark';
  const [previewView, setPreviewView] = useState<'dashboard' | 'schedule'>('dashboard');
  const screenshots = getBookeiScreenshots(currentLang);

  return (
    <section id="solutions" className="py-6 md:py-8 max-w-5xl mx-auto px-4 sm:px-6">
      <div className="max-w-xl mb-5">
        <h2 className="text-xs uppercase tracking-[0.2em] text-blue-500 font-bold mb-1.5">{t.badge}</h2>
        <h3 className={`text-xl md:text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
          {t.title}
        </h3>
      </div>

      {/* Featured Independent Self-Service Product: AlanSM Booking */}
      <div
        id="alansm-booking"
        className={`rounded-2xl border overflow-hidden transition-all ${
          isDark
            ? 'bg-gradient-to-br from-slate-950 via-slate-900/95 to-blue-950/30 border-blue-500/35 shadow-xl shadow-blue-950/30'
            : 'bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/40 border-blue-200 shadow-md'
        }`}
      >
        <div className="grid lg:grid-cols-12 gap-6 p-5 sm:p-6 items-center">
          {/* Product Info & Direct Trial CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
            <div>
              <div
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-3 border ${
                  isDark
                    ? 'bg-blue-500/15 border-blue-400/30 text-blue-300'
                    : 'bg-blue-50 border-blue-200 text-blue-700'
                }`}
              >
                <Sparkles className="w-3 h-3 shrink-0" />
                <span>{bookingProduct.badge}</span>
              </div>

              <div className="flex items-center gap-3">
                <img
                  src="/images/bookei-logo.png"
                  alt="Bookei"
                  className="w-9 h-9 rounded-xl shadow-md shadow-blue-600/25 object-contain shrink-0"
                />
                <h4 className={`text-xl sm:text-2xl font-extrabold tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Bookei <span className="text-xs font-semibold text-blue-400 ml-1">by AlanSM</span>
                </h4>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-blue-500 mt-0.5 mb-2.5">
                {bookingProduct.subtitle}
              </p>
              <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                {bookingProduct.desc}
              </p>
            </div>

            <ul className="grid sm:grid-cols-2 gap-2">
              {bookingProduct.features.map((feature, index) => (
                <li
                  key={index}
                  className={`flex items-start gap-2 text-xs leading-snug ${
                    isDark ? 'text-slate-200' : 'text-slate-700'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <div className="pt-1 space-y-2.5">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <a
                  href={bookingTrialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/25 hover:scale-[1.01]"
                >
                  <span>{bookingProduct.ctaPrimary}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>

                <a
                  href={bookeiSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-xs font-bold border transition-colors ${
                    isDark
                      ? 'border-slate-700 bg-slate-900/80 text-slate-200 hover:bg-slate-800 hover:text-white'
                      : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <span>{bookingProduct.detailsBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              </div>

              <div className="flex items-center gap-1.5 text-xs">
                <LogIn className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>
                  {bookingProduct.ctaSecondaryPrefix}
                </span>
                <a
                  href={bookingSigninUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-blue-500 hover:text-blue-400 underline underline-offset-2 transition-colors"
                >
                  {bookingProduct.ctaSecondaryAction}
                </a>
              </div>
            </div>
          </div>

          {/* Real AlanSM Booking Dashboard Preview */}
          <div className="lg:col-span-6">
            <div
              className={`rounded-xl overflow-hidden border ${
                isDark
                  ? 'bg-slate-950 border-slate-800 shadow-2xl shadow-black/40'
                  : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div
                className={`flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b text-[10px] ${
                  isDark
                    ? 'bg-slate-900/90 border-slate-800 text-slate-400'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-red-500/80" />
                  <span className="w-2 h-2 rounded-full bg-amber-500/80" />
                  <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
                  <span className="ml-1.5 font-mono font-semibold">Bookei</span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setPreviewView('dashboard')}
                    className={`px-2 py-0.5 rounded-md font-semibold transition-colors ${
                      previewView === 'dashboard'
                        ? 'bg-blue-600 text-white'
                        : isDark
                          ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/70'
                    }`}
                  >
                    {bookingProduct.views.dashboard}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewView('schedule')}
                    className={`px-2 py-0.5 rounded-md font-semibold transition-colors ${
                      previewView === 'schedule'
                        ? 'bg-blue-600 text-white'
                        : isDark
                          ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/70'
                    }`}
                  >
                    {bookingProduct.views.schedule}
                  </button>
                </div>
              </div>

              <div className="bg-white">
                <img
                  src={
                    previewView === 'dashboard'
                      ? screenshots.dashboard
                      : screenshots.schedule
                  }
                  alt={
                    previewView === 'dashboard'
                      ? bookingProduct.previewAltDashboard
                      : bookingProduct.previewAltSchedule
                  }
                  loading="eager"
                  className="w-full h-auto block object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
