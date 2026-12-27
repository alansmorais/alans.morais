import React from 'react';
import {
  ArrowUpRight,
  Bell,
  Calendar,
  Check,
  ClipboardList,
  Clock,
  FileText,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { ALANSM_BOOKING_EN_TRIAL_URL } from '../AlanSMBookingDetailView';

interface ClinicsLandingPageProps {
  onOpenContact: (pkg?: string, price?: string) => void;
}

const FEATURES = [
  {
    icon: ClipboardList,
    title: 'Pre-visit intake & consent forms',
    body: 'Collect up to 5 custom questions (pain area, injuries, visit goals) plus a timestamped consent checkbox before a booking is confirmed.',
  },
  {
    icon: FileText,
    title: 'Private practitioner session notes',
    body: 'View each patient’s intake answers and keep concise follow-up notes directly on the appointment — visible only to your clinic team.',
  },
  {
    icon: Bell,
    title: 'Automated reminders',
    body: 'Cut no-shows with configurable 1–48 hour reminder windows via email (and WhatsApp Cloud API ready) in English, PT, PL, ES, or NO.',
  },
  {
    icon: Clock,
    title: 'Self-service cancel cutoffs',
    body: 'Every booking includes a signed link so patients can cancel online only inside your notice window (0–168 hours) without calling reception.',
  },
  {
    icon: Calendar,
    title: 'Automatic waitlist fill',
    body: 'When a day is fully booked, patients join the waitlist. Any cancellation alerts the next 3 waiting patients automatically.',
  },
  {
    icon: Users,
    title: 'Multi-practitioner schedules & roles',
    body: 'Individual shifts, breaks, holidays, and blocks per practitioner with Owner, Admin, and Practitioner access levels.',
  },
];

const COMPARISON_ROWS = [
  {
    feature: 'Pricing model',
    bookei: 'Flat rate ($27 or $79/mo)',
    jane: 'Per-practitioner fee multiplier',
    fresha: 'Free base + commission & fees',
  },
  {
    feature: 'New-client commission',
    bookei: '0% always',
    jane: '0%',
    fresha: 'Up to 20% marketplace fee',
  },
  {
    feature: 'Pre-visit intake & consent',
    bookei: 'Included',
    jane: 'Included (heavier EHR setup)',
    fresha: 'Basic forms on paid add-ons',
  },
  {
    feature: 'Automatic cancellation waitlist',
    bookei: 'Included',
    jane: 'Included',
    fresha: 'Limited',
  },
  {
    feature: 'Self-cancel cutoff links',
    bookei: 'Included',
    jane: 'Included',
    fresha: 'Included',
  },
  {
    feature: 'Time to go live',
    bookei: 'Under 10 minutes',
    jane: 'Days of configuration',
    fresha: '30–60 minutes',
  },
  {
    feature: 'Billing currencies',
    bookei: '9 currencies (GBP, USD, EUR, AUD, CAD, AED, NOK, PLN, BRL)',
    jane: 'Limited regions',
    fresha: 'Varies by market',
  },
];

const CLINIC_TIERS = [
  {
    id: 'studio',
    name: 'Studio',
    badge: 'Small practices',
    price: '$27',
    period: '/mo',
    altPrices: '£22 · €25 · A$39 · C$37 · AED 99',
    limit: 'Up to 5 practitioners',
    desc: 'Ideal for boutique physio, osteo, chiro, and massage studios replacing WhatsApp or spreadsheets.',
    cta: 'Start 7-day free trial',
    highlighted: false,
    custom: false,
    features: [
      'Up to 5 practitioners with individual calendars',
      'Unlimited online bookings (0% commission)',
      'Pre-visit intake & consent forms',
      'Private session notes per appointment',
      'Self-service cancel links & cutoff rules',
      'Automatic waitlist & branded booking page',
    ],
  },
  {
    id: 'clinic',
    name: 'Clinic',
    badge: 'Most popular for clinics',
    price: '$79',
    period: '/mo',
    altPrices: '£59 · €69 · A$119 · C$109 · AED 289',
    limit: 'Up to 15 practitioners',
    desc: 'Flat monthly pricing for growing multi-practitioner clinics that want fewer no-shows without per-seat fees.',
    cta: 'Start 7-day free trial',
    highlighted: true,
    custom: false,
    features: [
      'Everything included in Studio',
      'Up to 15 practitioners (flat price, no seat fees)',
      'Automated reminder scheduler (email + WhatsApp-ready)',
      'Role-based access (Owner / Admin / Practitioner)',
      '9 local billing currencies via Stripe Checkout',
      'Priority onboarding & founder support',
    ],
  },
  {
    id: 'multi',
    name: 'Multi-Clinic',
    badge: 'Custom rollout',
    price: 'Custom',
    period: 'quote',
    altPrices: '15+ practitioners · multiple locations',
    limit: 'Multi-location / bespoke',
    desc: 'For larger clinic groups needing custom domains, data residency planning, or tailored integrations.',
    cta: 'Talk to founder',
    highlighted: false,
    custom: true,
    features: [
      '15+ practitioners & multiple clinic locations',
      'Custom website & domain integration',
      'Dedicated migration from Jane, Cliniko, or spreadsheets',
      'Webhooks, CRM & custom workflow automations',
      'EU/regional data residency consultation',
      'Direct engineering partnership',
    ],
  },
];

const CLINIC_FAQS = [
  {
    q: 'Is Bookei a certified medical EHR / EMR?',
    a: 'No. Bookei handles online scheduling, pre-visit intake questions, timestamped consent, self-service cancellations, waitlists, and concise session notes. It is intentionally lighter than a regulated EHR like Jane or Cliniko — perfect if you want fast, zero-friction daily booking.',
  },
  {
    q: 'Do you charge per practitioner or take booking commissions?',
    a: 'Never. Every plan has a flat monthly price and 0% commission on your bookings. Studio covers up to 5 practitioners and Clinic covers up to 15.',
  },
  {
    q: 'How does the 7-day free trial work?',
    a: 'Create your clinic workspace in 2 minutes with no credit card required. Set up your services, practitioners, hours, and intake form, and share your booking link right away.',
  },
  {
    q: 'Which currencies and regions do you support?',
    a: 'Bookei automatically detects your timezone and supports billing via Stripe in USD, EUR, GBP, AUD, CAD, AED, NOK, PLN, and BRL.',
  },
  {
    q: 'Where is data stored?',
    a: 'Live data is currently hosted on Google Cloud Firestore (southamerica-east1) behind encrypted HTTPS and role-checked APIs. If your clinic group requires EU-only data residency, contact us on the Multi-Clinic plan to discuss a dedicated EU deployment.',
  },
];

export const ClinicsLandingPage: React.FC<ClinicsLandingPageProps> = ({ onOpenContact }) => {
  return (
    <div className="bg-[#090d16] text-slate-100">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-800/70 pt-16 pb-16 md:pt-24 md:pb-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(37,99,235,0.22),_transparent_60%)] pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-sky-300 text-xs font-bold uppercase tracking-[0.12em] mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            Built for Physio, Osteo, Chiro &amp; Wellness Clinics
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-[56px] font-extrabold tracking-tight leading-[1.08] text-white max-w-4xl mx-auto">
            Online booking for clinics that want{' '}
            <span className="text-blue-400">fewer no-shows</span> — and 0% commission.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Pre-visit intake &amp; consent forms, private session notes, automated reminders,
            cancellation cutoffs, and an automatic waitlist. Flat monthly pricing for 3–15 practitioners.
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
              href="#clinic-pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-[52px] px-7 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-100 text-sm font-bold transition-all"
            >
              See clinic pricing
            </a>
          </div>
          <p className="mt-4 text-xs text-slate-400">
            Live in under 10 minutes · Flat rate for up to 15 practitioners · UK, Ireland, AU, NZ, CA, US &amp; UAE
          </p>
        </div>
      </section>

      {/* 6 Daily B2B Clinic Features */}
      <section className="py-16 md:py-24 border-b border-slate-800/70 bg-[#0b1120]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-sky-400 mb-3">
              Daily clinic workflow
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Everything your front desk actually uses
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300">
              No bloated enterprise menus. Just the practical tools that fill calendars and keep practitioners focused.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map(({ icon: Icon, title, body }) => (
              <article
                key={title}
                className="rounded-2xl bg-[#111a2e] border border-slate-800 p-6 hover:border-blue-500/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-500/15 text-sky-400 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 md:py-24 border-b border-slate-800/70 bg-[#090d16]">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-sky-400 mb-3">
              How Bookei compares
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Bookei vs Jane, Cliniko &amp; Fresha
            </h2>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-[#0f172a]">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#111c36] text-slate-200 border-b border-slate-800">
                <tr>
                  <th className="py-4 px-5 font-bold">Capability</th>
                  <th className="py-4 px-5 font-bold text-sky-400">Bookei</th>
                  <th className="py-4 px-5 font-bold text-slate-400">Jane / Cliniko</th>
                  <th className="py-4 px-5 font-bold text-slate-400">Fresha</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="py-3.5 px-5 font-semibold text-white">{row.feature}</td>
                    <td className="py-3.5 px-5 text-emerald-300 font-semibold">{row.bookei}</td>
                    <td className="py-3.5 px-5 text-slate-400">{row.jane}</td>
                    <td className="py-3.5 px-5 text-slate-400">{row.fresha}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-slate-500 text-center">
            Comparison reflects typical public pricing models as of 2026. Jane, Cliniko, and Fresha are trademarks of their respective owners.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/en/cliniko-alternative/"
              className="px-4 py-2 rounded-full bg-[#111a2e] border border-slate-800 hover:border-blue-500/50 text-xs font-semibold text-sky-300 transition-colors"
            >
              Bookei vs Cliniko →
            </a>
            <a
              href="/en/jane-app-alternative/"
              className="px-4 py-2 rounded-full bg-[#111a2e] border border-slate-800 hover:border-blue-500/50 text-xs font-semibold text-sky-300 transition-colors"
            >
              Bookei vs Jane App →
            </a>
            <a
              href="/en/fresha-alternative/"
              className="px-4 py-2 rounded-full bg-[#111a2e] border border-slate-800 hover:border-blue-500/50 text-xs font-semibold text-sky-300 transition-colors"
            >
              Bookei vs Fresha →
            </a>
          </div>
        </div>
      </section>

      {/* Clinic Pricing (no $9 Solo anchor) */}
      <section id="clinic-pricing" className="py-16 md:py-24 border-b border-slate-800/70 bg-[#0c1324]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-sky-400 mb-3">
              Flat clinic pricing · 9 currencies
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              One predictable price for your whole team
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300">
              No per-practitioner fee surprises. Pay in USD, GBP, EUR, AUD, CAD, AED, NOK, PLN, or BRL via Stripe.
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-6 items-stretch">
            {CLINIC_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`rounded-[28px] p-7 flex flex-col justify-between ${
                  tier.highlighted
                    ? 'bg-[#121f3b] border-2 border-blue-500 shadow-[0_0_50px_rgba(37,99,235,0.22)]'
                    : 'bg-[#111a2e] border border-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h3 className="text-xl font-extrabold text-white">{tier.name}</h3>
                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-bold ${
                        tier.highlighted
                          ? 'bg-blue-600 text-white'
                          : 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/25'
                      }`}
                    >
                      {tier.badge}
                    </span>
                  </div>
                  <div className="inline-block px-3 py-1 rounded-lg bg-slate-900/90 border border-slate-800 text-xs font-semibold text-sky-300 mb-5">
                    {tier.limit}
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-extrabold text-white">{tier.price}</span>
                    <span className="text-sm font-semibold text-slate-400">{tier.period}</span>
                  </div>
                  <p className="text-[11.5px] font-medium text-blue-300/90 mt-1.5">{tier.altPrices}</p>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">{tier.desc}</p>
                  <div className="mt-6 mb-6 pb-6 border-b border-slate-800/90">
                    {tier.custom ? (
                      <button
                        type="button"
                        onClick={() => onOpenContact('Multi-Clinic Plan', 'Custom')}
                        className="w-full inline-flex items-center justify-center gap-2 h-[48px] rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-sm font-bold transition-all"
                      >
                        <span>{tier.cta}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <a
                        href={ALANSM_BOOKING_EN_TRIAL_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full inline-flex items-center justify-center gap-2 h-[48px] rounded-full text-white text-sm font-bold transition-all ${
                          tier.highlighted
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg shadow-blue-600/30'
                            : 'bg-blue-600 hover:bg-blue-500'
                        }`}
                      >
                        <span>{tier.cta}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                  <ul className="space-y-3">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-200">
                        <span className="w-4 h-4 rounded-full bg-blue-500/20 text-sky-400 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400 text-center">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Preventing just one missed appointment per month pays for the Clinic plan.</span>
          </div>
        </div>
      </section>

      {/* Clinic FAQ */}
      <section className="py-16 md:py-24 bg-[#090d16]">
        <div className="max-w-3xl mx-auto px-5 sm:px-6">
          <h2 className="text-3xl font-extrabold text-white text-center mb-10">
            Clinic FAQ
          </h2>
          <div className="space-y-4">
            {CLINIC_FAQS.map((item) => (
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
          <div className="mt-12 text-center">
            <a
              href={ALANSM_BOOKING_EN_TRIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-[50px] px-8 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold transition-all"
            >
              <span>Launch your clinic booking page</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <div className="mt-4 flex items-center justify-center gap-4 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1"><X className="w-3.5 h-3.5 text-slate-500" /> No credit card</span>
              <span className="inline-flex items-center gap-1"><X className="w-3.5 h-3.5 text-slate-500" /> No commissions</span>
              <span className="inline-flex items-center gap-1"><Check className="w-3.5 h-3.5 text-emerald-400" /> Cancel anytime</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
