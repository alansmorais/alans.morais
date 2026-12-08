import React from 'react';
import { ArrowUpRight, Check, Globe, Sparkles } from 'lucide-react';
import { Language } from '../../types';
import { cleanLandingData } from '../../data/cleanLandingData';
import { getAlanSMBookingUrls } from '../AlanSMBookingDetailView';

interface CleanHowItWorksProps {
  currentLang: Language;
}

export const CleanHowItWorks: React.FC<CleanHowItWorksProps> = ({ currentLang }) => {
  const t = cleanLandingData[currentLang]?.howItWorks || cleanLandingData.pl.howItWorks;
  const { trialUrl } = getAlanSMBookingUrls(currentLang);

  return (
    <section id="how-it-works" className="bg-white py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Eyebrow + Section Title */}
        <div className="max-w-2xl mb-14 md:mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-blue-600 mb-3">
            <span className="w-2 h-2 rounded-full bg-blue-600" />
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold tracking-tight leading-[1.1] text-[#0B132B]">
            {t.titleMain}{' '}
            <span className="text-blue-600">{t.titleAccent}</span>
          </h2>
        </div>

        {/* 3 Alternating Zigzag Rows */}
        <div className="space-y-16 md:space-y-24">
          {t.steps.map((step, index) => {
            const reversed = index % 2 === 1;

            return (
              <div
                key={step.number}
                className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center"
              >
                {/* Text Column */}
                <div className={`lg:col-span-5 space-y-5 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="w-11 h-11 rounded-full bg-[#0B132B] text-white font-bold text-sm flex items-center justify-center shadow-sm">
                    {step.number}
                  </div>
                  <h3 className="text-2xl sm:text-[28px] font-extrabold tracking-tight leading-snug text-[#0B132B]">
                    {step.title}
                  </h3>
                  <p className="text-[15px] sm:text-base text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {step.pills.map((pill, i) => (
                      <span
                        key={i}
                        className="px-3.5 py-1.5 rounded-full bg-[#EFF4FF] text-blue-800 text-xs font-semibold"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Soft-Slate Framed Visual Column */}
                <div className={`lg:col-span-7 ${reversed ? 'lg:order-1' : ''}`}>
                  <div
                    className="relative rounded-[28px] p-6 sm:p-8 border border-slate-200/70 overflow-hidden"
                    style={{
                      background:
                        'radial-gradient(120% 90% at 20% 0%, #EFF4FF 0%, #F5F7FB 72%)',
                    }}
                  >
                    {index === 0 && (
                      /* Step 01: Branded Public Booking Link Card */
                      <div className="max-w-sm mx-auto relative py-2">
                        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white shadow-md border border-slate-200/80 text-[11px] font-mono text-slate-700 mb-4 max-w-full truncate">
                          <Globe className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                          <span className="truncate">{t.urlPill}</span>
                        </div>

                        <div className="bg-white rounded-[24px] border-4 border-[#0B132B] p-5 shadow-xl space-y-4">
                          <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-extrabold flex items-center justify-center text-lg">
                              S
                            </div>
                            <div>
                              <div className="font-extrabold text-sm text-[#0B132B]">Studio & Clinic</div>
                              <div className="text-[11px] text-slate-500">Online Booking · 24/7</div>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <div className="h-10 rounded-xl bg-slate-50 border border-slate-200/80 px-3 flex items-center justify-between text-xs">
                              <span className="font-semibold text-slate-700">Signature Service</span>
                              <span className="font-bold text-blue-600">45 min</span>
                            </div>
                            <div className="h-10 rounded-xl bg-blue-50/70 border border-blue-200 px-3 flex items-center justify-between text-xs">
                              <span className="font-semibold text-[#0B132B]">Consultation</span>
                              <span className="font-bold text-blue-700">60 min</span>
                            </div>
                          </div>

                          <div className="w-full py-2.5 rounded-xl bg-blue-600 text-white text-center text-xs font-bold">
                            Confirmar / Zarezerwuj →
                          </div>
                        </div>

                        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white shadow-md border border-emerald-100 text-emerald-700 text-xs font-bold mt-4">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                          <span>{t.publishedBadge}</span>
                        </div>
                      </div>
                    )}

                    {index === 1 && (
                      /* Step 02: Crisp Weekly Schedule Screenshot */
                      <div className="relative">
                        <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-white">
                          <img
                            src="/images/alansm-booking-weekly-schedule.png?v=2"
                            alt="AlanSM Booking weekly calendar"
                            loading="lazy"
                            className="w-full h-auto block"
                          />
                        </div>
                        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white shadow-md border border-emerald-100 text-emerald-700 text-xs font-bold mt-4">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                          <span>{t.confirmedBadge}</span>
                        </div>
                      </div>
                    )}

                    {index === 2 && (
                      /* Step 03: Crisp Full-Height Dashboard Screenshot */
                      <div className="relative">
                        <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-white">
                          <img
                            src="/images/alansm-booking-dashboard.png?v=2"
                            alt="AlanSM Booking management dashboard"
                            loading="lazy"
                            className="w-full h-auto block"
                          />
                        </div>
                        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0B132B] text-white shadow-md text-xs font-bold mt-4">
                          <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                          <span>{t.zeroFeeBadge}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Centered CTA */}
        <div className="mt-16 text-center">
          <a
            href={trialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 h-[54px] rounded-full bg-blue-600 hover:bg-blue-700 text-white text-[15px] font-bold shadow-lg shadow-blue-600/20 transition-all hover:scale-[1.01]"
          >
            <span>{t.cta}</span>
            <ArrowUpRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};
