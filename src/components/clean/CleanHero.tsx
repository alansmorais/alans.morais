import React from 'react';
import { ArrowUpRight, Check, Bell, CalendarCheck2, Sparkles } from 'lucide-react';
import { Language } from '../../types';
import { cleanLandingData } from '../../data/cleanLandingData';
import { getAlanSMBookingUrls } from '../AlanSMBookingDetailView';

interface CleanHeroProps {
  currentLang: Language;
}

export const CleanHero: React.FC<CleanHeroProps> = ({ currentLang }) => {
  const t = cleanLandingData[currentLang]?.hero || cleanLandingData.pl.hero;
  const { trialUrl } = getAlanSMBookingUrls(currentLang);

  return (
    <section className="bg-white pt-10 pb-16 md:pt-14 md:pb-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            {/* Soft-bordered Proof / Founder Offer Pill */}
            <div className="inline-flex items-center gap-3 pl-2 pr-4 py-1.5 rounded-full bg-[#F5F8FF] border border-blue-200/80">
              <div className="flex -space-x-2">
                <span className="w-7 h-7 rounded-full bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                  JF
                </span>
                <span className="w-7 h-7 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                  DT
                </span>
                <span className="w-7 h-7 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                  SM
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-slate-700 leading-tight">
                <strong className="font-bold text-[#0B132B]">{t.proofPillStrong}</strong>{' '}
                <span className="text-slate-500 hidden sm:inline">· {t.proofPillText}</span>
              </p>
            </div>

            {/* Eyebrow Subtitle */}
            <p className="text-sm sm:text-[15px] font-semibold text-blue-700 tracking-tight">
              {t.eyebrow}
            </p>

            {/* Tight Two-Tone Display H1 */}
            <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold tracking-[-0.03em] leading-[1.07] text-[#0B132B]">
              {t.titleMain}{' '}
              <span className="text-blue-600">{t.titleAccent}</span>
            </h1>

            {/* Concise Body Copy */}
            <p className="text-base sm:text-[17px] leading-relaxed text-slate-600 max-w-xl">
              {t.subtitle}
            </p>

            {/* Primary Pill CTA + Microcopy */}
            <div className="pt-2 space-y-3.5">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={trialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 h-[56px] rounded-full bg-blue-600 hover:bg-blue-700 text-white text-[15px] font-bold shadow-lg shadow-blue-600/25 transition-all hover:scale-[1.01]"
                >
                  <span>{t.ctaPrimary}</span>
                  <ArrowUpRight className="w-5 h-5" />
                </a>

                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center px-6 h-[56px] rounded-full border border-slate-200 hover:border-slate-300 bg-white text-slate-700 hover:text-[#0B132B] text-[14px] font-semibold transition-colors"
                >
                  {t.ctaSecondary}
                </a>
              </div>

              <p className="text-xs sm:text-[13px] text-slate-500">
                {t.microcopy}
              </p>
            </div>
          </div>

          {/* Right Rich Navy Gradient Visual Frame (Pratti-inspired overlapping dual-device composition) */}
          <div className="lg:col-span-6">
            <div
              className="relative rounded-[28px] p-6 sm:p-8 overflow-hidden shadow-2xl shadow-slate-900/15"
              style={{
                background:
                  'radial-gradient(95% 75% at 85% 0%, #2563EB 0%, #172554 48%, #0B132B 100%)',
              }}
            >
              {/* Subtle top labels */}
              <div className="grid grid-cols-12 gap-4 items-end relative">
                {/* Left Phone: Client Public Booking Page */}
                <div className="col-span-6 sm:col-span-5 pt-6">
                  <span className="block text-[11px] font-semibold text-blue-200/90 mb-2 pl-1">
                    {t.mockupClientLabel}
                  </span>
                  <div className="bg-white rounded-[22px] p-3.5 shadow-xl border border-white/80 text-left">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded-md bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center">
                          A
                        </span>
                        <span className="text-[11px] font-bold text-[#0B132B]">Studio Modelo</span>
                      </div>
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    </div>

                    <p className="text-[12px] font-extrabold text-[#0B132B] mb-2">
                      {t.mockupServiceTitle}
                    </p>

                    <div className="space-y-2">
                      <div className="p-2.5 rounded-xl bg-blue-50/80 border border-blue-200/80">
                        <div className="text-[11px] font-bold text-[#0B132B] leading-snug">
                          {t.mockupServiceRow1}
                        </div>
                        <div className="text-[10px] text-blue-700 font-semibold mt-0.5">
                          {t.mockupPrice1}
                        </div>
                      </div>

                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
                        <div className="text-[11px] font-semibold text-slate-800 leading-snug">
                          {t.mockupServiceRow2}
                        </div>
                        <div className="text-[10px] text-slate-500 mt-0.5">
                          {t.mockupPrice2}
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 flex gap-1.5">
                      <span className="px-2 py-1 rounded-lg bg-[#0B132B] text-white text-[10px] font-bold">
                        09:00
                      </span>
                      <span className="px-2 py-1 rounded-lg bg-blue-600 text-white text-[10px] font-bold">
                        10:30
                      </span>
                      <span className="px-2 py-1 rounded-lg bg-slate-100 text-slate-600 text-[10px] font-semibold">
                        14:00
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Frame: Live Owner Weekly Calendar Screenshot */}
                <div className="col-span-6 sm:col-span-7">
                  <span className="block text-[11px] font-semibold text-blue-200/90 mb-2 pl-1">
                    {t.mockupOwnerLabel}
                  </span>
                  <div className="bg-white rounded-[22px] overflow-hidden shadow-2xl border-2 border-white/90">
                    <div className="px-3.5 py-2.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <CalendarCheck2 className="w-3.5 h-3.5 text-blue-600" />
                        <span className="text-[11px] font-bold text-[#0B132B]">AlanSM Booking</span>
                      </div>
                      <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                        Live
                      </span>
                    </div>
                    <img
                      src="/images/alansm-booking-weekly-schedule.png?v=2"
                      alt="AlanSM Booking weekly calendar interface"
                      loading="eager"
                      className="w-full h-56 sm:h-64 object-cover object-left-top"
                    />
                  </div>
                </div>
              </div>

              {/* Floating Emerald Payment / 0% Badge */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:top-16 sm:right-6 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-900/25">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
                <span>{t.mockupPaymentBadge}</span>
              </div>

              {/* Floating Notification Card */}
              <div className="mt-3 sm:mt-0 sm:absolute sm:bottom-6 sm:left-6 bg-white/98 backdrop-blur-md rounded-2xl p-3 shadow-xl border border-slate-100 max-w-[260px] flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                  <Bell className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-extrabold text-[#0B132B] leading-tight">
                    {t.mockupPushTitle}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5 truncate">
                    {t.mockupPushBody}
                  </div>
                </div>
              </div>

              {/* Floating Confirmed Pill */}
              <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-emerald-700 text-[11px] font-bold shadow-lg absolute bottom-6 right-6 border border-emerald-100">
                <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                <span>{t.mockupConfirmBadge}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
