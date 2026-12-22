import React, { useState } from 'react';
import { ArrowUpRight, Check, Bell, CalendarCheck2, Sparkles, Smartphone, LayoutDashboard } from 'lucide-react';
import { BookeiLanguage, cleanLandingData } from '../../data/cleanLandingData';
import { getAlanSMBookingUrls } from '../AlanSMBookingDetailView';
import { getBookeiScreenshots } from '../../utils/bookeiScreenshots';

interface CleanHeroProps {
  currentLang: BookeiLanguage;
  heroOverride?: {
    eyebrow: string;
    titleMain: string;
    titleAccent: string;
    subtitle: string;
  };
}

export const CleanHero: React.FC<CleanHeroProps> = ({ currentLang, heroOverride }) => {
  const baseHero = cleanLandingData[currentLang]?.hero || cleanLandingData.pl.hero;
  const t = heroOverride ? { ...baseHero, ...heroOverride } : baseHero;
  const { trialUrl } = getAlanSMBookingUrls(currentLang === 'no' ? 'en' : currentLang);
  const screenshots = getBookeiScreenshots(currentLang);
  const [presetIdx, setPresetIdx] = useState(0);
  const [activeWorkflow, setActiveWorkflow] = useState<'booking' | 'calendar' | 'dashboard'>('booking');

  const preset = t.presets[presetIdx] || t.presets[0];

  return (
    <section
      className="relative pt-10 pb-16 md:pt-16 md:pb-24 overflow-hidden border-b border-slate-800/70"
      style={{
        background:
          'radial-gradient(70% 60% at 80% 0%, rgba(37, 99, 235, 0.22) 0%, rgba(15, 23, 42, 0.7) 52%, #090d16 100%)',
      }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            {/* Soft Dark-Glass Proof / Offer Pill */}
            <div className="inline-flex items-center gap-3 pl-2 pr-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/25">
              <div className="flex -space-x-2">
                <span className="w-7 h-7 rounded-full bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-[#090d16]">
                  JF
                </span>
                <span className="w-7 h-7 rounded-full bg-indigo-600 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-[#090d16]">
                  DT
                </span>
                <span className="w-7 h-7 rounded-full bg-emerald-600 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-[#090d16]">
                  SM
                </span>
              </div>
              <p className="text-xs sm:text-[13px] text-slate-300 leading-tight">
                <strong className="font-bold text-white">{t.proofPillStrong}</strong>{' '}
                <span className="text-blue-300 hidden sm:inline">· {t.proofPillText}</span>
              </p>
            </div>

            {/* Eyebrow */}
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-sky-400">
              {t.eyebrow}
            </p>

            {/* Tight Two-Tone Display H1 */}
            <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold tracking-[-0.03em] leading-[1.07] text-white">
              {t.titleMain}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-sky-300">
                {t.titleAccent}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-[17px] leading-relaxed text-slate-300 max-w-xl">
              {t.subtitle}
            </p>

            {/* Primary Pill CTA + Pricing Link + Microcopy */}
            <div className="pt-2 space-y-3.5">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={trialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 h-[56px] rounded-full bg-blue-600 hover:bg-blue-500 text-white text-[15px] font-bold shadow-xl shadow-blue-600/30 transition-all hover:scale-[1.01]"
                >
                  <span>{t.ctaPrimary}</span>
                  <ArrowUpRight className="w-5 h-5" />
                </a>

                <a
                  href="#pricing"
                  className="inline-flex items-center justify-center px-6 h-[56px] rounded-full border border-slate-700 hover:border-blue-400/50 bg-slate-900/70 text-slate-200 hover:text-white text-[14px] font-semibold transition-colors"
                >
                  {t.ctaSecondary}
                </a>
              </div>

              <p className="text-xs sm:text-[13px] text-slate-400">
                {t.microcopy}
              </p>
            </div>
          </div>

          {/* Right Gendo-Inspired Interactive Preview Widget on Deep-Navy Glass Card */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[28px] p-5 sm:p-6 bg-[#0e172c] border border-blue-500/25 shadow-2xl shadow-blue-950/60">
              {/* Top Bar: Gendo-style "View as:" Niche Switcher + Workflow Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-800/90">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[11px] font-semibold text-slate-400 mr-1">
                    {t.viewAsLabel}
                  </span>
                  {t.presets.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setPresetIdx(idx);
                        setActiveWorkflow('booking');
                      }}
                      className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all ${
                        presetIdx === idx
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[11px] font-bold">
                  <Check className="w-3 h-3 stroke-[3]" />
                  {t.mockupPaymentBadge}
                </span>
              </div>

              {/* Workflow Switcher Pills (Gendo-style quick preview tabs) */}
              <div className="grid grid-cols-3 gap-2 mb-5">
                {t.workflowTabs.map((tab) => {
                  const isActive = activeWorkflow === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveWorkflow(tab.id)}
                      className={`flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl text-[11px] sm:text-xs font-semibold transition-all border ${
                        isActive
                          ? 'bg-blue-600/20 border-blue-400/50 text-white shadow-sm'
                          : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {tab.id === 'booking' && <Smartphone className="w-3.5 h-3.5 text-sky-400 shrink-0" />}
                      {tab.id === 'calendar' && <CalendarCheck2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />}
                      {tab.id === 'dashboard' && <LayoutDashboard className="w-3.5 h-3.5 text-sky-400 shrink-0" />}
                      <span className="truncate">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic Preview Canvas */}
              {activeWorkflow === 'booking' && (
                <div className="grid sm:grid-cols-12 gap-4 items-center">
                  {/* Interactive Client Phone Card */}
                  <div className="sm:col-span-6 bg-white rounded-[22px] p-4 shadow-xl text-left">
                    <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-slate-100">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-lg bg-blue-600 text-white text-[11px] font-extrabold flex items-center justify-center">
                          {preset.studioName.charAt(0)}
                        </span>
                        <span className="text-xs font-extrabold text-[#0B132B] truncate">
                          {preset.studioName}
                        </span>
                      </div>
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    </div>

                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                      {t.mockupServiceTitle}
                    </p>

                    <div className="space-y-2">
                      <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200">
                        <div className="text-xs font-extrabold text-[#0B132B]">
                          {preset.service1}
                        </div>
                        <div className="text-[11px] text-blue-700 font-semibold mt-0.5">
                          {preset.price1}
                        </div>
                      </div>

                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                        <div className="text-xs font-semibold text-slate-800">
                          {preset.service2}
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {preset.price2}
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 flex gap-1.5">
                      <span className="px-2.5 py-1 rounded-lg bg-[#0B132B] text-white text-[10px] font-bold">
                        09:00
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-blue-600 text-white text-[10px] font-bold">
                        10:30
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-[10px] font-semibold">
                        14:30
                      </span>
                    </div>
                  </div>

                  {/* Live Notification + Mini Calendar Card */}
                  <div className="sm:col-span-6 space-y-3">
                    <div className="rounded-2xl bg-[#131f3a] border border-blue-400/25 p-3.5 flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                        <Bell className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-white">
                          {t.mockupPushTitle}
                        </div>
                        <div className="text-[11px] text-sky-300 font-semibold mt-0.5 truncate">
                          {preset.bookingClient}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate">
                          {preset.bookingDetail}
                        </div>
                      </div>
                    </div>

                    <div className="rounded-2xl overflow-hidden border border-slate-700/80 bg-white">
                      <img
                        src={screenshots.schedule}
                        alt="Bookei weekly calendar preview"
                        loading="eager"
                        className="w-full h-36 object-cover object-left-top"
                      />
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[11px] font-bold">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{t.mockupConfirmBadge}</span>
                    </div>
                  </div>
                </div>
              )}

              {activeWorkflow === 'calendar' && (
                <div className="rounded-2xl overflow-hidden border border-slate-700/80 bg-white shadow-xl">
                  <img
                    src={screenshots.schedule}
                    alt="Bookei weekly calendar"
                    loading="eager"
                    className="w-full h-auto block"
                  />
                </div>
              )}

              {activeWorkflow === 'dashboard' && (
                <div className="rounded-2xl overflow-hidden border border-slate-700/80 bg-white shadow-xl">
                  <img
                    src={screenshots.dashboard}
                    alt="Bookei dashboard"
                    loading="eager"
                    className="w-full h-auto block"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
