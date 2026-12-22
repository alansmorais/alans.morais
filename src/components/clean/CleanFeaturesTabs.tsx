import React, { useState } from 'react';
import { ArrowUpRight, Check, Calendar, Clock, Users, Globe, CreditCard, Sparkles } from 'lucide-react';
import { BookeiLanguage, cleanLandingData, CleanFeatureTab } from '../../data/cleanLandingData';
import { getAlanSMBookingUrls } from '../AlanSMBookingDetailView';
import { getBookeiScreenshots } from '../../utils/bookeiScreenshots';

interface CleanFeaturesTabsProps {
  currentLang: BookeiLanguage;
}

export const CleanFeaturesTabs: React.FC<CleanFeaturesTabsProps> = ({ currentLang }) => {
  const t = cleanLandingData[currentLang]?.features || cleanLandingData.pl.features;
  const [activeId, setActiveId] = useState<CleanFeatureTab['id']>('site');
  const { trialUrl } = getAlanSMBookingUrls(currentLang === 'no' ? 'en' : currentLang);
  const screenshots = getBookeiScreenshots(currentLang);

  const activeTab = t.tabs.find((item) => item.id === activeId) || t.tabs[0];

  const renderVisual = (id: CleanFeatureTab['id']) => {
    if (id === 'schedule') {
      return (
        <img
          src={screenshots.schedule}
          alt="Bookei weekly calendar"
          loading="lazy"
          className="w-full h-auto rounded-2xl shadow-2xl border border-slate-700 bg-white"
        />
      );
    }
    if (id === 'services' || id === 'hours' || id === 'clients') {
      return (
        <img
          src={screenshots.dashboard}
          alt="Bookei dashboard"
          loading="lazy"
          className="w-full h-auto rounded-2xl shadow-2xl border border-slate-700 bg-white"
        />
      );
    }

    if (id === 'billing') {
      const isPl = currentLang === 'pl';
      const isBr = currentLang === 'br';
      const isEs = currentLang === 'es';
      const isNo = currentLang === 'no';
      return (
        <div className="bg-[#0b1326] rounded-2xl p-6 shadow-2xl border border-blue-500/30 max-w-sm mx-auto space-y-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-bold border border-emerald-400/25">
              <Sparkles className="w-3.5 h-3.5" />
              {isPl ? '7 dni za darmo' : isBr ? '7 dias grátis' : isEs ? '7 días gratis' : isNo ? '7 dager gratis' : '7 days free'}
            </span>
            <CreditCard className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <div className="text-3xl font-extrabold text-white">
              {isPl ? '20 zł' : isBr ? 'R$ 20' : isEs ? '€9' : isNo ? '99 kr' : '$9'}
              <span className="text-sm font-medium text-slate-400">
                {isPl ? '/mies.' : isBr ? '/mês' : isEs ? '/mes' : isNo ? '/mnd' : '/mo'}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              {isPl
                ? 'BLIK na telefon · 786 847 620'
                : isBr
                  ? 'Pix Automático · Asaas'
                  : isEs
                    ? 'Tarifa fija · 0% comisión'
                    : isNo
                      ? 'Fast månedspris · 0% provisjon'
                      : 'Flat monthly rate · 0% commission'}
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 space-y-1.5">
            <div className="flex items-center justify-between font-semibold">
              <span>{isPl ? 'Prowizja od wizyt' : isBr ? 'Comissão por cliente' : isEs ? 'Comisión' : isNo ? 'Provisjon' : 'Commission fee'}</span>
              <span className="text-emerald-400 font-extrabold">0%</span>
            </div>
            <div className="flex items-center justify-between">
              <span>{isPl ? 'Karta kredytowa' : isBr ? 'Cartão de crédito' : isEs ? 'Tarjeta de crédito' : isNo ? 'Bankkort' : 'Credit card'}</span>
              <span className="font-semibold text-slate-400">
                {isPl ? 'Nie wymagana' : isBr ? 'Não obrigatório' : isEs ? 'No requerida' : isNo ? 'Ikke påkrevd' : 'Not required'}
              </span>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-white rounded-2xl p-5 shadow-2xl border border-slate-700 max-w-sm mx-auto space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <img
              src="/images/bookei-logo.png"
              alt="Bookei"
              className="w-9 h-9 rounded-xl object-contain shrink-0"
            />
            <div>
              <div className="text-xs font-extrabold text-[#0B132B]">Bookei Studio</div>
              <div className="text-[10px] text-slate-500 flex items-center gap-1">
                <Globe className="w-3 h-3 text-blue-500" />
                <span>{currentLang === 'pl' ? '/rezerwacje/?company=studio' : '/bookei/?company=studio'}</span>
              </div>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
            Online
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
            <Calendar className="w-4 h-4 text-blue-600 mx-auto mb-1" />
            <span className="text-[10px] font-bold text-slate-700 block">24/7</span>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
            <Clock className="w-4 h-4 text-blue-600 mx-auto mb-1" />
            <span className="text-[10px] font-bold text-slate-700 block">30–60m</span>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
            <Users className="w-4 h-4 text-blue-600 mx-auto mb-1" />
            <span className="text-[10px] font-bold text-slate-700 block">Team</span>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-blue-600 text-white text-center text-xs font-bold">
          {currentLang === 'pl'
            ? 'Zarezerwuj termin online'
            : currentLang === 'br'
              ? 'Agendar horário agora'
              : currentLang === 'es'
                ? 'Reservar cita ahora'
                : 'Book appointment now'}
        </div>
      </div>
    );
  };

  return (
    <section id="features" className="bg-[#090d16] py-16 md:py-24 border-b border-slate-800/70">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-extrabold tracking-tight leading-[1.1] text-white">
            {t.titleMain}{' '}
            <span className="text-blue-400">{t.titleAccent}</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Interactive Pill Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-8">
          {t.tabs.map((tab) => {
            const isActive = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-[13px] font-semibold transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                    : 'bg-[#111a2e] text-slate-300 border border-slate-800 hover:border-blue-500/40 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Dark-Navy Highlighted Tab Panel */}
        <div className="bg-[#111a2e] rounded-[28px] border border-slate-800 p-6 sm:p-10 shadow-2xl shadow-blue-950/30">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-5">
              <h3 className="text-2xl sm:text-[28px] font-extrabold tracking-tight leading-snug text-white">
                {activeTab.title}
              </h3>
              <p className="text-[15px] text-slate-300 leading-relaxed">
                {activeTab.desc}
              </p>

              <ul className="space-y-3 pt-1">
                {activeTab.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-200">
                    <span className="w-5 h-5 rounded-full bg-blue-500/20 border border-blue-400/30 text-sky-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <p className="pt-3 border-t border-slate-800 text-xs text-slate-400">
                <strong className="text-slate-200 font-semibold">{t.replacesLabel}</strong>{' '}
                {activeTab.replaces}
              </p>
            </div>

            {/* Right Visual Frame */}
            <div className="lg:col-span-6">
              <div
                className="rounded-3xl p-5 sm:p-7 border border-slate-800"
                style={{
                  background:
                    'radial-gradient(120% 90% at 20% 0%, rgba(37, 99, 235, 0.16) 0%, #0a1020 78%)',
                }}
              >
                {renderVisual(activeTab.id)}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 text-center">
          <a
            href={trialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 h-[54px] rounded-full bg-blue-600 hover:bg-blue-500 text-white text-[15px] font-bold shadow-lg shadow-blue-600/25 transition-all hover:scale-[1.01]"
          >
            <span>{t.cta}</span>
            <ArrowUpRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};
