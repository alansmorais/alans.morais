import React from 'react';
import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import { Language } from '../../types';
import { cleanLandingData } from '../../data/cleanLandingData';
import { getAlanSMBookingUrls } from '../AlanSMBookingDetailView';

interface CleanComparisonProps {
  currentLang: Language;
}

export const CleanComparison: React.FC<CleanComparisonProps> = ({ currentLang }) => {
  const t = cleanLandingData[currentLang]?.comparison || cleanLandingData.pl.comparison;
  const { trialUrl } = getAlanSMBookingUrls(currentLang);

  return (
    <section
      className="py-16 md:py-24 text-white"
      style={{
        background: 'radial-gradient(80% 60% at 100% 0%, #1E3A8A 0%, #0B132B 70%)',
      }}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        {/* Centered Headline */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold tracking-tight leading-[1.12]">
            {t.titlePrefix}{' '}
            <span className="text-sky-300">{t.titleHighlight}</span>{' '}
            {t.titleSuffix}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* 2-Column Before vs After Cards */}
        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          {/* Without AlanSM Booking */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 text-[#0B132B] flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between gap-2 mb-6">
                <h3 className="font-bold text-base sm:text-lg text-[#0B132B]">
                  {t.withoutTitle}
                </h3>
                <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-600 text-xs font-semibold border border-rose-100">
                  {t.withoutBadge}
                </span>
              </div>

              <div className="space-y-3">
                {t.withoutMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-3 ${idx === t.withoutMessages.length - 1 ? 'opacity-45' : ''}`}
                  >
                    <div className="w-7 h-7 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                      <MessageCircle className="w-3.5 h-3.5" />
                    </div>
                    <div className="px-3.5 py-2 rounded-2xl bg-slate-100 text-slate-700 text-xs sm:text-[13px] font-medium">
                      {msg}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-7 pt-4 border-t border-slate-100 text-xs text-slate-500">
              {t.withoutFoot}
            </p>
          </div>

          {/* With AlanSM Booking */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 text-[#0B132B] flex flex-col justify-between shadow-[0_0_50px_rgba(59,130,246,0.35)] ring-2 ring-blue-400/50">
            <div>
              <div className="flex items-center justify-between gap-2 mb-6">
                <h3 className="font-bold text-base sm:text-lg text-blue-700">
                  {t.withTitle}
                </h3>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-100">
                  <Check className="w-3.5 h-3.5" />
                  {t.withBadge}
                </span>
              </div>

              <div className="space-y-3">
                {t.withBookings.map((b, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#F6F9FF] border border-blue-100/80"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-xs font-bold text-slate-500 shrink-0">{b.time}</span>
                      <div className="min-w-0">
                        <span className="text-xs sm:text-[13px] font-bold text-[#0B132B] mr-1.5">
                          {b.client}
                        </span>
                        <span className="text-xs text-slate-500">{b.service}</span>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold shrink-0">
                      {b.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-7 pt-4 border-t border-slate-100 text-xs text-slate-600">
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
            className="inline-flex items-center justify-center gap-2 px-8 h-[54px] rounded-full bg-blue-500 hover:bg-blue-400 text-white text-[15px] font-bold shadow-lg shadow-blue-950/40 transition-all hover:scale-[1.01]"
          >
            <span>{t.cta}</span>
            <ArrowUpRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};
