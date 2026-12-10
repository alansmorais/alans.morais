import React, { useState, useEffect } from 'react';
import { Language, SolutionId } from './types';
import { CleanNavbar } from './components/clean/CleanNavbar';
import { CleanHero } from './components/clean/CleanHero';
import { CleanComparison } from './components/clean/CleanComparison';
import { CleanHowItWorks } from './components/clean/CleanHowItWorks';
import { CleanSegments } from './components/clean/CleanSegments';
import { CleanFeaturesTabs } from './components/clean/CleanFeaturesTabs';
import { CleanPricing } from './components/clean/CleanPricing';
import { CleanPortfolio } from './components/clean/CleanPortfolio';
import { CleanFaq } from './components/clean/CleanFaq';
import { CleanFooter } from './components/clean/CleanFooter';
import { AlanSMBookingDetailView } from './components/AlanSMBookingDetailView';
import { ContactModal } from './components/ContactModal';
import { LegalModals } from './components/LegalModals';

const GEO_API_URL = 'https://alansm-booking-api-production.alanpkmorais.workers.dev/geo';

const SPANISH_COUNTRIES = new Set([
  'ES', 'MX', 'AR', 'CO', 'CL', 'PE', 'VE', 'EC', 'GT', 'CU',
  'BO', 'DO', 'HN', 'PY', 'SV', 'NI', 'CR', 'PA', 'UY', 'PR',
]);

const BRAZIL_TIMEZONES = new Set([
  'America/Sao_Paulo', 'America/Fortaleza', 'America/Recife', 'America/Bahia',
  'America/Belem', 'America/Manaus', 'America/Cuiaba', 'America/Campo_Grande',
  'America/Porto_Velho', 'America/Boa_Vista', 'America/Rio_Branco', 'America/Maceio',
  'America/Araguaina', 'America/Noronha', 'America/Santarem', 'Brazil/East',
  'Brazil/West', 'Brazil/Acre', 'Brazil/DeNoronha',
]);

const SPANISH_TIMEZONE_PREFIXES = [
  'Europe/Madrid', 'Atlantic/Canary', 'America/Mexico_City', 'America/Bogota',
  'America/Lima', 'America/Santiago', 'America/Argentina/', 'America/Buenos_Aires',
  'America/Caracas', 'America/Montevideo', 'America/Asuncion', 'America/La_Paz',
  'America/Guayaquil', 'America/Havana', 'America/Santo_Domingo', 'America/Guatemala',
  'America/Costa_Rica', 'America/Panama', 'America/El_Salvador', 'America/Managua',
  'America/Tegucigalpa',
];

function countryToLang(countryCode: string): Language {
  const code = String(countryCode || '').trim().toUpperCase();
  if (code === 'PL') return 'pl';
  if (code === 'BR' || code === 'PT') return 'br';
  if (SPANISH_COUNTRIES.has(code)) return 'es';
  return 'en';
}

function detectLocaleFallback(): Language {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (tz === 'Europe/Warsaw') return 'pl';
    if (BRAZIL_TIMEZONES.has(tz)) return 'br';
    if (SPANISH_TIMEZONE_PREFIXES.some((p) => tz === p || tz.startsWith(p))) return 'es';
  } catch {}
  try {
    const langs =
      Array.isArray(navigator.languages) && navigator.languages.length
        ? navigator.languages
        : [navigator.language || ''];
    for (const raw of langs) {
      const l = String(raw || '').toLowerCase();
      if (l.startsWith('pl')) return 'pl';
      if (l.startsWith('pt')) return 'br';
      if (l.startsWith('es')) return 'es';
      if (l.startsWith('en')) return 'en';
    }
  } catch {}
  return 'en';
}

function getLangFromPath(pathname: string): Language | null {
  const path = String(pathname || '').toLowerCase();
  if (path === '/pl' || path.startsWith('/pl/')) return 'pl';
  if (path === '/br' || path.startsWith('/br/') || path === '/pt' || path.startsWith('/pt/')) return 'br';
  if (path === '/es' || path.startsWith('/es/')) return 'es';
  if (path === '/en' || path.startsWith('/en/')) return 'en';
  return null;
}

const getInitialLanguage = (): Language => {
  if (typeof window !== 'undefined') {
    const fromPath = getLangFromPath(window.location.pathname);
    if (fromPath) return fromPath;

    const params = new URLSearchParams(window.location.search);
    const langParam = (params.get('lang') || '').toLowerCase() as Language;
    if (langParam && ['pl', 'en', 'br', 'es'].includes(langParam)) {
      return langParam;
    }

    try {
      const saved = (localStorage.getItem('user_lang_manual') || localStorage.getItem('user_lang')) as Language;
      if (saved && ['pl', 'en', 'br', 'es'].includes(saved)) {
        return saved;
      }
    } catch {}

    return detectLocaleFallback();
  }
  return 'pl';
};

const getInitialSolution = (): SolutionId | null => {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('solution') === 'alansm-booking') return 'alansm-booking';
  }
  return null;
};

const SEO_CONFIG: Record<
  Language,
  { title: string; desc: string; locale: string }
> = {
  pl: {
    title: 'AlanSM Booking | System Rezerwacji Online dla Firm — 0% Prowizji, 7 Dni Za Darmo',
    desc: 'Własna strona rezerwacji online, kalendarz tygodniowy i panel firmy bez prowizji (0%). Testuj 7 dni za darmo — oferta startowa 20 zł/mies. przez BLIK.',
    locale: 'pl_PL',
  },
  br: {
    title: 'AlanSM Booking | Sistema de Agendamento Online — 0% Comissão, 7 Dias Grátis',
    desc: 'Sua própria página de agendamento online, agenda semanal e painel administrativo sem comissão (0%). Teste 7 dias grátis — oferta fundadora R$ 20/mês via Pix.',
    locale: 'pt_BR',
  },
  es: {
    title: 'AlanSM Booking | Sistema de Reservas Online — 0% Comisión, 7 Días Gratis',
    desc: 'Tu propia página de reservas online, agenda semanal y panel de gestión sin comisiones (0%). Prueba 7 días gratis.',
    locale: 'es_ES',
  },
  en: {
    title: 'AlanSM Booking | Online Booking System for Businesses — 0% Commission, 7 Days Free',
    desc: 'Your own branded online booking page, weekly team calendar, and admin dashboard with 0% commission. Start your 7-day free trial in 5 minutes.',
    locale: 'en_US',
  },
};

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>(getInitialLanguage);
  const [activeSolution, setActiveSolution] = useState<SolutionId | null>(getInitialSolution);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<{ packageName: string; price: string } | null>(null);
  const [legalModalType, setLegalModalType] = useState<'terms' | 'privacy' | null>(null);

  // Automatic geo-location folder redirect on root (/)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const path = window.location.pathname;
    if (path !== '/' && path !== '/index.html') return;

    const params = new URLSearchParams(window.location.search);
    if (params.has('solution')) return;

    const ua = navigator.userAgent || '';
    if (/bot|crawl|spider|slurp|facebookexternalhit|linkedinbot|whatsapp|preview/i.test(ua)) return;

    const explicitLang = (params.get('lang') || '').toLowerCase() as Language;
    if (explicitLang && ['pl', 'br', 'es', 'en'].includes(explicitLang)) {
      params.delete('lang');
      const qs = params.toString();
      window.location.replace(`/${explicitLang}/${qs ? `?${qs}` : ''}${window.location.hash}`);
      return;
    }

    try {
      const manual = localStorage.getItem('user_lang_manual') as Language;
      if (manual && ['pl', 'br', 'es', 'en'].includes(manual)) {
        window.location.replace(`/${manual}/${window.location.search}${window.location.hash}`);
        return;
      }
    } catch {}

    let cancelled = false;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 1200);

    fetch(GEO_API_URL, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled) return;
        const country = typeof data?.country === 'string' ? data.country : '';
        const targetLang = country ? countryToLang(country) : detectLocaleFallback();
        window.location.replace(`/${targetLang}/${window.location.search}${window.location.hash}`);
      })
      .catch(() => {
        if (cancelled) return;
        const targetLang = detectLocaleFallback();
        window.location.replace(`/${targetLang}/${window.location.search}${window.location.hash}`);
      })
      .finally(() => window.clearTimeout(timeoutId));

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  // Ensure signature deep dark-blue background
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.body.style.backgroundColor = '#090d16';
  }, []);

  // Dynamic SEO metadata per language
  useEffect(() => {
    const seo = SEO_CONFIG[currentLang] || SEO_CONFIG.pl;
    document.title = seo.title;
    document.documentElement.lang = currentLang === 'br' ? 'pt-BR' : currentLang;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', seo.desc);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', seo.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', seo.desc);

    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute('content', seo.locale);
  }, [currentLang]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentLang(getInitialLanguage());
      setActiveSolution(getInitialSolution());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleLanguageChange = (lang: Language) => {
    setCurrentLang(lang);
    try {
      localStorage.setItem('user_lang', lang);
      localStorage.setItem('user_lang_manual', lang);
    } catch {}
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('lang');
      const qs = url.searchParams.toString();
      const targetUrl = `/${lang}/${qs ? `?${qs}` : ''}${url.hash}`;
      window.history.pushState({ lang, solution: activeSolution }, '', targetUrl);
    } catch {}
  };

  const handleOpenContact = (pkg?: string, price?: string) => {
    setSelectedPackage({
      packageName: pkg || 'Custom Inquiry',
      price: price || '',
    });
    setContactModalOpen(true);
  };

  const handleSelectSolution = (solutionId: SolutionId | null) => {
    setActiveSolution(solutionId);
    try {
      const url = new URL(window.location.href);
      if (solutionId) {
        url.searchParams.set('solution', solutionId);
      } else {
        url.searchParams.delete('solution');
      }
      window.history.pushState({ lang: currentLang, solution: solutionId }, '', url.toString());
    } catch {}
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-[#f1f5f9] antialiased">
      <CleanNavbar
        currentLang={currentLang}
        onLanguageChange={handleLanguageChange}
        onResetHome={activeSolution ? () => handleSelectSolution(null) : undefined}
      />

      <main>
        {activeSolution === 'alansm-booking' ? (
          <div className="pt-8 pb-16">
            <AlanSMBookingDetailView
              currentLang={currentLang}
              theme="dark"
              onBack={() => handleSelectSolution(null)}
            />
          </div>
        ) : (
          <>
            <CleanHero currentLang={currentLang} />
            <CleanComparison currentLang={currentLang} />
            <CleanHowItWorks currentLang={currentLang} />
            <CleanSegments currentLang={currentLang} />
            <CleanFeaturesTabs currentLang={currentLang} />
            <CleanPricing currentLang={currentLang} onOpenContact={handleOpenContact} />
            <CleanPortfolio currentLang={currentLang} />
            <CleanFaq currentLang={currentLang} />
          </>
        )}
      </main>

      <CleanFooter
        currentLang={currentLang}
        onLanguageChange={handleLanguageChange}
        onOpenLegal={(type) => setLegalModalType(type)}
        onOpenContact={handleOpenContact}
        onOpenProductDetails={() => handleSelectSolution('alansm-booking')}
      />

      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        initialPackage={selectedPackage}
        currentLang={currentLang}
        theme="dark"
      />

      <LegalModals
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
        currentLang={currentLang}
        theme="dark"
      />
    </div>
  );
}
