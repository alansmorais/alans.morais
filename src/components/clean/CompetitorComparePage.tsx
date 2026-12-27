import React from 'react';
import { ArrowRight, ArrowUpRight, Check, ShieldCheck, X } from 'lucide-react';
import { COMPETITOR_KEYS, COMPETITOR_PAGES, CompetitorPageConfig } from '../../data/competitorCompareData';
import { ALANSM_BOOKING_EN_TRIAL_URL } from '../AlanSMBookingDetailView';

interface CompetitorComparePageProps {
  competitor: CompetitorPageConfig;
  onOpenContact: (pkg?: string, price?: string) => void;
}

export const CompetitorComparePage: React.FC<CompetitorComparePageProps> = ({
  competitor,
  onOpenContact,
}) => {
  const otherComparisons = COMPETITOR_KEYS.filter((k) => k !== competitor.key).map(
    (k) => COMPETITOR_PAGES[k]
  );

  return (
    <div className="bg-[#090d16] text-slate-100">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-800/70 pt-16 pb-16 md:pt-24 md:pb-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(37,99,235,0.22),_transparent_60%)] pointer-events-none" />
        <div className="relative max-w-5xl mx-auto px-5 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-sky-300 text-xs font-bold uppercase tracking-[0.12em] mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            {competitor.badge}
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-[54px] font-extrabold tracking-tight leading-[1.08] text-white max-w-4xl mx-auto">
            {competitor.h1}{' '}
            <span className="text-blue-400">{competitor.h1Highlight}</span>
          </h1>
          <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {competitor.subtitle}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={ALANSM_BOOKING_EN_TRIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-[52px] px-7 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-sm font-bold shadow-lg shadow-blue-600/30 transition-all"
            >
              <span>Start 7-day free trial (no card)</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="/en/clinics/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-[52px] px-7 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-100 text-sm font-bold transition-all"
            >
              <span>Explore Bookei for Clinics</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <p className="mt-4 text-xs text-slate-400">
            Studio $27/mo (up to 5 pros) · Clinic $79/mo (up to 15 pros) · Multi-Clinic custom · 0% commission always
          </p>
        </div>
      </section>

      {/* Savings / Positioning Callout */}
      <section className="py-10 border-b border-slate-800/70 bg-[#0b1120]">
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <div className="rounded-2xl bg-[#111a2e] border border-emerald-500/30 px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {competitor.savingsCallout}
            </p>
          </div>
        </div>
      </section>

      {/* Head-to-Head Comparison Table */}
      <section className="py-16 md:py-24 border-b border-slate-800/70 bg-[#090d16]">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-sky-400 mb-3">
              Side-by-side comparison
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Bookei vs {competitor.competitorName}
            </h2>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-[#0f172a]">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#111c36] text-slate-200 border-b border-slate-800">
                <tr>
                  <th className="py-4 px-5 font-bold">Capability</th>
                  <th className="py-4 px-5 font-bold text-sky-400">Bookei</th>
                  <th className="py-4 px-5 font-bold text-slate-400">{competitor.competitorName}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {competitor.rows.map((row) => (
                  <tr key={row.feature}>
                    <td className="py-3.5 px-5 font-semibold text-white">{row.feature}</td>
                    <td className="py-3.5 px-5 text-emerald-300 font-semibold">{row.bookei}</td>
                    <td className="py-3.5 px-5 text-slate-400">{row.competitor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-slate-500 text-center">
            Comparison reflects typical public pricing models as of 2026. {competitor.competitorName} is a trademark of its respective owner; Bookei is not affiliated with {competitor.competitorName}.
          </p>
        </div>
      </section>

      {/* Honest Fit Guide */}
      <section className="py-16 md:py-24 border-b border-slate-800/70 bg-[#0c1324]">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-sky-400 mb-3">
              Honest fit check
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Which platform fits your clinic?
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-[#111a2e] border border-emerald-500/35 p-7">
              <h3 className="text-xl font-extrabold text-white mb-5">
                Choose Bookei if…
              </h3>
              <ul className="space-y-3.5 text-sm text-slate-200">
                {competitor.chooseBookei.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-[#111a2e] border border-slate-800 p-7">
              <h3 className="text-xl font-extrabold text-white mb-5">
                Stick with {competitor.competitorName} if…
              </h3>
              <ul className="space-y-3.5 text-sm text-slate-300">
                {competitor.stayWithCompetitor.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center shrink-0">
                      <X className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 rounded-2xl bg-[#121f3b] border border-blue-500/40 p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-extrabold text-white">
                Studio $27/mo · Clinic $79/mo · Multi-Clinic Custom
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Flat monthly rates billed in USD, GBP, EUR, AUD, CAD, AED, NOK, PLN, or BRL. 0% booking commission.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={ALANSM_BOOKING_EN_TRIAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold transition-all"
              >
                <span>Try free for 7 days</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => onOpenContact(`Migration from ${competitor.competitorName}`, 'Multi-Clinic / Custom')}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-100 text-sm font-bold transition-all cursor-pointer"
              >
                Ask about migration
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 border-b border-slate-800/70 bg-[#090d16]">
        <div className="max-w-3xl mx-auto px-5 sm:px-6">
          <h2 className="text-3xl font-extrabold text-white text-center mb-10">
            Bookei vs {competitor.competitorName} FAQ
          </h2>
          <div className="space-y-4">
            {competitor.faqs.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl bg-[#111a2e] border border-slate-800 px-6 py-4"
              >
                <summary className="cursor-pointer font-bold text-white flex items-center justify-between gap-4 list-none">
                  <span>{item.q}</span>
                  <span className="text-sky-400 text-xl leading-none group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-links */}
      <section className="py-12 bg-[#0b1120]">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400 mb-5">
            Compare other clinic booking tools
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="/en/clinics/"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#111a2e] border border-slate-800 hover:border-blue-500/50 text-sm font-semibold text-slate-200 transition-colors"
            >
              Bookei for Clinics
            </a>
            <a
              href="/en/pricing/"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#111a2e] border border-slate-800 hover:border-blue-500/50 text-sm font-semibold text-slate-200 transition-colors"
            >
              Pricing (9 currencies)
            </a>
            {otherComparisons.map((item) => (
              <a
                key={item.key}
                href={item.path}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#111a2e] border border-slate-800 hover:border-blue-500/50 text-sm font-semibold text-sky-300 transition-colors"
              >
                <span>{item.navLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
