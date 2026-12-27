import React from 'react';
import { ArrowUpRight, Check, Sparkles, ShieldCheck } from 'lucide-react';
import { BookeiLanguage, cleanLandingData } from '../../data/cleanLandingData';
import { getAlanSMBookingUrls } from '../AlanSMBookingDetailView';

interface CleanPricingProps {
  currentLang: BookeiLanguage;
  onOpenContact: (pkg?: string, price?: string) => void;
}

export const CleanPricing: React.FC<CleanPricingProps> = ({ currentLang, onOpenContact }) => {
  const t = cleanLandingData[currentLang]?.pricing || cleanLandingData.pl.pricing;
  const { trialUrl } = getAlanSMBookingUrls(currentLang === 'no' ? 'en' : currentLang);

  return (
    <section id="pricing" className="bg-[#0c1324] py-16 md:py-24 border-b border-slate-800/70">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-sky-400 mb-3">
            <span className="w-2 h-2 rounded-full bg-blue-500" />
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold tracking-tight leading-[1.1] text-white">
            {t.titleMain}{' '}
            <span className="text-blue-400">{t.titleAccent}</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            {t.subtitle}
          </p>
        </div>

        {/* 4-Tier Cards (Solo / Studio / Clinic / Custom) on Deep Navy */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {t.tiers.map((tier) => {
            const isHighlighted = tier.id === 'clinic';
            const isCustom = tier.id === 'custom';

            return (
              <div
                key={tier.id}
                className={`relative rounded-[28px] p-7 flex flex-col justify-between transition-all ${
                  isHighlighted
                    ? 'bg-[#121f3b] border-2 border-blue-500 shadow-[0_0_50px_rgba(37,99,235,0.22)]'
                    : 'bg-[#111a2e] border border-slate-800 hover:border-slate-700'
                }`}
              >
                <div>
                  {/* Top Badge + Tier Name */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h3 className="text-xl font-extrabold text-white">{tier.name}</h3>
                    {tier.badge && (
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                          isHighlighted
                            ? 'bg-blue-600 text-white'
                            : 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/25'
                        }`}
                      >
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  {/* Staff Limit Pill */}
                  <div className="inline-block px-3 py-1 rounded-lg bg-slate-900/90 border border-slate-800 text-xs font-semibold text-sky-300 mb-5">
                    {tier.staffLimit}
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-extrabold tracking-tight text-white">
                      {tier.price}
                    </span>
                    <span className="text-sm font-semibold text-slate-400">{tier.period}</span>
                  </div>

                  {tier.regularPriceNote && (
                    <p className="text-[11.5px] font-medium text-blue-300/90 mt-1.5">
                      {tier.regularPriceNote}
                    </p>
                  )}

                  <p className="mt-3 text-xs sm:text-[13px] text-slate-300 leading-relaxed">
                    {tier.desc}
                  </p>

                  {/* CTA Button */}
                  <div className="mt-6 mb-6 pb-6 border-b border-slate-800/90">
                    {isCustom ? (
                      <button
                        type="button"
                        onClick={() => onOpenContact('Custom / Multi-unit System', tier.price)}
                        className="w-full inline-flex items-center justify-center gap-2 h-[48px] rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-sm font-bold transition-all"
                      >
                        <span>{tier.cta}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <a
                        href={trialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full inline-flex items-center justify-center gap-2 h-[48px] rounded-full text-white text-sm font-bold transition-all hover:scale-[1.01] ${
                          isHighlighted
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg shadow-blue-600/30'
                            : 'bg-blue-600 hover:bg-blue-500 shadow-md shadow-blue-900/30'
                        }`}
                      >
                        <span>{tier.cta}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>

                  {/* Feature List */}
                  <ul className="space-y-3">
                    {tier.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-200">
                        <span className="w-4 h-4 rounded-full bg-blue-500/20 text-sky-400 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Gendo-Inspired Single-Sentence ROI Anchor Bar */}
        <div className="mt-8 rounded-2xl bg-[#111c36] border border-blue-500/25 px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center gap-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
          <Sparkles className="w-5 h-5 text-sky-400 shrink-0" />
          <p>
            <strong className="text-white font-bold">{t.roiBannerStrong}</strong>{' '}
            {t.roiBannerText}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400 text-center">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{t.paymentNote}</span>
        </div>
      </div>
    </section>
  );
};
