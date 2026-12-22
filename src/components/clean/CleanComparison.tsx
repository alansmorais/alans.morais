import React from 'react';
import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import { BookeiLanguage, cleanLandingData } from '../../data/cleanLandingData';
import { getAlanSMBookingUrls } from '../AlanSMBookingDetailView';

interface CleanComparisonProps {
  currentLang: BookeiLanguage;
}

export const CleanComparison: React.FC<CleanComparisonProps> = ({ currentLang }) => {
  const t = cleanLandingData[currentLang]?.comparison || cleanLandingData.pl.comparison;
  const { trialUrl } = getAlanSMBookingUrls(currentLang === 'no' ? 'en' : currentLang);

  return (
    <section className="py-16 md:py-24 bg-[#0c1324] border-b border-slate-800/70 text-white">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        {/* Centered Headline */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold tracking-tight leading-[1.12] text-white">
            {t.titlePrefix}{' '}
            <span className="text-sky-400">{t.titleHighlight}</span>{' '}
            {t.titleSuffix}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* 2-Column Dark-Surface Before vs After Cards */}
        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          {/* Without AlanSM Booking */}
          <div className="bg-[#111a2e] border border-slate-800 rounded-3xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-6">
                <h3 className="font-bold text-base sm:text-lg text-slate-200">
                  {t.withoutTitle}
                </h3>
                <span className="px-3 py-1 rounded-full bg-rose-500/15 text-rose-300 text-xs font-semibold border border-rose-500/25">
                  {t.withoutBadge}
                </span>
              </div>

              <div className="space-y-3">
                {t.withoutMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-3 ${idx === t.withoutMessages.length - 1 ? 'opacity-45' : ''}`}
                  >
                    <div className="w-7 h-7 rounded-full bg-slate-800 text-emerald-400 flex items-center justify-center shrink-0">
                      <MessageCircle className="w-3.5 h-3.5" />
                    </div>
                    <div className="px-3.5 py-2 rounded-2xl bg-slate-900/90 border border-slate-800 text-slate-300 text-xs sm:text-[13px] font-medium">
                      {msg}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-7 pt-4 border-t border-slate-800 text-xs text-slate-400">
              {t.withoutFoot}
            </p>
          </div>

          {/* With AlanSM Booking */}
          <div className="bg-[#121f3b] border-2 border-blue-500/60 rounded-3xl p-6 sm:p-7 flex flex-col justify-between shadow-[0_0_45px_rgba(37,99,235,0.2)]">
            <div>
              <div className="flex items-center justify-between gap-2 mb-6">
                <h3 className="font-bold text-base sm:text-lg text-white">
                  {t.withTitle}
                </h3>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-semibold border border-emerald-400/30">
                  <Check className="w-3.5 h-3.5" />
                  {t.withBadge}
                </span>
              </div>

              <div className="space-y-3">
                {t.withBookings.map((b, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#0b1326] border border-blue-500/20"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-xs font-bold text-sky-400 shrink-0">{b.time}</span>
                      <div className="min-w-0">
                        <span className="text-xs sm:text-[13px] font-bold text-white mr-1.5">
                          {b.client}
                        </span>
                        <span className="text-xs text-slate-400">{b.service}</span>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-[11px] font-bold shrink-0">
                      {b.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-7 pt-4 border-t border-blue-500/20 text-xs text-slate-300">
              {t.withFoot}
            </p>
          </div>
        </div>

        {/* Centered Pill CTA */}
        <div className="mt-10 text-center">
          <a
            href={trialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 h-[54px] rounded-full bg-blue-600 hover:bg-blue-500 text-white text-[15px] font-bold shadow-lg shadow-blue-600/30 transition-all hover:scale-[1.01]"
          >
            <span>{t.cta}</span>
            <ArrowUpRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};
