import React, { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  ExternalLink,
  Globe,
  LayoutDashboard,
  LogIn,
  Menu,
  Moon,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  X
} from 'lucide-react';
import { Language, Theme } from '../types';
import { BOOKING_SITE_COPY, PortfolioCategory } from '../data/bookingSiteCopy';
import { getAlanSMBookingUrls } from './AlanSMBookingDetailView';

interface BookingLandingProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  theme: Theme;
  onToggleTheme: () => void;
  onOpenContact: (pkg?: string, price?: string) => void;
  onOpenLegal: (type: 'terms' | 'privacy') => void;
}

const LANGS: { code: Language; label: string }[] = [
  { code: 'pl', label: 'PL' },
  { code: 'br', label: 'PT-BR' },
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' }
];

export const BookingLanding: React.FC<BookingLandingProps> = ({
  currentLang,
  onLanguageChange,
  theme,
  onToggleTheme,
  onOpenContact,
  onOpenLegal
}) => {
  const isDark = theme === 'dark';
  const copy = BOOKING_SITE_COPY[currentLang] || BOOKING_SITE_COPY.pl;
  const { trialUrl, signinUrl } = getAlanSMBookingUrls(currentLang);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [previewTab, setPreviewTab] = useState<'dashboard' | 'schedule'>('dashboard');
  const [portfolioCategory, setPortfolioCategory] = useState<PortfolioCategory>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const visibleProjects =
    portfolioCategory === 'all'
      ? copy.portfolio.projects
      : copy.portfolio.projects.filter(p => p.category === portfolioCategory);
  const categoryLabelMap = Object.fromEntries(copy.portfolio.categories.map(c => [c.id, c.label]));

  const featureIcons = [Calendar, Clock, Users, ShieldCheck, Globe, LayoutDashboard];

  const surface = isDark
    ? 'bg-slate-900/70 border-slate-800/90'
    : 'bg-white border-slate-200/90 shadow-sm';
  const muted = isDark ? 'text-slate-400' : 'text-slate-600';
  const headingColor = isDark ? 'text-white' : 'text-slate-950';

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark ? 'bg-[#070b14] text-slate-100' : 'bg-[#f8fafc] text-slate-900'
      }`}
    >
      {/* Clean Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 backdrop-blur-xl border-b ${
          isDark ? 'bg-[#070b14]/85 border-slate-800/80' : 'bg-white/85 border-slate-200/80'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2.5 shrink-0">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-extrabold text-sm grid place-items-center shadow-lg shadow-blue-600/25">
              A
            </span>
            <div className="leading-tight">
              <span className={`block text-sm font-extrabold tracking-tight ${headingColor}`}>
                AlanSM <span className="text-blue-500">Booking</span>
              </span>
              <span className={`block text-[10px] font-medium ${muted}`}>by AlanSM Solutions</span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold">
            <a href="#features" className={`${muted} hover:text-blue-500 transition-colors`}>
              {copy.nav.features}
            </a>
            <a href="#pricing" className={`${muted} hover:text-blue-500 transition-colors`}>
              {copy.nav.pricing}
            </a>
            <a href="#custom" className={`${muted} hover:text-blue-500 transition-colors`}>
              {copy.nav.custom}
            </a>
            <a href="#portfolio" className={`${muted} hover:text-blue-500 transition-colors`}>
              {copy.nav.portfolio}
            </a>
            <a href="#faq" className={`${muted} hover:text-blue-500 transition-colors`}>
              {copy.nav.faq}
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <div
              className={`flex items-center p-0.5 rounded-lg border text-[11px] font-bold ${
                isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'
              }`}
              role="group"
              aria-label="Language selector"
            >
              {LANGS.map(({ code, label }) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLanguageChange(code)}
                  className={`px-2 py-1 rounded-md transition-colors ${
                    currentLang === code
                      ? 'bg-blue-600 text-white shadow-sm'
                      : `${muted} hover:text-blue-500`
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className={`p-2 rounded-lg border transition-colors ${
                isDark
                  ? 'border-slate-800 bg-slate-900 text-slate-300 hover:text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:text-slate-950'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <a
              href={signinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                isDark ? 'text-slate-300 hover:text-white' : 'text-slate-700 hover:text-slate-950'
              }`}
            >
              <LogIn className="w-3.5 h-3.5 text-blue-500" />
              {copy.nav.signin}
            </a>

            <a
              href={trialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/25"
            >
              <span>{copy.nav.cta}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label="Toggle theme"
              className={`p-2 rounded-lg border ${
                isDark ? 'border-slate-800 bg-slate-900 text-slate-300' : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(v => !v)}
              aria-label="Toggle menu"
              className={`p-2 rounded-lg border ${
                isDark ? 'border-slate-800 bg-slate-900 text-slate-200' : 'border-slate-200 bg-white text-slate-700'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            className={`md:hidden border-t px-4 py-4 space-y-4 ${
              isDark ? 'bg-[#070b14] border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            <div className="flex flex-wrap gap-2">
              {LANGS.map(({ code, label }) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLanguageChange(code)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                    currentLang === code
                      ? 'bg-blue-600 text-white border-blue-600'
                      : isDark
                      ? 'bg-slate-900 text-slate-300 border-slate-800'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="grid gap-2 text-sm font-semibold">
              <a href="#features" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                {copy.nav.features}
              </a>
              <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                {copy.nav.pricing}
              </a>
              <a href="#custom" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                {copy.nav.custom}
              </a>
              <a href="#portfolio" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                {copy.nav.portfolio}
              </a>
              <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
                {copy.nav.faq}
              </a>
            </div>
            <div className="grid gap-2 pt-2 border-t border-slate-800/40">
              <a
                href={trialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-white bg-blue-600"
              >
                {copy.hero.primaryCta}
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={signinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border ${
                  isDark ? 'border-slate-800 text-slate-200' : 'border-slate-200 text-slate-800'
                }`}
              >
                <LogIn className="w-4 h-4 text-blue-500" />
                {copy.nav.signin}
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* Focused Booking Hero */}
        <section className="relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-24 h-96 bg-gradient-to-b from-blue-600/15 via-indigo-500/5 to-transparent blur-3xl"
          />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto text-center">
              <div
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold border mb-6 ${
                  isDark
                    ? 'bg-blue-500/10 text-blue-300 border-blue-500/25'
                    : 'bg-blue-50 text-blue-700 border-blue-200'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                <span>{copy.hero.badge}</span>
              </div>

              <h1
                className={`text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.08] mb-5 ${headingColor}`}
              >
                {copy.hero.titleLine1}{' '}
                <span className="bg-gradient-to-r from-blue-500 to-emerald-400 bg-clip-text text-transparent">
                  {copy.hero.titleHighlight}
                </span>
              </h1>

              <p className={`text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-8 ${muted}`}>
                {copy.hero.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-5">
                <a
                  href={trialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/25 hover:-translate-y-0.5"
                >
                  <span>{copy.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() => onOpenContact(copy.pricing.custom.packageName, copy.pricing.custom.price)}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold border transition-all ${
                    isDark
                      ? 'border-slate-700 bg-slate-900/80 text-slate-200 hover:bg-slate-800 hover:text-white'
                      : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {copy.hero.secondaryCta}
                </button>
              </div>

              <div className={`text-xs mb-8 ${muted}`}>
                {copy.hero.signinPrefix}{' '}
                <a
                  href={signinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-blue-500 hover:text-blue-400 underline underline-offset-2"
                >
                  {copy.hero.signinAction} →
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium">
                {copy.hero.trust.map((item, idx) => (
                  <span key={idx} className={`inline-flex items-center gap-1.5 ${muted}`}>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Real Product Preview with Switcher */}
            <div className="mt-12 sm:mt-14 max-w-5xl mx-auto">
              <div className="flex justify-center mb-4">
                <div
                  className={`inline-flex p-1 rounded-xl border text-xs font-bold ${
                    isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setPreviewTab('dashboard')}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      previewTab === 'dashboard'
                        ? 'bg-blue-600 text-white shadow-sm'
                        : `${muted} hover:text-blue-500`
                    }`}
                  >
                    {copy.hero.previewTabs.dashboard}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewTab('schedule')}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      previewTab === 'schedule'
                        ? 'bg-blue-600 text-white shadow-sm'
                        : `${muted} hover:text-blue-500`
                    }`}
                  >
                    {copy.hero.previewTabs.schedule}
                  </button>
                </div>
              </div>

              <div
                className={`rounded-2xl overflow-hidden border shadow-2xl ${
                  isDark
                    ? 'bg-slate-950 border-slate-800 shadow-black/60'
                    : 'bg-white border-slate-200 shadow-slate-900/10'
                }`}
              >
                <div
                  className={`px-4 py-2.5 border-b flex items-center justify-between text-[11px] ${
                    isDark ? 'bg-slate-900/90 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
                  </div>
                  <span className="font-mono text-[10px] truncate">{copy.hero.previewUrl}</span>
                  <span className="text-[10px] font-bold text-emerald-500">LIVE</span>
                </div>
                <img
                  src={
                    previewTab === 'dashboard'
                      ? '/images/alansm-booking-dashboard.png'
                      : '/images/alansm-booking-weekly-schedule.png'
                  }
                  alt={
                    previewTab === 'dashboard'
                      ? copy.hero.previewTabs.dashboard
                      : copy.hero.previewTabs.schedule
                  }
                  className="w-full h-auto block"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 6 Core Booking Features */}
        <section id="features" className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mx-auto text-center mb-12">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-500 mb-2">
                {copy.features.eyebrow}
              </p>
              <h2 className={`text-2xl sm:text-4xl font-extrabold tracking-tight mb-3 ${headingColor}`}>
                {copy.features.title}
              </h2>
              <p className={`text-sm sm:text-base ${muted}`}>{copy.features.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {copy.features.items.map((item, idx) => {
                const Icon = featureIcons[idx % featureIcons.length];
                return (
                  <article key={idx} className={`rounded-2xl border p-6 transition-all hover:border-blue-500/40 ${surface}`}>
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 grid place-items-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className={`text-base font-bold mb-2 ${headingColor}`}>{item.title}</h3>
                    <p className={`text-xs sm:text-sm leading-relaxed ${muted}`}>{item.desc}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Two Clear Offers: SaaS vs Personalized Booking System */}
        <section id="pricing" className="py-16 sm:py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mx-auto text-center mb-12">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-500 mb-2">
                {copy.pricing.eyebrow}
              </p>
              <h2 className={`text-2xl sm:text-4xl font-extrabold tracking-tight mb-3 ${headingColor}`}>
                {copy.pricing.title}
              </h2>
              <p className={`text-sm sm:text-base ${muted}`}>{copy.pricing.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {/* Offer 1: Ready-to-use SaaS */}
              <div
                className={`rounded-2xl border-2 border-blue-500/70 p-7 sm:p-8 flex flex-col justify-between relative ${
                  isDark
                    ? 'bg-gradient-to-b from-blue-950/35 via-slate-900/90 to-slate-950'
                    : 'bg-gradient-to-b from-blue-50/70 via-white to-white shadow-xl shadow-blue-900/5'
                }`}
              >
                <div>
                  <span className="inline-block text-[10px] font-extrabold uppercase tracking-[0.16em] px-3 py-1 rounded-full bg-blue-600 text-white mb-4">
                    {copy.pricing.saas.badge}
                  </span>
                  <h3 className={`text-2xl font-extrabold mb-2 ${headingColor}`}>{copy.pricing.saas.name}</h3>
                  <div className="flex items-baseline gap-1.5 mb-2">
                    <span className={`text-4xl font-extrabold ${headingColor}`}>{copy.pricing.saas.price}</span>
                    <span className={`text-sm font-semibold ${muted}`}>{copy.pricing.saas.period}</span>
                  </div>
                  <p className={`text-xs leading-relaxed mb-6 ${muted}`}>{copy.pricing.saas.subnote}</p>

                  <ul className="space-y-3 mb-8">
                    {copy.pricing.saas.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <a
                    href={trialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/25"
                  >
                    <span>{copy.pricing.saas.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href={signinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block text-center text-xs font-semibold hover:text-blue-500 transition-colors ${muted}`}
                  >
                    {copy.pricing.saas.signin}
                  </a>
                </div>
              </div>

              {/* Offer 2: Personalized Booking System */}
              <div id="custom" className={`rounded-2xl border p-7 sm:p-8 flex flex-col justify-between ${surface}`}>
                <div>
                  <span
                    className={`inline-block text-[10px] font-extrabold uppercase tracking-[0.16em] px-3 py-1 rounded-full border mb-4 ${
                      isDark
                        ? 'bg-slate-800/80 text-slate-300 border-slate-700'
                        : 'bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    {copy.pricing.custom.badge}
                  </span>
                  <h3 className={`text-2xl font-extrabold mb-2 ${headingColor}`}>{copy.pricing.custom.name}</h3>
                  <div className="flex items-baseline gap-1.5 mb-2">
                    <span className={`text-3xl font-extrabold ${headingColor}`}>{copy.pricing.custom.price}</span>
                  </div>
                  <p className={`text-xs leading-relaxed mb-6 ${muted}`}>{copy.pricing.custom.subnote}</p>

                  <ul className="space-y-3 mb-8">
                    {copy.pricing.custom.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm">
                        <Check className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenContact(copy.pricing.custom.packageName, copy.pricing.custom.price)}
                  className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold border transition-all ${
                    isDark
                      ? 'border-slate-700 bg-slate-800/80 text-white hover:bg-slate-700'
                      : 'border-slate-300 bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  <span>{copy.pricing.custom.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Segments / Niches */}
        <section className="py-14 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-xl mx-auto text-center mb-10">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-500 mb-2">
                {copy.segments.eyebrow}
              </p>
              <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${headingColor}`}>
                {copy.segments.title}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {copy.segments.items.map((seg, i) => (
                <div key={i} className={`rounded-xl border p-5 ${surface}`}>
                  <h3 className={`text-sm font-bold mb-1.5 ${headingColor}`}>{seg.name}</h3>
                  <p className={`text-xs leading-relaxed ${muted}`}>{seg.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Categorized Portfolio / Works Built */}
        <section id="portfolio" className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mx-auto text-center mb-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-500 mb-2">
                {copy.portfolio.eyebrow}
              </p>
              <h2 className={`text-2xl sm:text-4xl font-extrabold tracking-tight mb-3 ${headingColor}`}>
                {copy.portfolio.title}
              </h2>
              <p className={`text-sm sm:text-base ${muted}`}>{copy.portfolio.subtitle}</p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-9" role="tablist" aria-label="Portfolio categories">
              {copy.portfolio.categories.map(cat => {
                const count =
                  cat.id === 'all'
                    ? copy.portfolio.projects.length
                    : copy.portfolio.projects.filter(p => p.category === cat.id).length;
                const active = portfolioCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPortfolioCategory(cat.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                      active
                        ? 'bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-600/20'
                        : isDark
                        ? 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:text-slate-950'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                        active
                          ? 'bg-white/20 text-white'
                          : isDark
                          ? 'bg-slate-800 text-slate-400'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Filtered Project Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {visibleProjects.map(project => (
                <article
                  key={project.id}
                  className={`rounded-2xl border overflow-hidden flex flex-col justify-between transition-all group hover:border-blue-500/45 ${surface}`}
                >
                  <div>
                    <div
                      className={`h-44 overflow-hidden relative flex items-center justify-center ${
                        project.imageFit === 'contain'
                          ? 'bg-white p-6'
                          : isDark
                          ? 'bg-slate-950'
                          : 'bg-slate-100'
                      }`}
                    >
                      <img
                        src={project.image}
                        alt={`${project.name} — ${project.role}`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className={
                          project.imageFit === 'contain'
                            ? 'max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500'
                            : 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                        }
                      />
                      <span
                        className={`absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full backdrop-blur-md border ${
                          isDark
                            ? 'bg-slate-950/80 text-blue-300 border-slate-700/80'
                            : 'bg-white/90 text-blue-700 border-slate-200'
                        }`}
                      >
                        {categoryLabelMap[project.category] || project.category}
                      </span>
                    </div>

                    <div className="p-5">
                      <h3 className={`text-base font-extrabold mb-1 ${headingColor}`}>{project.name}</h3>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-blue-500 mb-2.5">
                        {project.role}
                      </p>
                      <p className={`text-xs leading-relaxed ${muted}`}>{project.desc}</p>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                        isDark
                          ? 'border-slate-700 bg-slate-800/70 text-slate-100 hover:bg-blue-600 hover:border-blue-600 hover:text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-900 hover:border-slate-900 hover:text-white'
                      }`}
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>{copy.portfolio.visitLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section id="faq" className="py-16 sm:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-blue-500 mb-2">
                {copy.faq.eyebrow}
              </p>
              <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${headingColor}`}>
                {copy.faq.title}
              </h2>
            </div>

            <div className="space-y-3">
              {copy.faq.items.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className={`rounded-xl border overflow-hidden ${surface}`}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left"
                    >
                      <span className={`text-sm font-bold ${headingColor}`}>{item.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-blue-500' : muted
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className={`px-5 pb-4 text-xs sm:text-sm leading-relaxed ${muted}`}>{item.a}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final Clean CTA */}
        <section className="py-12 pb-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div
              className={`rounded-3xl border p-8 sm:p-12 text-center ${
                isDark
                  ? 'bg-gradient-to-br from-blue-950/60 via-slate-900 to-slate-950 border-blue-900/50'
                  : 'bg-gradient-to-br from-blue-50 via-white to-indigo-50 border-blue-200 shadow-lg'
              }`}
            >
              <h2 className={`text-2xl sm:text-4xl font-extrabold tracking-tight mb-3 ${headingColor}`}>
                {copy.finalCta.title}
              </h2>
              <p className={`text-sm sm:text-base max-w-xl mx-auto mb-7 ${muted}`}>{copy.finalCta.subtitle}</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <a
                  href={trialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/25"
                >
                  <span>{copy.finalCta.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => onOpenContact(copy.pricing.custom.packageName, copy.pricing.custom.price)}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold border transition-colors ${
                    isDark
                      ? 'border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800'
                      : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {copy.finalCta.secondaryCta}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Minimal Footer */}
      <footer
        className={`border-t py-10 ${
          isDark ? 'border-slate-800/80 bg-[#050810]' : 'border-slate-200 bg-white'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className={`text-sm font-extrabold mb-1 ${headingColor}`}>
              AlanSM <span className="text-blue-500">Booking</span> · AlanSM Solutions
            </div>
            <p className={`text-xs max-w-md mb-1.5 ${muted}`}>{copy.footer.tagline}</p>
            <p className={`text-[11px] ${muted}`}>{copy.footer.locations}</p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
            <a
              href="https://alansmsolutions.com/rezerwacje/"
              target="_blank"
              rel="noopener noreferrer"
              className={`${muted} hover:text-blue-500 transition-colors`}
            >
              {copy.footer.polandApp}
            </a>
            <a
              href="https://alansmsolutions.com/bookei/"
              target="_blank"
              rel="noopener noreferrer"
              className={`${muted} hover:text-blue-500 transition-colors`}
            >
              {copy.footer.brazilApp}
            </a>
            <button
              type="button"
              onClick={() => onOpenContact(copy.pricing.custom.packageName, copy.pricing.custom.price)}
              className={`${muted} hover:text-blue-500 transition-colors`}
            >
              {copy.footer.contact}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className={`${muted} hover:text-blue-500 transition-colors`}
            >
              {copy.footer.privacy}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className={`${muted} hover:text-blue-500 transition-colors`}
            >
              {copy.footer.terms}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
