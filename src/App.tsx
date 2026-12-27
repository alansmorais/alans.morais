import React, { useState, useEffect } from 'react';
import { Language, SolutionId } from './types';
import { BookeiLanguage } from './data/cleanLandingData';
import { CITY_SEO_DATA, CitySeoKey, getCityFromPath } from './data/citySeoData';
import { CleanNavbar } from './components/clean/CleanNavbar';
import { CleanHero } from './components/clean/CleanHero';
import { CleanComparison } from './components/clean/CleanComparison';
import { CleanHowItWorks } from './components/clean/CleanHowItWorks';
import { CleanSegments } from './components/clean/CleanSegments';
import { CleanFeaturesTabs } from './components/clean/CleanFeaturesTabs';
import { CleanPricing } from './components/clean/CleanPricing';
import { CleanPortfolio } from './components/clean/CleanPortfolio';
import { CleanFaq } from './components/clean/CleanFaq';
import { CleanLocalCoverage } from './components/clean/CleanLocalCoverage';
import { CleanFooter } from './components/clean/CleanFooter';
import { ClinicsLandingPage } from './components/clean/ClinicsLandingPage';
import { CompetitorComparePage } from './components/clean/CompetitorComparePage';
import { COMPETITOR_PAGES, CompetitorKey, getCompetitorFromPath } from './data/competitorCompareData';
import { AlanSMBookingDetailView } from './components/AlanSMBookingDetailView';
import { ContactModal } from './components/ContactModal';
import { LegalModals } from './components/LegalModals';
import { FloatingContact } from './components/FloatingContact';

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

const SUPPORTED_LANGS: BookeiLanguage[] = ['pl', 'br', 'no', 'es', 'en'];

function countryToLang(countryCode: string): BookeiLanguage {
  const code = String(countryCode || '').trim().toUpperCase();
  if (code === 'PL') return 'pl';
  if (code === 'BR' || code === 'PT') return 'br';
  if (code === 'NO') return 'no';
  if (SPANISH_COUNTRIES.has(code)) return 'es';
  return 'en';
}

function detectLocaleFallback(): BookeiLanguage {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (tz === 'Europe/Warsaw') return 'pl';
    if (tz === 'Europe/Oslo') return 'no';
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
      if (l.startsWith('nb') || l.startsWith('nn') || l.startsWith('no')) return 'no';
      if (l.startsWith('es')) return 'es';
      if (l.startsWith('en')) return 'en';
    }
  } catch {}
  return 'en';
}

function getLangFromPath(pathname: string): BookeiLanguage | null {
  const path = String(pathname || '').toLowerCase();
  if (path === '/pl' || path.startsWith('/pl/')) return 'pl';
  if (path === '/br' || path.startsWith('/br/') || path === '/pt' || path.startsWith('/pt/')) return 'br';
  if (path === '/no' || path.startsWith('/no/') || path === '/nb' || path.startsWith('/nb/')) return 'no';
  if (path === '/es' || path.startsWith('/es/')) return 'es';
  if (path === '/en' || path.startsWith('/en/')) return 'en';
  return null;
}

const getInitialCompetitor = (): CompetitorKey | null => {
  if (typeof window !== 'undefined') {
    return getCompetitorFromPath(window.location.pathname);
  }
  return null;
};

const getIsClinicsRoute = (): boolean => {
  if (typeof window !== 'undefined') {
    return /^\/en\/clinics\/?$/i.test(window.location.pathname);
  }
  return false;
};

const getInitialCity = (): CitySeoKey | null => {
  if (typeof window !== 'undefined') {
    return getCityFromPath(window.location.pathname);
  }
  return null;
};

const getInitialLanguage = (): BookeiLanguage => {
  if (typeof window !== 'undefined') {
    const cityKey = getCityFromPath(window.location.pathname);
    if (cityKey) return CITY_SEO_DATA[cityKey].lang;

    const fromPath = getLangFromPath(window.location.pathname);
    if (fromPath) return fromPath;

    const params = new URLSearchParams(window.location.search);
    const langParam = (params.get('lang') || '').toLowerCase() as BookeiLanguage;
    if (langParam && SUPPORTED_LANGS.includes(langParam)) {
      return langParam;
    }

    try {
      const saved = (localStorage.getItem('user_lang_manual') || localStorage.getItem('user_lang')) as BookeiLanguage;
      if (saved && SUPPORTED_LANGS.includes(saved)) {
        return saved;
      }
    } catch {}

    return detectLocaleFallback();
  }
  return 'br';
};

const getInitialSolution = (): SolutionId | null => {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('solution') === 'alansm-booking') return 'alansm-booking';
  }
  return null;
};

const SEO_CONFIG: Record<
  BookeiLanguage,
  { title: string; desc: string; locale: string; htmlLang: string; canonical: string }
> = {
  pl: {
    title: 'Bookei | System Rezerwacji Online dla Firm — 0% Prowizji, 7 Dni Za Darmo | Kraków & Polska',
    desc: 'Bookei: własna strona rezerwacji online, grafik tygodniowy i panel firmy z 0% prowizji. Testuj 7 dni za darmo bez karty — Solo od 20 zł/mies. przez BLIK, Studio (3–5 specjalistów) 99 zł/mies.',
    locale: 'pl_PL',
    htmlLang: 'pl',
    canonical: 'https://bookei.app.br/pl/',
  },
  br: {
    title: 'Bookei | Sistema de Agendamento Online — 0% Comissão, 7 Dias Grátis | São Sebastião SP & Brasil',
    desc: 'Bookei: página própria de agendamento online, agenda semanal e painel completo com 0% de comissão. Teste 7 dias grátis sem cartão — Solo a partir de R$ 20/mês via Pix automático, Studio (3–5 profissionais) R$ 150/mês.',
    locale: 'pt_BR',
    htmlLang: 'pt-BR',
    canonical: 'https://bookei.app.br/br/',
  },
  no: {
    title: 'Bookei | Online Bookingsystem i Oslo & Norge — 0% Provisjon, 7 Dager Gratis',
    desc: 'Bookei: din egen bookingside, ukeskalender og kunderegister med 0% provisjon. Prøv 7 dager gratis uten bankkort — Solo 99 kr/mnd, Studio (3–5 spesialister) 299 kr/mnd.',
    locale: 'nb_NO',
    htmlLang: 'nb-NO',
    canonical: 'https://bookei.app.br/no/',
  },
  es: {
    title: 'Bookei | Sistema de Reservas Online — 0% Comisión, 7 Días Gratis',
    desc: 'Bookei: tu propia página de reservas online, agenda semanal y gestión de equipo con 0% de comisión. Prueba 7 días gratis sin tarjeta — Solo €9/mes, Studio (3 a 5 profesionales) €25/mes.',
    locale: 'es_ES',
    htmlLang: 'es',
    canonical: 'https://bookei.app.br/es/',
  },
  en: {
    title: 'Bookei | Online Booking System Worldwide — 0% Commission, 7 Days Free',
    desc: 'Bookei by AlanSM Solutions: branded online booking page, weekly team calendar, and client dashboard with 0% booking commission. Start your 7-day free trial — Solo $9/mo, Studio (3–5 pros) $27/mo.',
    locale: 'en_US',
    htmlLang: 'en',
    canonical: 'https://bookei.app.br/en/',
  },
};

export default function App() {
  const [activeCompetitor, setActiveCompetitor] = useState<CompetitorKey | null>(getInitialCompetitor);
  const [isClinicsRoute, setIsClinicsRoute] = useState<boolean>(getIsClinicsRoute);
  const [activeCity, setActiveCity] = useState<CitySeoKey | null>(getInitialCity);
  const [currentLang, setCurrentLang] = useState<BookeiLanguage>(getInitialLanguage);
  const [activeSolution, setActiveSolution] = useState<SolutionId | null>(getInitialSolution);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<{ packageName: string; price: string } | null>(null);
  const [legalModalType, setLegalModalType] = useState<'terms' | 'privacy' | null>(null);

  // Automatic geo-location folder redirect on root (/) — never redirects crawlers
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const path = window.location.pathname;
    if (path !== '/' && path !== '/index.html') return;

    const params = new URLSearchParams(window.location.search);
    if (params.has('solution')) return;

    const ua = navigator.userAgent || '';
    if (/bot|crawl|spider|slurp|facebookexternalhit|linkedinbot|whatsapp|preview/i.test(ua)) return;

    const explicitLang = (params.get('lang') || '').toLowerCase() as BookeiLanguage;
    if (explicitLang && SUPPORTED_LANGS.includes(explicitLang)) {
      params.delete('lang');
      const qs = params.toString();
      window.location.replace(`/${explicitLang}/${qs ? `?${qs}` : ''}${window.location.hash}`);
      return;
    }

    try {
      const manual = localStorage.getItem('user_lang_manual') as BookeiLanguage;
      if (manual && SUPPORTED_LANGS.includes(manual)) {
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

  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.body.style.backgroundColor = '#090d16';
    if (typeof window !== 'undefined' && /\/pricing\/?$/i.test(window.location.pathname)) {
      window.setTimeout(() => {
        document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    }
  }, []);

  useEffect(() => {
    const clinicsSeo = {
      title: 'Bookei for Clinics | Online Booking for Physio, Osteo, Chiro & Wellness — 0% Commission',
      desc: 'Online booking built for multi-practitioner clinics (3–15 staff): pre-visit intake & consent forms, private session notes, reminders, cancellation cutoffs, and waitlist. Studio $27/mo, Clinic $79/mo.',
      locale: 'en_GB',
      htmlLang: 'en',
      canonical: 'https://bookei.app.br/en/clinics/',
    };
    const competitorConfig = activeCompetitor ? COMPETITOR_PAGES[activeCompetitor] : null;
    const seo = competitorConfig
      ? {
          title: competitorConfig.title,
          desc: competitorConfig.desc,
          locale: 'en_GB',
          htmlLang: 'en',
          canonical: competitorConfig.canonical,
        }
      : isClinicsRoute
        ? clinicsSeo
        : activeCity
          ? CITY_SEO_DATA[activeCity].seo
          : (SEO_CONFIG[currentLang] || SEO_CONFIG.en);
    document.title = seo.title;
    document.documentElement.lang = seo.htmlLang;

    const metaTitle = document.querySelector('meta[name="title"]');
    if (metaTitle) metaTitle.setAttribute('content', seo.title);

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', seo.desc);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', seo.canonical);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', seo.canonical);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', seo.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', seo.desc);

    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute('content', seo.locale);

    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', seo.title);

    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', seo.desc);
  }, [currentLang, activeCity, isClinicsRoute, activeCompetitor]);

  useEffect(() => {
    const handlePopState = () => {
      setActiveCompetitor(getInitialCompetitor());
      setIsClinicsRoute(getIsClinicsRoute());
      setActiveCity(getInitialCity());
      setCurrentLang(getInitialLanguage());
      setActiveSolution(getInitialSolution());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleLanguageChange = (lang: BookeiLanguage) => {
    setActiveCompetitor(null);
    setIsClinicsRoute(false);
    setActiveCity(null);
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

  const modalLang: Language = currentLang === 'no' ? 'en' : currentLang;
  const activeCityConfig = activeCity ? CITY_SEO_DATA[activeCity] : null;

  return (
    <div className="min-h-screen bg-[#090d16] text-[#f1f5f9] antialiased">
      <CleanNavbar
        currentLang={currentLang}
        onLanguageChange={handleLanguageChange}
        onResetHome={activeSolution ? () => handleSelectSolution(null) : undefined}
      />

      <main>
        {activeCompetitor ? (
          <CompetitorComparePage
            competitor={COMPETITOR_PAGES[activeCompetitor]}
            onOpenContact={handleOpenContact}
          />
        ) : isClinicsRoute ? (
          <ClinicsLandingPage onOpenContact={handleOpenContact} />
        ) : activeSolution === 'alansm-booking' ? (
          <div className="pt-8 pb-16">
            <AlanSMBookingDetailView
              currentLang={modalLang}
              theme="dark"
              onBack={() => handleSelectSolution(null)}
            />
          </div>
        ) : (
          <>
            <CleanHero currentLang={currentLang} heroOverride={activeCityConfig?.hero} />
            <CleanComparison currentLang={currentLang} />
            <CleanHowItWorks currentLang={currentLang} />
            <CleanSegments currentLang={currentLang} />
            <CleanFeaturesTabs currentLang={currentLang} />
            <CleanPricing currentLang={currentLang} onOpenContact={handleOpenContact} />
            <CleanPortfolio currentLang={currentLang} />
            <CleanFaq currentLang={currentLang} />
            {activeCityConfig && <CleanLocalCoverage city={activeCityConfig} />}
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
        currentLang={modalLang}
        theme="dark"
      />

      <LegalModals
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
        currentLang={modalLang}
        theme="dark"
      />

      <FloatingContact
        theme="dark"
        currentLang={currentLang}
        onOpenContact={handleOpenContact}
        zohoEnabled={false}
      />
    </div>
  );
}
