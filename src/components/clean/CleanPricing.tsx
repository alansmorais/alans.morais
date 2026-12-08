import React, { useState } from 'react';
import { ArrowUpRight, Check, ShieldCheck } from 'lucide-react';
import { Language } from '../../types';
import { cleanLandingData } from '../../data/cleanLandingData';
import { getAlanSMBookingUrls } from '../AlanSMBookingDetailView';

interface CleanPricingProps {
  currentLang: Language;
  onOpenContact: (pkg?: string, price?: string) => void;
}

export const CleanPricing: React.FC<CleanPricingProps> = ({ currentLang, onOpenContact }) => {
  const t = cleanLandingData[currentLang]?.pricing || cleanLandingData.pl.pricing;
  const [selectedPlan, setSelectedPlan] = useState<'founder' | 'custom'>('founder');
  const { trialUrl } = getAlanSMBookingUrls(currentLang);

  const active = t.plans[selectedPlan];

  return (
    <section id="pricing" className="bg-white py-16 md:py-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-6">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold tracking-tight leading-[1.1] text-[#0B132B]">
            {t.titleMain}{' '}
            <span className="text-blue-600">{t.titleAccent}</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Pratti-Inspired 2-Column Interactive Plan Configurator */}
        <div className="grid lg:grid-cols-12 gap-7 items-start">
          {/* Left: Selectable Plan Cards */}
          <div className="lg:col-span-5 space-y-4">
            {(['founder', 'custom'] as const).map((planKey) => {
              const plan = t.plans[planKey];
              const isSelected = selectedPlan === planKey;
              return (
                <button
                  key={planKey}
                  type="button"
                  onClick={() => setSelectedPlan(planKey)}
                  className={`relative w-full text-left rounded-2xl p-5 border-2 transition-all ${
                    isSelected
                      ? 'border-[#0B132B] bg-[#F8FAFF] shadow-md shadow-slate-900/5'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  {planKey === 'founder' && (
                    <span className="absolute -top-3 left-5 px-3 py-0.5 rounded-full bg-[#0B132B] text-white text-[11px] font-bold">
                      {t.recommendedBadge}
                    </span>
                  )}

                  <div className="flex items-start justify-between gap-4 pt-1">
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          isSelected ? 'border-blue-600 bg-blue-600' : 'border-slate-300 bg-white'
                        }`}
                      >
                        {isSelected && <span className="w-2 h-2 rounded-full bg-white" />}
                      </span>
                      <div>
                        <div className="font-extrabold text-base text-[#0B132B]">
                          {plan.name}
                        </div>
                        <p className="text-xs text-slate-500 mt-1 leading-snug">
                          {plan.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="font-extrabold text-lg text-[#0B132B] leading-none">
                        {plan.shortPrice}
                      </div>
                      {planKey === 'founder' && (
                        <div className="text-[11px] text-slate-500 mt-0.5">{plan.period}</div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Highlighted Detail Card */}
          <div className="lg:col-span-7 bg-white rounded-[28px] border-2 border-blue-500/80 p-7 sm:p-9 shadow-xl shadow-blue-900/5">
            <div className="pb-6 border-b border-slate-100">
              <div className="flex items-baseline gap-1.5">
                <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0B132B]">
                  {active.price}
                </span>
                <span className="text-base font-semibold text-slate-500">{active.period}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 mt-2">{active.subNote}</p>
              <p className="text-xs font-bold text-blue-600 mt-1.5">{active.promoNote}</p>

              <div className="mt-6">
                {selectedPlan === 'founder' ? (
                  <a
                    href={trialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 h-[54px] rounded-full text-white text-[15px] font-bold shadow-lg shadow-blue-600/25 transition-all hover:scale-[1.01]"
                    style={{
                      background: 'linear-gradient(90deg, #2563EB 0%, #4F46E5 100%)',
                    }}
                  >
                    <span>{active.cta}</span>
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenContact('Custom Booking / Web System', 'Custom')}
                    className="w-full inline-flex items-center justify-center gap-2 h-[54px] rounded-full bg-[#0B132B] hover:bg-slate-800 text-white text-[15px] font-bold shadow-lg shadow-slate-900/15 transition-all hover:scale-[1.01]"
                  >
                    <span>{active.cta}</span>
                    <ArrowUpRight className="w-5 h-5" />
                  </button>
                )}

                <p className="text-center text-xs text-slate-500 mt-2.5">{active.microcopy}</p>
              </div>
            </div>

            {/* Feature Checkmarks */}
            <ul className="py-6 space-y-3">
              {active.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="w-5 h-5 rounded-full bg-[#0B132B] text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                  <span className={idx === 0 ? 'font-bold text-[#0B132B]' : ''}>{feat}</span>
                </li>
              ))}
            </ul>

            {/* ROI Box & Guarantee */}
            <div className="rounded-2xl bg-[#F6F9FF] border border-blue-100 p-4 text-xs text-slate-700 leading-relaxed">
              {active.roiNote}
            </div>

            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{active.guarantee}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
