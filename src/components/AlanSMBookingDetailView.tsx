import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Globe,
  LayoutDashboard,
  LogIn,
  Sparkles,
  Users
} from 'lucide-react';
import { Language, Theme } from '../types';
import { translations } from '../translations';
import { getBookeiScreenshots } from '../utils/bookeiScreenshots';

export const ALANSM_BOOKING_TRIAL_URL = 'https://alansmsolutions.com/bookei/?register=1';
export const ALANSM_BOOKING_SIGNIN_URL = 'https://alansmsolutions.com/bookei/';
export const ALANSM_BOOKING_PL_TRIAL_URL = 'https://alansmsolutions.com/rezerwacje/?register=1';
export const ALANSM_BOOKING_PL_SIGNIN_URL = 'https://alansmsolutions.com/rezerwacje/';
export const ALANSM_BOOKING_EN_TRIAL_URL = 'https://alansmsolutions.com/bookei/?lang=en&register=1';
export const ALANSM_BOOKING_EN_SIGNIN_URL = 'https://alansmsolutions.com/bookei/?lang=en';

export function getAlanSMBookingUrls(lang: Language) {
  if (lang === 'pl') {
    return {
      trialUrl: ALANSM_BOOKING_PL_TRIAL_URL,
      signinUrl: ALANSM_BOOKING_PL_SIGNIN_URL
    };
  }
  if (lang === 'en') {
    return {
      trialUrl: ALANSM_BOOKING_EN_TRIAL_URL,
      signinUrl: ALANSM_BOOKING_EN_SIGNIN_URL
    };
  }
  return {
    trialUrl: ALANSM_BOOKING_TRIAL_URL,
    signinUrl: ALANSM_BOOKING_SIGNIN_URL
  };
}

interface AlanSMBookingDetailViewProps {
  currentLang: Language;
  theme: Theme;
  onBack: () => void;
}

export const AlanSMBookingDetailView: React.FC<AlanSMBookingDetailViewProps> = ({
  currentLang,
  theme,
  onBack
}) => {
  const isDark = theme === 'dark';
  const t = translations[currentLang]?.alansmBooking || translations.pl.alansmBooking;
  const d = t.detail;
  const { trialUrl, signinUrl } = getAlanSMBookingUrls(currentLang);
  const screenshots = getBookeiScreenshots(currentLang);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const featureIcons = [Calendar, Users, Clock, LayoutDashboard, Globe, Sparkles];

  return (
    <article className="py-6 md:py-10 max-w-5xl mx-auto px-4 sm:px-6">
      {/* Back Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition-colors ${
            isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <ArrowLeft className="w-4 h-4 text-blue-500" />
          {d.backLabel}
        </button>

        <span
          className={`text-[10px] font-bold uppercase tracking-[0.18em] px-3 py-1 rounded-full border ${
            isDark
              ? 'bg-blue-500/10 text-blue-400 border-blue-500/25'
              : 'bg-blue-50 text-blue-700 border-blue-200'
          }`}
        >
          {d.heroBadge}
        </span>
      </div>

      {/* Hero Header & Primary Trial CTA */}
      <header
        className={`rounded-2xl border p-6 sm:p-8 mb-10 ${
          isDark
            ? 'bg-gradient-to-br from-slate-950 via-slate-900/90 to-blue-950/30 border-blue-900/40'
            : 'bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/40 border-blue-200 shadow-sm'
        }`}
      >
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-500 mb-2">
            {d.heroSubtitle}
          </p>
          <h1
            className={`text-3xl sm:text-4xl font-extrabold tracking-tight mb-4 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            {d.heroTitle}
          </h1>
          <p
            className={`text-sm sm:text-base leading-relaxed mb-6 ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            {d.heroDesc}
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3.5">
            <a
              href={trialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/25 hover:scale-[1.01]"
            >
              <span>{t.ctaPrimary}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>

            <a
              href={signinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-xs font-semibold border transition-colors ${
                isDark
                  ? 'border-slate-700/80 bg-slate-900/70 text-slate-300 hover:text-white hover:border-slate-600'
                  : 'border-slate-200 bg-white text-slate-700 hover:text-slate-950 hover:border-slate-300'
              }`}
            >
              <LogIn className="w-3.5 h-3.5 text-blue-500 shrink-0" />
              <span>{t.ctaSecondaryPrefix}</span>
              <span className="font-bold text-blue-500 underline underline-offset-2">
                {t.ctaSecondaryAction}
              </span>
            </a>
          </div>
        </div>
      </header>

      {/* Real Dashboard Visual Showcase */}
      <section className="mb-12">
        <div className="max-w-2xl mb-6">
          <h2
            className={`text-lg sm:text-xl font-bold mb-1.5 flex items-center gap-2 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            <LayoutDashboard className="w-5 h-5 text-blue-500 shrink-0" />
            {d.galleryTitle}
          </h2>
          <p className={`text-xs sm:text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            {d.galleryDesc}
          </p>
        </div>

        <div className="space-y-6">
          {/* Primary Overview Dashboard */}
          <figure
            className={`rounded-2xl overflow-hidden border ${
              isDark
                ? 'bg-slate-950 border-slate-800 shadow-2xl shadow-blue-950/30'
                : 'bg-white border-slate-200 shadow-md'
            }`}
          >
            <div
              className={`flex items-center justify-between px-4 py-2.5 border-b text-[11px] ${
                isDark
                  ? 'bg-slate-900/90 border-slate-800 text-slate-400'
                  : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                <span className="ml-2 font-mono text-[10px] font-semibold">
                  AlanSM Booking — {t.views.dashboard}
                </span>
              </div>
            </div>
            <div className="bg-white">
              <img
                src={screenshots.dashboard}
                alt={t.previewAltDashboard}
                loading="eager"
                className="w-full h-auto block object-contain"
              />
            </div>
            <figcaption
              className={`px-4 py-3 text-xs border-t ${
                isDark
                  ? 'bg-slate-950/90 border-slate-800 text-slate-300'
                  : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}
            >
              {d.dashboardCaption}
            </figcaption>
          </figure>

          {/* Secondary Weekly Schedule View */}
          <figure
            className={`rounded-2xl overflow-hidden border ${
              isDark
                ? 'bg-slate-950 border-slate-800 shadow-2xl shadow-blue-950/30'
                : 'bg-white border-slate-200 shadow-md'
            }`}
          >
            <div
              className={`flex items-center justify-between px-4 py-2.5 border-b text-[11px] ${
                isDark
                  ? 'bg-slate-900/90 border-slate-800 text-slate-400'
                  : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                <span className="ml-2 font-mono text-[10px] font-semibold">
                  AlanSM Booking — {t.views.schedule}
                </span>
              </div>
            </div>
            <div className="bg-white">
              <img
                src={screenshots.schedule}
                alt={t.previewAltSchedule}
                loading="lazy"
                className="w-full h-auto block object-contain"
              />
            </div>
            <figcaption
              className={`px-4 py-3 text-xs border-t ${
                isDark
                  ? 'bg-slate-950/90 border-slate-800 text-slate-300'
                  : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}
            >
              {d.scheduleCaption}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="mb-12">
        <h2
          className={`text-lg font-bold mb-6 flex items-center gap-2 ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}
        >
          <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
          {d.featuresTitle}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {d.detailedFeatures.map((feat, idx) => {
            const Icon = featureIcons[idx] || CheckCircle2;
            return (
              <div
                key={idx}
                className={`p-5 rounded-2xl border transition-all ${
                  isDark
                    ? 'bg-slate-950/50 border-slate-800/80 hover:border-slate-700'
                    : 'bg-white border-slate-200 shadow-2xs hover:border-slate-300'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3.5 ${
                    isDark ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <h3
                  className={`text-sm font-bold mb-1.5 ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {feat.title}
                </h3>
                <p
                  className={`text-xs leading-relaxed ${
                    isDark ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3 Self-Service Onboarding Steps */}
      <section
        className={`p-6 sm:p-8 rounded-2xl border mb-12 ${
          isDark
            ? 'bg-slate-950/30 border-slate-800/80'
            : 'bg-slate-50/70 border-slate-200'
        }`}
      >
        <h2
          className={`text-lg font-bold mb-6 flex items-center gap-2 ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}
        >
          <Sparkles className="w-5 h-5 text-blue-500 shrink-0" />
          {d.stepsTitle}
        </h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {d.steps.map((step, i) => (
            <div key={i}>
              <span className="text-3xl font-black text-blue-500/30 block mb-1 font-mono">
                {step.step}
              </span>
              <h3
                className={`text-sm font-bold mb-1.5 ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                {step.title}
              </h3>
              <p
                className={`text-xs leading-relaxed ${
                  isDark ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Direct Registration CTA Banner */}
      <section
        className={`p-6 sm:p-8 rounded-2xl border text-center ${
          isDark
            ? 'bg-gradient-to-b from-slate-950 to-slate-900 border-blue-900/40'
            : 'bg-gradient-to-b from-blue-50/40 to-white border-blue-200 shadow-sm'
        }`}
      >
        <h2
          className={`text-lg sm:text-xl font-bold mb-2 ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}
        >
          {d.ctaTitle}
        </h2>
        <p
          className={`text-xs sm:text-sm mb-6 max-w-lg mx-auto ${
            isDark ? 'text-slate-400' : 'text-slate-600'
          }`}
        >
          {d.ctaDesc}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <a
            href={trialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/25"
          >
            <span>{t.ctaPrimary}</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </a>

          <a
            href={signinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-xs font-semibold transition-colors ${
              isDark ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            {t.ctaSecondaryPrefix}{' '}
            <span className="font-bold text-blue-500 underline underline-offset-2">
              {t.ctaSecondaryAction}
            </span>
          </a>
        </div>
      </section>
    </article>
  );
};
