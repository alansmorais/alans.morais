import React, { useState, useEffect } from 'react';
import { Language, SolutionId, Theme } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { RoiCalculator } from './components/RoiCalculator';
import { SolutionsBento } from './components/SolutionsBento';
import { SegmentsSection } from './components/SegmentsSection';
import { ProjectWizard } from './components/ProjectWizard';
import { ClientSuccess } from './components/ClientSuccess';
import { ContactModal } from './components/ContactModal';
import { LegalModals } from './components/LegalModals';
import { Footer } from './components/Footer';
import { SolutionDetailView } from './components/SolutionDetailView';
import { AlanSMBookingDetailView } from './components/AlanSMBookingDetailView';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { FloatingContact } from './components/FloatingContact';
import { ReferralPage } from './components/ReferralPage';
import { BrazilLandingPage } from './components/BrazilLandingPage';

const GEO_API_URL = 'https://alansm-booking-api-production.alanpkmorais.workers.dev/geo';

const SPANISH_COUNTRIES = new Set([
  'ES', 'MX', 'AR', 'CO', 'CL', 'PE', 'VE', 'EC', 'GT', 'CU',
  'BO', 'DO', 'HN', 'PY', 'SV', 'NI', 'CR', 'PA', 'UY', 'PR'
]);

const BRAZIL_TIMEZONES = new Set([
  'America/Sao_Paulo', 'America/Fortaleza', 'America/Recife', 'America/Bahia',
  'America/Belem', 'America/Manaus', 'America/Cuiaba', 'America/Campo_Grande',
  'America/Porto_Velho', 'America/Boa_Vista', 'America/Rio_Branco', 'America/Maceio',
  'America/Araguaina', 'America/Noronha', 'America/Santarem', 'Brazil/East',
  'Brazil/West', 'Brazil/Acre', 'Brazil/DeNoronha'
]);

const SPANISH_TIMEZONE_PREFIXES = [
  'Europe/Madrid', 'Atlantic/Canary', 'America/Mexico_City', 'America/Bogota',
  'America/Lima', 'America/Santiago', 'America/Argentina/', 'America/Buenos_Aires',
  'America/Caracas', 'America/Montevideo', 'America/Asuncion', 'America/La_Paz',
  'America/Guayaquil', 'America/Havana', 'America/Santo_Domingo', 'America/Guatemala',
  'America/Costa_Rica', 'America/Panama', 'America/El_Salvador', 'America/Managua',
  'America/Tegucigalpa'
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
    if (SPANISH_TIMEZONE_PREFIXES.some(p => tz === p || tz.startsWith(p))) return 'es';
  } catch {}
  try {
    const langs = Array.isArray(navigator.languages) && navigator.languages.length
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

// Helper to detect if user explicitly requested the standalone Brazilian campaign page (?route=br)
const isBrazilRoute = (): boolean => {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    return params.get('route') === 'br';
  }
  return false;
};

// Helper to determine initial language from URL folder (/pl, /br, /es, /en), query param, or saved choice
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
    } catch (e) {
      console.warn('localStorage is blocked or unavailable:', e);
    }

    return detectLocaleFallback();
  }
  return 'pl';
};

// Helper to determine initial solution from URL
const getInitialSolution = (): SolutionId | null => {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const solutionParam = params.get('solution');
    if (
      solutionParam === 'alansm-booking' ||
      solutionParam === 'website' ||
      solutionParam === 'booking' ||
      solutionParam === 'deliveryhub' ||
      solutionParam === 'restaurant' ||
      solutionParam === 'tracking' ||
      solutionParam === 'crm' ||
      solutionParam === 'referral'
    ) {
      return solutionParam;
    }
  }
  return null;
};

// Language-specific dynamic SEO titles and meta tags
const SEO_CONFIG: Record<Language, {
  title: string;
  desc: string;
  locale: string;
  canonical: string;
  ogTitle: string;
  ogDesc: string;
}> = {
  pl: {
    title: 'ASM Solutions | Automatyzacja Biznesu, Systemy Rezerwacji i DeliveryHub Kraków',
    desc: 'ASM Solutions tworzy niezależne systemy rezerwacji online, platformy zamówień DeliveryHub bez prowizji (0%), integracje CRM i automatyzacje dla firm.',
    locale: 'pl_PL',
    canonical: 'https://alansmsolutions.com/pl/',
    ogTitle: 'ASM Solutions | Automatyzacja Biznesu i Systemy Cyfrowe',
    ogDesc: 'Zaoszczędź 20% prowizji. Niezależne systemy rezerwacji wizyt, platformy zamówień gastronomicznych bez pośredników i procesy CRM.'
  },
  en: {
    title: 'ASM Solutions | Business Automation, Booking Systems & DeliveryHub Platforms',
    desc: 'ASM Solutions builds independent online booking calendars, 0% commission DeliveryHub food ordering systems, CRM workflows, and digital solutions.',
    locale: 'en_US',
    canonical: 'https://alansmsolutions.com/en/',
    ogTitle: 'ASM Solutions | Business Automation & Digital Engineering',
    ogDesc: 'Save 20% in marketplace fees. Custom online booking systems, direct food ordering without third parties, and automated CRM pipelines.'
  },
  br: {
    title: 'ASM Solutions | Automação Comercial, Sistemas de Agendamento e DeliveryHub',
    desc: 'ASM Solutions cria sistemas próprios de agendamento online, plataformas DeliveryHub sem comissões (taxa 0%), integrações CRM e automações para negócios.',
    locale: 'pt_BR',
    canonical: 'https://alansmsolutions.com/br/',
    ogTitle: 'ASM Solutions | Automação e Sistemas Digitais',
    ogDesc: 'Economize até 20% em taxas de marketplaces. Sistemas próprios de agendamento, plataformas de delivery direto e automação de processos.'
  },
  es: {
    title: 'ASM Solutions | Automatización de Negocios, Sistemas de Reservas y DeliveryHub',
    desc: 'ASM Solutions desarrolla sistemas privados de reservas online, plataformas de pedidos DeliveryHub sin comisiones (0%), CRM y automatizaciones empresariales.',
    locale: 'es_ES',
    canonical: 'https://alansmsolutions.com/es/',
    ogTitle: 'ASM Solutions | Automatización y Sistemas Digitales',
    ogDesc: 'Ahorre el 20% en comisiones de plataformas intermediarias. Sistemas propios de reservas, pedidos a domicilio directos y automatización CRM.'
  }
};

export default function App() {
  const [isBrRoute, setIsBrRoute] = useState<boolean>(isBrazilRoute);
  const [currentLang, setCurrentLang] = useState<Language>(getInitialLanguage);
  const [activeSolution, setActiveSolution] = useState<SolutionId | null>(getInitialSolution);

  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const savedTheme = localStorage.getItem('user_theme') as Theme;
      return savedTheme && ['dark', 'light'].includes(savedTheme) ? savedTheme : 'dark';
    } catch (e) {
      console.warn('localStorage is blocked or unavailable:', e);
      return 'dark';
    }
  });

  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<{ packageName: string; price: string } | null>(null);
  const [legalModalType, setLegalModalType] = useState<'terms' | 'privacy' | null>(null);

  const [zohoEnabled, setZohoEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('zoho_enabled');
      return saved === 'true'; // Default to false (hidden from client)
    } catch (e) {
      return false;
    }
  });
  const [discountEnabled, setDiscountEnabled] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('global_discount_enabled');
      return saved !== 'false'; // Default to true (as it was before)
    } catch (e) {
      return true;
    }
  });
  const [adminDashboardOpen, setAdminDashboardOpen] = useState(false);

  // Automatic geo-location folder redirect on root (/) — never interrupts explicit /pl, /br, /es, /en visits or crawlers
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const path = window.location.pathname;
    if (path !== '/' && path !== '/index.html') return;

    const params = new URLSearchParams(window.location.search);
    if (params.has('route') || params.has('solution')) return;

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
      .then(res => (res.ok ? res.json() : null))
      .then(data => {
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
  
  // Sync discount to storage
  useEffect(() => {
    try {
      localStorage.setItem('global_discount_enabled', String(discountEnabled));
    } catch (e) {
      console.warn('localStorage is blocked or unavailable:', e);
    }
  }, [discountEnabled]);

  // Dynamically load/unload Zoho SalesIQ based on admin toggle
  useEffect(() => {
    try {
      localStorage.setItem('zoho_enabled', String(zohoEnabled));
    } catch (e) {
      console.warn('localStorage is blocked or unavailable:', e);
    }
    if (zohoEnabled) {
      if (typeof window !== 'undefined') {
        const existing = document.getElementById('zoho-salesiq-script');
        if (!existing) {
          const script = document.createElement('script');
          script.id = 'zoho-salesiq-script';
          script.type = 'text/javascript';
          script.innerHTML = `
            var $zoho=$zoho || {};$zoho.salesiq=$zoho.salesiq||{widgetstatus:"show",values:{},ready:function(){}};
            var d=document;s=d.createElement("script");s.type="text/javascript";s.id="zsiqscript";s.defer=true;
            s.src="https://salesiq.zoho.eu/widget";t=d.getElementsByTagName("script")[0];t.parentNode.insertBefore(s,t);
          `;
          document.body.appendChild(script);
        } else {
          const $zoho = (window as any).$zoho;
          if ($zoho && $zoho.salesiq && typeof $zoho.salesiq.show === 'function') {
            $zoho.salesiq.show();
          }
        }
      }
    } else {
      if (typeof window !== 'undefined') {
        const $zoho = (window as any).$zoho;
        if ($zoho && $zoho.salesiq && typeof $zoho.salesiq.hide === 'function') {
          $zoho.salesiq.hide();
        }
        const script = document.getElementById('zoho-salesiq-script');
        if (script) script.remove();
        const zsiq = document.getElementById('zsiqscript');
        if (zsiq) zsiq.remove();
        const floatWidget = document.getElementById('zsiq_float');
        if (floatWidget) floatWidget.remove();
      }
    }
  }, [zohoEnabled]);

  // Synchronize dynamic SEO meta tags whenever language, active project or active solution changes
  useEffect(() => {
    let title = '';
    let desc = '';
    const seo = SEO_CONFIG[currentLang] || SEO_CONFIG.pl;

    if (activeSolution) {
      const solutionNames: Record<string, Record<Language, { title: string; desc: string }>> = {
        'alansm-booking': {
          pl: { title: 'AlanSM Booking — System Rezerwacji Online i Zarządzania Firmą | AlanSM Solutions', desc: 'Rozpocznij 7-dniowy bezpłatny okres próbny AlanSM Booking. Rezerwacje online dla klientów, zarządzanie usługami i specjalistami, godziny dostępności, panel administracyjny i publiczna strona firmy.' },
          en: { title: 'AlanSM Booking — Online Booking & Business Management System | AlanSM Solutions', desc: 'Start your 7-day free trial of AlanSM Booking. Online booking for clients, services and professionals management, working hours, admin dashboard, and personalized public booking page.' },
          br: { title: 'AlanSM Booking — Sistema de Agendamento Online e Gestão de Empresas | AlanSM Solutions', desc: 'Comece seu teste grátis de 7 dias do AlanSM Booking. Agendamento online para clientes, gestão de serviços e profissionais, horários e disponibilidade, painel administrativo e página pública personalizada.' },
          es: { title: 'AlanSM Booking — Sistema de Reservas Online y Gestión de Empresas | AlanSM Solutions', desc: 'Comienza tu prueba gratuita de 7 días de AlanSM Booking. Reservas online para clientes, gestión de servicios y profesionales, horarios y disponibilidad, panel administrativo y página pública personalizada.' }
        },
        'website': {
          pl: { title: 'Strony i Portale Biznesowe | ASM Solutions', desc: 'Szybkie strony internetowe, landing page oraz profesjonalne panele klienta o bezkompromisowej szybkości i integracji.' },
          en: { title: 'Business Websites & Portals | ASM Solutions', desc: 'Bespoke high-performance websites, landing pages, and interactive client portals.' },
          br: { title: 'Páginas e Portais de Negócios | ASM Solutions', desc: 'Sites corporativos sob medida, landing pages otimizadas e portais de clientes dinâmicos de carregamento instantâneo.' },
          es: { title: 'Páginas y Portales de Negocios | ASM Solutions', desc: 'Páginas web profesionales a medida, landing pages de alta conversión y portales de clientes integrados.' }
        },
        'booking': {
          pl: { title: 'Prywatny System Rezerwacji | ASM Solutions', desc: 'Dedykowane systemy rezerwacji i kalendarze online bez prowizji pośredników. Pełna automatyzacja i kontrola terminów.' },
          en: { title: 'Private Booking Systems | ASM Solutions', desc: 'Bespoke direct online booking systems and calendars with zero commission fees. Fully automated client scheduling and notifications.' },
          br: { title: 'Sistema Privado de Reservas | ASM Solutions', desc: 'Sistemas próprios de agendamento online e calendários integrados sem comissões de terceiros. Automatize seus horários.' },
          es: { title: 'Sistema Privado de Reservas | ASM Solutions', desc: 'Sistemas propios de reservas online y agendas interactivas sin comisiones de intermediarios. Automatización y control total.' }
        },
        'deliveryhub': {
          pl: { title: 'Platforma DeliveryHub | ASM Solutions', desc: 'Własny system zamówień online i logistyki dostaw bez prowizji portali pośredniczących.' },
          en: { title: 'DeliveryHub Platform | ASM Solutions', desc: 'Your own direct online ordering system and delivery dispatch workflow with zero marketplace commissions.' },
          br: { title: 'Plataforma DeliveryHub | ASM Solutions', desc: 'Sistema próprio de pedidos online e gestão de entregas locais sem tarifas por pedido.' },
          es: { title: 'Plataforma DeliveryHub | ASM Solutions', desc: 'Plataforma propia de pedidos directos a domicilio y despacho de entregas sin comisiones.' }
        },
        'restaurant': {
          pl: { title: 'Systemy dla Gastronomii | ASM Solutions', desc: 'Wielofunkcyjne systemy restauracyjne: cyfrowe menu, zamówienia stolikowe, baza klientów i bezpośrednie płatności.' },
          en: { title: 'Restaurant Systems | ASM Solutions', desc: 'Complete digital ecosystem for restaurants: digital menus, table-side ordering, guest retention, and direct checkouts.' },
          br: { title: 'Sistemas para Restaurantes | ASM Solutions', desc: 'Sistemas completos para alimentação: cardápio QR code, pedidos em mesa, base de clientes própria e pagamentos diretos.' },
          es: { title: 'Sistemas para Restauración | ASM Solutions', desc: 'Sistemas digitales para el sector gastronómico: menú interactivo QR, comandas de mesa, fidelización directa de clientes y pagos directos.' }
        }
      };
      const solSeo = solutionNames[activeSolution]?.[currentLang] || solutionNames[activeSolution]?.pl;
      if (solSeo) {
        title = solSeo.title;
        desc = solSeo.desc;
      } else {
        title = seo.title;
        desc = seo.desc;
      }
    } else {
      title = seo.title;
      desc = seo.desc;
    }

    document.title = title;
    document.documentElement.lang = currentLang === 'br' ? 'pt-BR' : currentLang;

    // Update Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', desc);
    }

    // Update OpenGraph tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', activeSolution ? title : seo.ogTitle);

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', activeSolution ? desc : seo.ogDesc);

    let ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) ogLocale.setAttribute('content', seo.locale);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      const url = new URL(window.location.href);
      canonical.setAttribute('href', url.origin + url.pathname + url.search);
    }
  }, [currentLang, activeSolution]);

  // Synchronize URL query/path and back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setIsBrRoute(isBrazilRoute());
      setCurrentLang(getInitialLanguage());
      setActiveSolution(getInitialSolution());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('user_theme', theme);
    } catch (e) {
      console.warn('localStorage is blocked or unavailable:', e);
    }
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.style.backgroundColor = '#090d16';
    } else {
      document.documentElement.classList.remove('dark');
      document.body.style.backgroundColor = '#f8fafc';
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenContact = (pkg?: string, price?: string) => {
    const packageNamesPl: Record<string, string> = {
      light_booking: 'Prywatny System Rezerwacji',
      deliveryhub: 'Platforma DeliveryHub dla Gastronomii',
      automation: 'Architektura i Automatyzacja Procesów',
      website: 'Strona WWW / Portal Biznesowy',
      enterprise_crm: 'Enterprise CRM & Salesforce',
      offer: 'Konsultacja Wdrożeniowa',
      landing_page: 'Prestiżowy Landing Page (Strony i Portale)',
      business_website: 'Pełna Strona Biznesowa (Strony i Portale)',
      enterprise_portal: 'Portal Klienta / Dedykowana Aplikacja'
    };

    setSelectedPackage({
      packageName: pkg ? (packageNamesPl[pkg] || pkg) : 'Zapytanie ogólne',
      price: price || ''
    });
    setContactModalOpen(true);
  };

  const handleSelectSolution = (solutionId: SolutionId | null) => {
    setActiveSolution(solutionId);
    try {
      const url = new URL(window.location.href);
      if (solutionId) {
        url.searchParams.set('solution', solutionId);
        url.searchParams.delete('project');
      } else {
        url.searchParams.delete('solution');
      }
      window.history.pushState({ lang: currentLang, project: null, solution: solutionId }, '', url.toString());
    } catch (e) {
      console.error(e);
    }
  };

  const handleLanguageChange = (lang: Language) => {
    setCurrentLang(lang);
    try {
      localStorage.setItem('user_lang', lang);
      localStorage.setItem('user_lang_manual', lang);
    } catch (e) {
      console.warn('localStorage is blocked or unavailable:', e);
    }

    // Update browser URL cleanly to /pl/, /br/, /es/, /en/ without reloading
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('lang');
      const qs = url.searchParams.toString();
      const targetUrl = `/${lang}/${qs ? `?${qs}` : ''}${url.hash}`;
      window.history.pushState({ lang, project: null, solution: activeSolution }, '', targetUrl);
    } catch (e) {
      console.error(e);
    }
  };

  const isDark = theme === 'dark';

  // If visiting the dedicated Brazilian landing page (/br/)
  if (isBrRoute) {
    return (
      <BrazilLandingPage 
        theme={theme} 
        onNavigateHome={() => {
          try {
            window.history.pushState({}, '', '/');
          } catch (e) {}
          setIsBrRoute(false);
        }}
      />
    );
  }

  return (
    <div className={`min-h-screen font-sans antialiased transition-colors duration-200 ${
      isDark ? 'bg-[#090d16] text-[#f1f5f9]' : 'bg-[#f8fafc] text-slate-900'
    }`}>
      {/* Navbar with Theme Toggle, LinkedIn, and Polish default */}
      <Navbar 
        currentLang={currentLang} 
        onLanguageChange={handleLanguageChange} 
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenContact={handleOpenContact} 
        onOpenAdmin={() => setAdminDashboardOpen(true)}
        activeSolution={activeSolution}
        onSelectSolution={handleSelectSolution}
      />

      {/* Main Content */}
      <main className="space-y-6 md:space-y-8 pt-20 sm:pt-22 pb-8">
        {activeSolution === 'alansm-booking' ? (
          <AlanSMBookingDetailView
            currentLang={currentLang}
            theme={theme}
            onBack={() => handleSelectSolution(null)}
          />
        ) : activeSolution === 'referral' ? (
          <ReferralPage 
            currentLang={currentLang}
            theme={theme}
            onBack={() => handleSelectSolution(null)}
            onOpenContact={handleOpenContact}
          />
        ) : activeSolution ? (
          <SolutionDetailView 
            solutionId={activeSolution as any}
            currentLang={currentLang}
            theme={theme}
            onBack={() => handleSelectSolution(null)}
            onOpenContact={handleOpenContact}
            discountEnabled={discountEnabled}
          />
        ) : (
          <>
            <Hero 
              currentLang={currentLang}
              theme={theme}
              onOpenContact={handleOpenContact}
            />

            <RoiCalculator 
              currentLang={currentLang}
              theme={theme}
              onOpenContact={handleOpenContact}
            />

            <SolutionsBento 
              currentLang={currentLang}
              theme={theme}
              onOpenContact={handleOpenContact}
              onSelectSolution={handleSelectSolution}
            />

            <SegmentsSection 
              currentLang={currentLang}
              theme={theme}
            />

            <ProjectWizard 
              currentLang={currentLang}
              theme={theme}
              onOpenContact={handleOpenContact}
            />

            <ClientSuccess 
              currentLang={currentLang}
              theme={theme}
            />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer 
        currentLang={currentLang} 
        theme={theme}
        onOpenLegal={(type) => setLegalModalType(type)}
        onOpenContact={handleOpenContact} 
      />

      {/* Contact & Consultation Modal */}
      <ContactModal 
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        initialPackage={selectedPackage}
        currentLang={currentLang}
        theme={theme}
      />

      {/* Legal & Privacy Modals */}
      <LegalModals 
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
        currentLang={currentLang}
        theme={theme}
      />

      {/* Admin Dashboard Console Modal */}
      <AdminDashboardModal 
        isOpen={adminDashboardOpen}
        onClose={() => setAdminDashboardOpen(false)}
        theme={theme}
        currentLang={currentLang}
        zohoEnabled={zohoEnabled}
        onToggleZoho={setZohoEnabled}
        discountEnabled={discountEnabled}
        onToggleDiscount={setDiscountEnabled}
      />

      {/* Floating Action Menu for WhatsApp/Chat */}
      <FloatingContact 
        theme={theme}
        currentLang={currentLang}
        onOpenContact={handleOpenContact}
        zohoEnabled={zohoEnabled}
      />
    </div>
  );
}
