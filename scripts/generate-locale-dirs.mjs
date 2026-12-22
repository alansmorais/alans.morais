import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(import.meta.dirname, '..', 'dist');
const ROOT_HTML_PATH = path.join(DIST_DIR, 'index.html');
const SITE_URL = 'https://bookei.app.br';

const ORGANIZATION_SCHEMA = {
  '@type': 'Organization',
  '@id': 'https://alansmsolutions.com/#organization',
  name: 'AlanSM Solutions',
  url: 'https://alansmsolutions.com/',
  logo: `${SITE_URL}/images/bookei-logo.png`,
  email: 'kontakt@alansmsolutions.com',
  founder: {
    '@type': 'Person',
    name: 'Alan da Silva Morais',
    sameAs: [
      'https://www.linkedin.com/in/alandasm',
      'https://www.instagram.com/alanmoraissss/',
      'https://www.facebook.com/alankmorais',
    ],
  },
  address: [
    {
      '@type': 'PostalAddress',
      streetAddress: 'Alameda Santana - Pontal da Cruz',
      addressLocality: 'São Sebastião',
      addressRegion: 'SP',
      postalCode: '11600-000',
      addressCountry: 'BR',
    },
    {
      '@type': 'PostalAddress',
      streetAddress: 'Gaj, gmina Mogilany',
      addressLocality: 'Kraków / Mogilany',
      addressRegion: 'Małopolska',
      postalCode: '32-031',
      addressCountry: 'PL',
    },
  ],
  areaServed: [
    { '@type': 'City', name: 'São Sebastião', addressRegion: 'SP', addressCountry: 'BR' },
    { '@type': 'City', name: 'Kraków', addressRegion: 'Małopolska', addressCountry: 'PL' },
    { '@type': 'City', name: 'Oslo', addressCountry: 'NO' },
    'BR',
    'PL',
    'NO',
    'ES',
    'PT',
    'US',
    'GB',
    'EU',
  ],
};

const LOCALES = {
  br: {
    htmlLang: 'pt-BR',
    ogLocale: 'pt_BR',
    altLocales: ['pl_PL', 'nb_NO', 'es_ES', 'en_US'],
    canonical: `${SITE_URL}/br/`,
    appUrl: 'https://alansmsolutions.com/bookei/?register=1',
    title: 'Bookei | Sistema de Agendamento Online — 0% Comissão, 7 Dias Grátis',
    desc: 'Bookei: página própria de agendamento online, agenda semanal e painel completo com 0% de comissão. Teste 7 dias grátis sem cartão — Solo a partir de R$ 20/mês via Pix automático (Asaas), Studio (3 a 5 profissionais) R$ 150/mês. Atendendo São Sebastião - SP, Litoral Norte e todo o Brasil.',
    keywords: 'Bookei, sistema de agendamento online, agenda online barbearia, agendamento salão de beleza, clínica de estética agendamento, link de agendamento whatsapp, agendamento sem comissão Pix Asaas, Pontal da Cruz, São Sebastião SP, Ilhabela, Litoral Norte SP, Brasil',
    imageAlt: 'Bookei — agenda semanal e painel de agendamento online para salões e barbearias',
    currency: 'BRL',
    soloOffer: { name: 'Bookei Solo (1 profissional — oferta fundadora)', price: '20.00', desc: '7 dias grátis sem cartão. Oferta fundadora R$ 20/mês (valor regular R$ 29/mês) via Pix automático (Asaas), 0% de comissão.' },
    studioOffer: { name: 'Bookei Studio (3 a 5 profissionais)', price: '150.00', desc: 'Até 5 profissionais com agendas independentes, gestão de equipe e página pública personalizada. 0% de comissão.' },
    h1: 'Bookei — Agenda cheia, menos faltas. Você só atende.',
    noscriptSummary: 'Sistema de agendamento online para barbearias, salões de beleza, clínicas e autônomos em São Sebastião - SP, Litoral Norte e todo o Brasil. 7 dias grátis sem cartão e 0% de comissão. Plano Solo R$ 20/mês via Pix automático (Asaas) e Plano Studio (3 a 5 profissionais) R$ 150/mês.',
    ctaLabel: 'Testar Bookei 7 dias grátis',
    faqs: [
      {
        q: 'Como funciona o teste grátis de 7 dias do Bookei?',
        a: 'Você cria sua conta em poucos minutos sem cartão de crédito e usa todos os recursos por 7 dias completos: página pública de agendamento, agenda semanal e painel administrativo.',
      },
      {
        q: 'Quanto custa o Bookei após os 7 dias grátis?',
        a: 'O plano Solo custa R$ 20/mês na oferta fundadora para os 10 primeiros clientes (regular R$ 29/mês) e o plano Studio para 3 a 5 profissionais custa R$ 150/mês, via Pix automático (Asaas) e com 0% de comissão.',
      },
      {
        q: 'Meu cliente precisa baixar aplicativo para agendar?',
        a: 'Não. Ele acessa seu link pelo navegador do celular, escolhe o serviço, o profissional e o horário disponível em segundos.',
      },
    ],
  },
  pl: {
    htmlLang: 'pl',
    ogLocale: 'pl_PL',
    altLocales: ['pt_BR', 'nb_NO', 'es_ES', 'en_US'],
    canonical: `${SITE_URL}/pl/`,
    appUrl: 'https://alansmsolutions.com/rezerwacje/?register=1',
    title: 'Bookei | System Rezerwacji Online dla Firm — 0% Prowizji, 7 Dni Za Darmo',
    desc: 'Bookei od AlanSM Solutions: własna strona rezerwacji online, grafik tygodniowy i panel firmy z 0% prowizji. Testuj 7 dni za darmo bez karty — Solo od 20 zł/mies. przez BLIK, Studio (3–5 specjalistów) 99 zł/mies. Kraków, Gaj, Mogilany i cała Polska.',
    keywords: 'Bookei, system rezerwacji online, kalendarz rezerwacji bez prowizji, rezerwacje online barbershop, system rezerwacji salon fryzjerski, salon kosmetyczny rezerwacje, kalendarz wizyt BLIK, alternatywa dla Booksy, Kraków, Gaj, Mogilany, Wieliczka, Małopolska, Polska',
    imageAlt: 'Bookei — grafik tygodniowy i panel rezerwacji online dla salonów i gabinetów',
    currency: 'PLN',
    soloOffer: { name: 'Bookei Solo (1 specjalista — oferta startowa)', price: '20.00', desc: '7 dni za darmo bez karty. Oferta startowa 20 zł/mies. (cena regularna 29 zł/mies.) przez BLIK na telefon, 0% prowizji.' },
    studioOffer: { name: 'Bookei Studio (3–5 specjalistów)', price: '99.00', desc: 'Do 5 specjalistów z osobnymi grafikami, rolami zespołu i własną stroną rezerwacji. 0% prowizji.' },
    h1: 'Bookei — Twój klient umawia się sam. Ty tylko pracujesz.',
    noscriptSummary: 'System rezerwacji online dla barbershopów, salonów urody, klinik i gabinetów w Krakowie, Gaju, Mogilanach i całej Polsce. 7 dni za darmo bez karty kredytowej, 0% prowizji od wizyt. Plan Solo od 20 zł/mies. (BLIK), Plan Studio (3–5 specjalistów) 99 zł/mies.',
    ctaLabel: 'Testuj Bookei 7 dni za darmo',
    faqs: [
      {
        q: 'Jak działa 7-dniowy bezpłatny okres próbny w Bookei?',
        a: 'Zakładasz konto w 2 minuty bez podawania karty płatniczej i przez 7 dni korzystasz z pełnego panelu, grafiku tygodniowego oraz własnej strony rezerwacji.',
      },
      {
        q: 'Ile kosztuje Bookei po okresie próbnym?',
        a: 'Plan Solo kosztuje 20 zł/mies. w ofercie startowej dla pierwszych 10 firm (regularnie 29 zł/mies.), a plan Studio dla 3–5 specjalistów kosztuje 99 zł/mies. Zawsze 0% prowizji od rezerwacji.',
      },
      {
        q: 'Czy moi klienci muszą pobierać aplikację?',
        a: 'Nie. Klient otwiera Twój link w przeglądarce telefonu, wybiera usługę, specjalistę i godzinę w kilka sekund bez zakładania konta.',
      },
    ],
  },
  no: {
    htmlLang: 'nb-NO',
    ogLocale: 'nb_NO',
    altLocales: ['en_US', 'pl_PL', 'pt_BR', 'es_ES'],
    canonical: `${SITE_URL}/no/`,
    appUrl: 'https://alansmsolutions.com/bookei/?register=1',
    title: 'Bookei | Online Bookingsystem for Bedrifter — 0% Provisjon, 7 Dager Gratis',
    desc: 'Bookei: din egen bookingside, ukeskalender og kundepanel med 0% provisjon. Prøv gratis i 7 dager uten kredittkort — Solo 99 kr/mnd, Studio (3–5 spesialister) 299 kr/mnd. Perfekt for salonger, barbershops og klinikker i Oslo og hele Norge.',
    keywords: 'Bookei, online bookingsystem, timebestilling på nett, bookingsystem frisør Oslo, barbershop booking Oslo, skjønnhetssalong timebestilling, klinikk bookingsystem Norge, 0% provisjon booking, alternativ til Timma og Fixit, Grünerløkka, Majorstuen, Frogner, Bærum',
    imageAlt: 'Bookei — ukeskalender og online bookingsystem for salonger og klinikker i Oslo og Norge',
    currency: 'NOK',
    soloOffer: { name: 'Bookei Solo (1 spesialist)', price: '99.00', desc: '7 dager gratis uten kredittkort. Fast pris 99 kr/mnd med 0% provisjon per bestilling.' },
    studioOffer: { name: 'Bookei Studio (3–5 spesialister)', price: '299.00', desc: 'Opptil 5 spesialister med egne timeplaner, teamtilganger og egen bookingside. 0% provisjon.' },
    h1: 'Bookei — Full timeplan, færre uteblivelser. Du fokuserer på kundene.',
    noscriptSummary: 'Online bookingsystem for frisører, barbershops, skjønnhetssalonger, klinikker og terapeuter i Oslo og hele Norge. 7 dager gratis uten kort og 0% provisjon. Solo 99 kr/mnd, Studio (3–5 spesialister) 299 kr/mnd.',
    ctaLabel: 'Prøv Bookei gratis i 7 dager',
    faqs: [
      {
        q: 'Hvordan fungerer 7 dagers gratis prøveperiode hos Bookei?',
        a: 'Du oppretter konto på 2 minutter uten bankkort og får full tilgang til egen bookingside, ukeskalender og administrasjonspanel i 7 dager.',
      },
      {
        q: 'Hva koster Bookei etter prøveperioden?',
        a: 'Solo koster 99 kr/mnd for 1 spesialist, og Studio for 3–5 spesialister koster 299 kr/mnd — alltid med 0% provisjon på bestillingene dine.',
      },
      {
        q: 'Må kundene mine laste ned en app for å bestille time?',
        a: 'Nei. Kundene åpner din bookinglenke rett i mobilen og bestiller ledig time på sekunder uten innlogging eller passord.',
      },
    ],
  },
  es: {
    htmlLang: 'es',
    ogLocale: 'es_ES',
    altLocales: ['pt_BR', 'pl_PL', 'nb_NO', 'en_US'],
    canonical: `${SITE_URL}/es/`,
    appUrl: 'https://alansmsolutions.com/bookei/?register=1',
    title: 'Bookei | Sistema de Reservas Online — 0% Comisión, 7 Días Gratis',
    desc: 'Bookei de AlanSM Solutions: tu propia página de reservas online, agenda semanal y gestión de equipo con 0% de comisión. Prueba 7 días gratis sin tarjeta — Solo €9/mes, Studio (3 a 5 profesionales) €25/mes.',
    keywords: 'Bookei, sistema de reservas online, agenda online peluquería, reservas barbería, citas clínicas estética, software reservas sin comisiones, agenda semanal online',
    imageAlt: 'Bookei — calendario semanal y panel de reservas online para negocios',
    currency: 'EUR',
    soloOffer: { name: 'Bookei Solo (1 profesional)', price: '9.00', desc: '7 días gratis sin tarjeta de crédito. Tarifa fija de €9/mes con 0% de comisión por reserva.' },
    studioOffer: { name: 'Bookei Studio (3 a 5 profesionales)', price: '25.00', desc: 'Hasta 5 profesionales con agendas independientes, gestión de equipo y página de reservas propia. 0% de comisión.' },
    h1: 'Bookei — Agenda llena, menos ausencias. Tú solo atiendes.',
    noscriptSummary: 'Sistema de reservas online para barberías, salones de belleza, clínicas y profesionales independientes. 7 días gratis sin tarjeta y 0% comisión. Plan Solo €9/mes y Plan Studio (3 a 5 profesionales) €25/mes.',
    ctaLabel: 'Probar Bookei 7 días gratis',
    faqs: [
      {
        q: '¿Cómo funciona la prueba gratuita de 7 días de Bookei?',
        a: 'Creas tu cuenta en minutos sin tarjeta de crédito y pruebas todas las funciones durante 7 días: página pública de reservas, agenda semanal y gestión de horarios.',
      },
      {
        q: '¿Cuánto cuesta Bookei después de la prueba?',
        a: 'El plan Solo cuesta €9/mes (1 profesional) y el plan Studio para 3 a 5 profesionales cuesta €25/mes, siempre con 0% de comisión por cita.',
      },
      {
        q: '¿Mis clientes deben descargar una app?',
        a: 'No. Abren tu enlace desde el navegador móvil y reservan en segundos sin crear contraseña.',
      },
    ],
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    altLocales: ['pt_BR', 'pl_PL', 'nb_NO', 'es_ES'],
    canonical: `${SITE_URL}/en/`,
    appUrl: 'https://alansmsolutions.com/bookei/?register=1',
    title: 'Bookei | Online Booking System for Businesses — 0% Commission, 7 Days Free',
    desc: 'Bookei by AlanSM Solutions: branded online booking page, weekly team calendar, and client dashboard with 0% booking commission. Start your 7-day free trial — Solo $9/mo, Studio (3–5 pros) $27/mo worldwide.',
    keywords: 'Bookei, online booking system, appointment scheduling software, barbershop booking app, salon scheduling calendar, 0% commission booking software, clinic appointment system, Oslo, Kraków, São Sebastião, worldwide',
    imageAlt: 'Bookei — weekly team schedule and online booking dashboard',
    currency: 'USD',
    soloOffer: { name: 'Bookei Solo (1 professional)', price: '9.00', desc: '7 days free, no credit card required. Flat $9/month with 0% booking commission.' },
    studioOffer: { name: 'Bookei Studio (3 to 5 professionals)', price: '27.00', desc: 'Up to 5 professionals with individual schedules, role-based access, and branded public booking page. 0% commission.' },
    h1: 'Bookei — Full calendar, fewer no-shows. You just show up.',
    noscriptSummary: 'Online booking system for barbershops, beauty salons, clinics, and independent professionals worldwide (São Sebastião, Kraków, Oslo & global). 7-day free trial with no credit card and 0% booking commission. Solo $9/mo, Studio (3–5 pros) $27/mo.',
    ctaLabel: 'Start 7-day free trial',
    faqs: [
      {
        q: 'How does the 7-day free trial of Bookei work?',
        a: 'Sign up in 2 minutes with no credit card required and get full access to your branded public booking page, weekly calendar, and dashboard for 7 full days.',
      },
      {
        q: 'How much does Bookei cost after the trial?',
        a: 'Solo is $9/month (1 professional) and Studio for 3 to 5 professionals is $27/month — always with 0% commission on your bookings.',
      },
      {
        q: 'Do my clients need to download an app?',
        a: 'No. Clients open your booking link right in their mobile browser and book an available slot in seconds without creating an account.',
      },
    ],
  },
};

function buildJsonLd(meta, canonicalUrl) {
  return JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          name: 'Bookei by AlanSM Solutions',
          url: `${SITE_URL}/`,
          publisher: { '@id': 'https://alansmsolutions.com/#organization' },
          inLanguage: ['pt-BR', 'pl', 'nb-NO', 'es', 'en'],
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Bookei',
          alternateName: 'Bookei by AlanSM Solutions',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          inLanguage: meta.htmlLang,
          url: canonicalUrl,
          image: `${SITE_URL}/images/alansm-booking-weekly-schedule.png`,
          description: meta.desc,
          provider: { '@id': 'https://alansmsolutions.com/#organization' },
          offers: [
            {
              '@type': 'Offer',
              name: meta.soloOffer.name,
              price: meta.soloOffer.price,
              priceCurrency: meta.currency,
              availability: 'https://schema.org/InStock',
              url: meta.appUrl,
              description: meta.soloOffer.desc,
            },
            {
              '@type': 'Offer',
              name: meta.studioOffer.name,
              price: meta.studioOffer.price,
              priceCurrency: meta.currency,
              availability: 'https://schema.org/InStock',
              url: meta.appUrl,
              description: meta.studioOffer.desc,
            },
          ],
        },
        {
          '@type': 'FAQPage',
          inLanguage: meta.htmlLang,
          mainEntity: meta.faqs.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          })),
        },
      ],
    },
    null,
    2
  );
}

function buildNoscript(meta) {
  return `<noscript>
      <main style="max-width:780px;margin:40px auto;padding:24px;font-family:sans-serif;color:#f1f5f9;background:#090d16;line-height:1.6">
        <h1>${meta.h1}</h1>
        <p>${meta.noscriptSummary}</p>
        <p><a href="${meta.appUrl}" style="color:#60a5fa;font-weight:bold">${meta.ctaLabel}</a></p>
        <nav aria-label="Languages">
          <a href="${SITE_URL}/br/" style="color:#93c5fd;margin-right:12px">Português (/br)</a>
          <a href="${SITE_URL}/pl/" style="color:#93c5fd;margin-right:12px">Polski (/pl)</a>
          <a href="${SITE_URL}/no/" style="color:#93c5fd;margin-right:12px">Norsk (/no)</a>
          <a href="${SITE_URL}/es/" style="color:#93c5fd;margin-right:12px">Español (/es)</a>
          <a href="${SITE_URL}/en/" style="color:#93c5fd">English (/en)</a>
        </nav>
        <nav aria-label="Local Hubs" style="margin-top:12px">
          <a href="${SITE_URL}/sao-sebastiao/" style="color:#93c5fd;margin-right:12px">São Sebastião - SP</a>
          <a href="${SITE_URL}/krakow/" style="color:#93c5fd;margin-right:12px">Kraków / Mogilany</a>
          <a href="${SITE_URL}/oslo/" style="color:#93c5fd">Oslo, Norway</a>
        </nav>
      </main>
    </noscript>`;
}

function applyLocaleMeta(baseHtml, meta, canonicalUrl) {
  let html = baseHtml;
  html = html.replace(/<html lang="[^"]*"/, `<html lang="${meta.htmlLang}"`);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${meta.title}</title>`);
  html = html.replace(/<meta name="title" content="[^"]*" \/>/, `<meta name="title" content="${meta.title}" />`);
  html = html.replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${meta.desc}" />`);
  html = html.replace(/<meta name="keywords" content="[^"]*" \/>/, `<meta name="keywords" content="${meta.keywords}" />`);
  html = html.replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonicalUrl}" />`);
  html = html.replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonicalUrl}" />`);
  html = html.replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${meta.title}" />`);
  html = html.replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${meta.desc}" />`);
  html = html.replace(/<meta property="og:image:alt" content="[^"]*" \/>/, `<meta property="og:image:alt" content="${meta.imageAlt}" />`);
  html = html.replace(/<meta property="og:locale" content="[^"]*" \/>/, `<meta property="og:locale" content="${meta.ogLocale}" />`);

  const altLocaleTags = meta.altLocales
    .map((loc) => `    <meta property="og:locale:alternate" content="${loc}" />`)
    .join('\n');
  html = html.replace(/(?:    <meta property="og:locale:alternate" content="[^"]*" \/>\r?\n?)+/, `${altLocaleTags}\n`);

  html = html.replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${meta.title}" />`);
  html = html.replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${meta.desc}" />`);
  html = html.replace(/<meta name="twitter:image:alt" content="[^"]*" \/>/, `<meta name="twitter:image:alt" content="${meta.imageAlt}" />`);

  const jsonLd = buildJsonLd(meta, canonicalUrl);
  html = html.replace(
    /<!-- SEO_JSONLD_START -->[\s\S]*?<!-- SEO_JSONLD_END -->/,
    `<!-- SEO_JSONLD_START -->\n    <script type="application/ld+json">\n${jsonLd}\n    </script>\n    <!-- SEO_JSONLD_END -->`
  );

  html = html.replace(
    /<!-- SEO_NOSCRIPT_START -->[\s\S]*?<!-- SEO_NOSCRIPT_END -->/,
    `<!-- SEO_NOSCRIPT_START -->\n    ${buildNoscript(meta)}\n    <!-- SEO_NOSCRIPT_END -->`
  );

  return html;
}

// ============================================================================
// DEDICATED LOCAL SEO CITY LANDING PAGES (/sao-sebastiao/, /krakow/, /oslo/)
// ============================================================================
const CITY_PAGES = [
  {
    slug: 'sao-sebastiao',
    htmlLang: 'pt-BR',
    ogLocale: 'pt_BR',
    parentLocaleUrl: `${SITE_URL}/br/`,
    parentLocaleLabel: 'Bookei Brasil',
    appUrl: 'https://alansmsolutions.com/bookei/?register=1',
    whatsappUrl: 'https://wa.me/48786847620?text=Ol%C3%A1%20Alan!%20Quero%20testar%20o%20Bookei%20em%20S%C3%A3o%20Sebasti%C3%A3o%20-%20SP.',
    title: 'Sistema de Agendamento Online em São Sebastião - SP | Bookei (0% Comissão)',
    desc: 'Bookei em São Sebastião - SP (Pontal da Cruz, Centro, Maresias, Boiçucanga e Ilhabela): página própria de agendamento online e agenda semanal com 0% comissão. Teste 7 dias grátis, depois R$ 20/mês no Pix automático (Asaas).',
    keywords: 'sistema de agendamento online São Sebastião SP, agenda online barbearia São Sebastião, agendamento salão de beleza São Sebastião, Pontal da Cruz, Maresias, Boiçucanga, Juquehy, Cambury, Ilhabela, Caraguatatuba, Litoral Norte SP, agendamento WhatsApp Pix, Bookei',
    badge: 'São Sebastião - SP · Pontal da Cruz & Litoral Norte',
    h1: 'Sistema de Agendamento Online em São Sebastião - SP',
    subtitle: 'Pare de perder clientes no WhatsApp. Tenha sua própria página de agendamento 24h com 0% de comissão — ideal para barbearias, salões, clínicas de estética e autônomos em Pontal da Cruz, Centro, Maresias, Boiçucanga e Ilhabela.',
    primaryCta: 'Testar 7 dias grátis agora',
    secondaryCta: 'Falar no WhatsApp',
    backLinkText: '← Ver página principal do Bookei Brasil',
    benefitsTitle: 'Feito para negócios de São Sebastião e Litoral Norte SP',
    benefits: [
      {
        title: '0% de comissão sobre seus clientes',
        body: 'Diferente de marketplaces que cobram taxa por cliente novo ou exibem concorrentes ao lado do seu nome, no Bookei sua página é 100% da sua marca.',
      },
      {
        title: '7 dias grátis e Pix automático (Asaas)',
        body: 'Comece agora sem cartão de crédito. Após os 7 dias de teste, ative o plano Solo por R$ 20/mês (oferta fundadora) ou Studio (3–5 profissionais) por R$ 150/mês via Pix.',
      },
      {
        title: 'Link perfeito para Instagram, WhatsApp e Google',
        body: 'Conecte o link da sua agenda direto no seu Perfil da Empresa no Google (Google Maps) e na bio do Instagram — o cliente agenda em 15 segundos sem baixar app.',
      },
      {
        title: 'Suporte local em Pontal da Cruz',
        body: 'Desenvolvido por AlanSM Solutions com base em Alameda Santana – Pontal da Cruz, São Sebastião - SP, com suporte direto em português pelo WhatsApp.',
      },
    ],
    pricingTitle: 'Planos transparentes em Reais (BRL)',
    plans: [
      {
        name: 'Bookei Solo',
        price: 'R$ 20',
        period: '/mês',
        tag: 'Oferta fundadora · 10 vagas',
        features: [
          '1 profissional + página pública própria',
          '7 dias grátis sem cartão de crédito',
          'Agendamentos ilimitados e 0% comissão',
          'Pix automático mensal via Asaas',
        ],
      },
      {
        name: 'Bookei Studio',
        price: 'R$ 150',
        period: '/mês',
        tag: '3 a 5 profissionais',
        features: [
          '3 a 5 profissionais com agendas independentes',
          'Painel de equipe, folgas e serviços por especialista',
          'Página própria com sua marca e 0% comissão',
          'Ativação rápida com suporte direto via WhatsApp',
        ],
      },
    ],
    areasTitle: 'Bairros e cidades atendidas no Litoral Norte SP',
    areas: ['Pontal da Cruz', 'Centro de São Sebastião', 'São Francisco', 'Porto Grande', 'Topolândia', 'Barequeçaba', 'Guaecá', 'Toque-Toque', 'Maresias', 'Boiçucanga', 'Cambury', 'Juquehy', 'Barra do Sahy', 'Ilhabela', 'Caraguatatuba'],
    segmentsTitle: 'Segmentos que já usam agendamento online na região',
    segments: ['Barbearias', 'Salões de Beleza', 'Clínicas de Estética', 'Manicure & Nail Designers', 'Fisioterapia & Pilates', 'Psicólogos & Nutricionistas', 'Pet Shops & Banho e Tosa', 'Personal Trainers'],
    faqTitle: 'Perguntas frequentes — São Sebastião - SP',
    faqs: [
      {
        q: 'Como funciona o teste grátis do Bookei em São Sebastião?',
        a: 'Você cria sua conta online em 2 minutos sem cartão de crédito e testa sua página de agendamento e agenda semanal por 7 dias completos. Se gostar, ativa a assinatura mensal por Pix automático (Asaas) a partir de R$ 20/mês.',
      },
      {
        q: 'Posso colocar o link do Bookei no Google Maps e no Instagram?',
        a: 'Sim! Esse é o maior diferencial para aparecer nas buscas de São Sebastião e Ilhabela: você coloca seu link Bookei no botão "Agendar" do Perfil da Empresa no Google e na bio do Instagram.',
      },
      {
        q: 'Meus clientes precisam instalar algum aplicativo?',
        a: 'Não. O cliente abre o link pelo celular (Android ou iPhone), escolhe o serviço, o horário e confirma o agendamento em poucos segundos.',
      },
    ],
    localBusiness: {
      '@type': 'ProfessionalService',
      name: 'Bookei — Sistema de Agendamento Online em São Sebastião - SP',
      url: `${SITE_URL}/sao-sebastiao/`,
      image: `${SITE_URL}/images/alansm-booking-weekly-schedule.png`,
      priceRange: 'R$ 20 - R$ 150',
      telephone: '+48786847620',
      email: 'kontakt@alansmsolutions.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Alameda Santana - Pontal da Cruz',
        addressLocality: 'São Sebastião',
        addressRegion: 'SP',
        postalCode: '11600-000',
        addressCountry: 'BR',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: -23.7603,
        longitude: -45.4097,
      },
      areaServed: [
        { '@type': 'City', name: 'São Sebastião' },
        { '@type': 'City', name: 'Ilhabela' },
        { '@type': 'City', name: 'Caraguatatuba' },
        { '@type': 'AdministrativeArea', name: 'Litoral Norte de São Paulo' },
      ],
    },
    currency: 'BRL',
    soloPrice: '20.00',
    studioPrice: '150.00',
    footerNote: 'Bookei by AlanSM Solutions · Alameda Santana - Pontal da Cruz, São Sebastião - SP',
  },
  {
    slug: 'krakow',
    htmlLang: 'pl',
    ogLocale: 'pl_PL',
    parentLocaleUrl: `${SITE_URL}/pl/`,
    parentLocaleLabel: 'Bookei Polska',
    appUrl: 'https://alansmsolutions.com/rezerwacje/?register=1',
    whatsappUrl: 'https://wa.me/48786847620?text=Cze%C5%9B%C4%87%20Alan!%20Chc%C4%99%20przetestowa%C4%87%20Bookei%20w%20Krakowie.',
    title: 'System Rezerwacji Online Kraków, Gaj i Mogilany | Bookei — 0% Prowizji',
    desc: 'Bookei w Krakowie, Gaju, Mogilanach i Małopolsce: własna strona rezerwacji online i grafik tygodniowy z 0% prowizji. 7 dni za darmo bez karty, potem od 20 zł/mies. przez BLIK (Studio 3–5 osób: 99 zł/mies.). Najlepsza alternatywa bez prowizji.',
    keywords: 'system rezerwacji online Kraków, rezerwacje online Gaj Mogilany, kalendarz rezerwacji barbershop Kraków, system rezerwacji salon fryzjerski Kraków, salon kosmetyczny rezerwacje Wieliczka, alternatywa dla Booksy bez prowizji, rezerwacje BLIK Małopolska, Bookei',
    badge: 'Kraków · Gaj, Mogilany, Wieliczka & Małopolska',
    h1: 'System Rezerwacji Online dla Firm w Krakowie i okolicach',
    subtitle: 'Własna strona rezerwacji pod Twoją marką i 0% prowizji od wizyt. Stworzone dla barbershopów, salonów fryzjerskich, gabinetów kosmetycznych, fizjoterapeutów i trenerów w Krakowie, Gaju, Mogilanach i Wieliczce.',
    primaryCta: 'Testuj 7 dni za darmo',
    secondaryCta: 'Napisz na WhatsApp',
    backLinkText: '← Wróć na stronę główną Bookei Polska',
    benefitsTitle: 'Dlaczego salony w Krakowie i Mogilanach wybierają Bookei?',
    benefits: [
      {
        title: '0% prowizji — 100% Twoich klientów',
        body: 'Żadnych prowizji od nowych klientów i żadnej reklamy konkurencji obok Twojego cennika. Klient wchodzi bezpośrednio na stronę Twojego salonu.',
      },
      {
        title: '7 dni za darmo i szybka płatność BLIK',
        body: 'Zakładasz konto w 2 minuty bez karty kredytowej. Po 7 dniach testów plan Solo kosztuje tylko 20 zł/mies. (oferta startowa), a Studio dla 3–5 specjalistów 99 zł/mies. przez BLIK.',
      },
      {
        title: 'Idealny link do Google Maps i Instagrama',
        body: 'Dodaj link Bookei do Wizytówki Firmy w Google (Mapy Google) oraz na Instagram i Facebook — klient rezerwuje termin w 15 sekund bez pobierania aplikacji.',
      },
      {
        title: 'Lokalne wsparcie — Kraków / Gaj, Mogilany',
        body: 'Tworzone i rozwijane lokalnie przez AlanSM Solutions (Gaj, gmina Mogilany pod Krakowem) z bezpośrednim wsparciem po polsku.',
      },
    ],
    pricingTitle: 'Przejrzysty cennik w PLN (BLIK)',
    plans: [
      {
        name: 'Bookei Solo',
        price: '20 zł',
        period: '/mies.',
        tag: 'Oferta startowa · 10 miejsc',
        features: [
          '1 specjalista + własna strona rezerwacji',
          '7 dni za darmo bez podawania karty',
          'Nielimitowane rezerwacje i 0% prowizji',
          'Wygodna płatność BLIK na telefon',
        ],
      },
      {
        name: 'Bookei Studio',
        price: '99 zł',
        period: '/mies.',
        tag: '3–5 specjalistów',
        features: [
          '3 do 5 specjalistów z osobnymi grafikami',
          'Zarządzanie zespołem, urlopami i usługami',
          'Własna strona rezerwacji pod Twoją marką',
          '0% prowizji od każdej wizyty',
        ],
      },
    ],
    areasTitle: 'Obsługiwane dzielnice i gminy w Małopolsce',
    areas: ['Kraków Stare Miasto', 'Kazimierz', 'Podgórze', 'Ruczaj', 'Dębniki', 'Krowodrza', 'Nowa Huta', 'Swoszowice', 'Gaj', 'Mogilany', 'Wieliczka', 'Skawina', 'Świątniki Górne', 'Libertów', 'Myślenice'],
    segmentsTitle: 'Dla jakich branż w Krakowie?',
    segments: ['Barbershopy', 'Salony Fryzjerskie', 'Salony Kosmetyczne i Paznokcie', 'Fizjoterapia i Masaż', 'Kliniki Medycyny Estetycznej', 'Dietetycy i Psychologowie', 'Trenerzy Personalni', 'Groomerzy / Salony dla Psów'],
    faqTitle: 'Najczęstsze pytania — Kraków i Mogilany',
    faqs: [
      {
        q: 'Czym Bookei różni się od portali takich jak Booksy?',
        a: 'Bookei daje Ci własną, niezależną stronę rezerwacji z 0% prowizji od wizyt i bez reklam konkurencyjnych salonów obok Twojej oferty. Płacisz wyłącznie niską, stałą opłatę miesięczną (od 20 zł/mies. w ofercie startowej).',
      },
      {
        q: 'Jak połączyć Bookei z Wizytówką Google w Krakowie?',
        a: 'Wystarczy wkleić Twój link Bookei w polu "Link do rezerwacji" w Profilu Firmy w Google. Klienci szukający usług w Krakowie lub Mogilanach rezerwują wizytę jednym kliknięciem.',
      },
      {
        q: 'Czy klient musi zakładać konto lub pobierać aplikację?',
        a: 'Nie. Cała rezerwacja odbywa się w przeglądarce telefonu w kilkanaście sekund — bez hasła i bez instalowania aplikacji.',
      },
    ],
    localBusiness: {
      '@type': 'ProfessionalService',
      name: 'Bookei — System Rezerwacji Online w Krakowie i Mogilanach',
      url: `${SITE_URL}/krakow/`,
      image: `${SITE_URL}/images/alansm-booking-weekly-schedule.png`,
      priceRange: '20 PLN - 99 PLN',
      telephone: '+48786847620',
      email: 'kontakt@alansmsolutions.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Gaj, gmina Mogilany',
        addressLocality: 'Kraków / Mogilany',
        addressRegion: 'Małopolska',
        postalCode: '32-031',
        addressCountry: 'PL',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 50.0647,
        longitude: 19.9450,
      },
      areaServed: [
        { '@type': 'City', name: 'Kraków' },
        { '@type': 'City', name: 'Mogilany' },
        { '@type': 'City', name: 'Wieliczka' },
        { '@type': 'City', name: 'Skawina' },
        { '@type': 'AdministrativeArea', name: 'Małopolska' },
      ],
    },
    currency: 'PLN',
    soloPrice: '20.00',
    studioPrice: '99.00',
    footerNote: 'Bookei by AlanSM Solutions · Kraków & Gaj, Mogilany, Małopolska',
  },
  {
    slug: 'oslo',
    htmlLang: 'nb-NO',
    ogLocale: 'nb_NO',
    parentLocaleUrl: `${SITE_URL}/no/`,
    parentLocaleLabel: 'Bookei Norge',
    appUrl: 'https://alansmsolutions.com/bookei/?register=1',
    whatsappUrl: 'https://wa.me/48786847620?text=Hei%20Alan!%20Jeg%20vil%20pr%C3%B8ve%20Bookei%20for%20min%20bedrift%20i%20Oslo.',
    title: 'Online Bookingsystem i Oslo | Bookei — 0% Provisjon, 7 Dager Gratis',
    desc: 'Bookei i Oslo (Grünerløkka, Majorstuen, Frogner, Sentrum, Bærum & Asker): egen bookingside, ukeskalender og kundepanel med 0% provisjon. Prøv 7 dager gratis uten kort — Solo 99 kr/mnd, Studio (3–5 spesialister) 299 kr/mnd. Online booking system Oslo.',
    keywords: 'online bookingsystem Oslo, timebestilling på nett Oslo, bookingsystem frisør Oslo, barbershop booking Grünerløkka, skjønnhetssalong bookingsystem Majorstuen, klinikk timebestilling Frogner, bookingsystem uten provisjon Norge, alternativ til Timma og Fixit, online booking system Oslo Norway, Bærum, Asker, Bookei',
    badge: 'Oslo · Grünerløkka, Majorstuen, Frogner, Bærum & Asker',
    h1: 'Online Bookingsystem for Bedrifter i Oslo — 0% Provisjon',
    subtitle: 'Din egen merkede bookingside og ukeskalender for frisører, barbershops, skjønnhetssalonger, klinikker og terapeuter i Oslo og Viken. Prøv gratis i 7 dager uten kredittkort — fast pris fra 99 kr/mnd.',
    primaryCta: 'Prøv 7 dager gratis nå',
    secondaryCta: 'Kontakt oss på WhatsApp',
    backLinkText: '← Tilbake til Bookei Norge (/no)',
    benefitsTitle: 'Hvorfor velger salonger og klinikker i Oslo Bookei?',
    benefits: [
      {
        title: '0% provisjon — behold hele marginen selv',
        body: 'Ingen markedsplass-gebyrer per ny kunde og ingen konkurrenter ved siden av prislisten din. Bookei gir deg din egen rene bookingside i Oslo.',
      },
      {
        title: '7 dager gratis prøveperiode uten kort',
        body: 'Kom i gang på 2 minutter. Etter prøveperioden betaler du kun 99 kr/mnd for Solo (1 spesialist) eller 299 kr/mnd for Studio (3–5 spesialister).',
      },
      {
        title: 'Perfekt for Google Maps, Instagram og mobil',
        body: 'Legg bookinglenken rett inn i Google Bedriftsprofil og Instagram-bio. Kundene i Oslo bestiller time på 15 sekunder rett i nettleseren — helt uten app.',
      },
      {
        title: 'Tilgjengelig på norsk og engelsk',
        body: 'Ideelt for moderne salonger, barbershops og klinikker i Oslo med både norske og internasjonale kunder.',
      },
    ],
    pricingTitle: 'Enkle og faste priser i NOK',
    plans: [
      {
        name: 'Bookei Solo',
        price: '99 kr',
        period: '/mnd',
        tag: '1 spesialist · 0% provisjon',
        features: [
          '1 spesialist + egen offentlig bookingside',
          '7 dager gratis prøveperiode uten kredittkort',
          'Ubegrenset antall bestillinger og 0% provisjon',
          'Ukeskalender, fravær og tjenestemeny',
        ],
      },
      {
        name: 'Bookei Studio',
        price: '299 kr',
        period: '/mnd',
        tag: '3–5 spesialister',
        features: [
          '3 til 5 spesialister med egne timeplaner',
          'Teamtilganger, ferier og tjenester per behandler',
          'Merket bookingside for din salong eller klinikk',
          'Alltid 0% provisjon på alle bestillinger',
        ],
      },
    ],
    areasTitle: 'Bydeler og områder vi dekker rundt Oslo',
    areas: ['Oslo Sentrum', 'Grünerløkka', 'Majorstuen', 'Frogner', 'Bislett', 'St. Hanshaugen', 'Aker Brygge', 'Bjørvika', 'Tøyen', 'Sagene', 'Nydalen', 'Bærum / Sandvika', 'Asker', 'Lillestrøm', 'Drammen'],
    segmentsTitle: 'Perfekt for disse bransjene i Oslo',
    segments: ['Frisørsalonger', 'Barbershops', 'Hudpleie & Skjønnhet', 'Neglesalonger & Vipper', 'Fysioterapi & Naprapat', 'Massasje & Spa', 'Personlige Trenere', 'Hundefrisør & Dyrepleie'],
    faqTitle: 'Ofte stilte spørsmål — Oslo & Norge',
    faqs: [
      {
        q: 'Hvordan skiller Bookei seg fra Timma, Fixit eller Fresha i Oslo?',
        a: 'Bookei har alltid 0% provisjon på nye og eksisterende kunder og viser aldri konkurrerende salonger på din side. Du får din egen bookingside til fast lav månedspris fra 99 kr/mnd.',
      },
      {
        q: 'Kan jeg koble Bookei til Google Bedriftsprofil (Google Maps) i Oslo?',
        a: 'Ja! Du legger bare inn din unike Bookei-lenke under «Bestill time» i Google Bedriftsprofil, slik at kunder som søker etter salong eller klinikk i Oslo kan booke direkte.',
      },
      {
        q: 'Må kundene mine laste ned en app eller opprette konto?',
        a: 'Nei. Kundene klikker på lenken din i mobilen, velger behandling, spesialist og tidspunkt på noen sekunder uten passord eller app.',
      },
    ],
    localBusiness: {
      '@type': 'ProfessionalService',
      name: 'Bookei — Online Bookingsystem i Oslo, Norge',
      url: `${SITE_URL}/oslo/`,
      image: `${SITE_URL}/images/alansm-booking-weekly-schedule.png`,
      priceRange: '99 NOK - 299 NOK',
      telephone: '+48786847620',
      email: 'kontakt@alansmsolutions.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Oslo',
        addressCountry: 'NO',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 59.9139,
        longitude: 10.7522,
      },
      areaServed: [
        { '@type': 'City', name: 'Oslo' },
        { '@type': 'City', name: 'Bærum' },
        { '@type': 'City', name: 'Asker' },
        { '@type': 'City', name: 'Lillestrøm' },
        { '@type': 'Country', name: 'Norway' },
      ],
    },
    currency: 'NOK',
    soloPrice: '99.00',
    studioPrice: '299.00',
    footerNote: 'Bookei by AlanSM Solutions · Online Booking System for Oslo, Norway & Worldwide',
  },
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildCityPageHtml(city) {
  const canonicalUrl = `${SITE_URL}/${city.slug}/`;
  const jsonLd = JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          name: 'Bookei by AlanSM Solutions',
          url: `${SITE_URL}/`,
          publisher: { '@id': 'https://alansmsolutions.com/#organization' },
        },
        city.localBusiness,
        {
          '@type': 'SoftwareApplication',
          name: 'Bookei',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          inLanguage: city.htmlLang,
          url: canonicalUrl,
          image: `${SITE_URL}/images/alansm-booking-weekly-schedule.png`,
          description: city.desc,
          provider: { '@id': 'https://alansmsolutions.com/#organization' },
          offers: [
            {
              '@type': 'Offer',
              name: city.plans[0].name,
              price: city.soloPrice,
              priceCurrency: city.currency,
              availability: 'https://schema.org/InStock',
              url: city.appUrl,
            },
            {
              '@type': 'Offer',
              name: city.plans[1].name,
              price: city.studioPrice,
              priceCurrency: city.currency,
              availability: 'https://schema.org/InStock',
              url: city.appUrl,
            },
          ],
        },
        {
          '@type': 'FAQPage',
          inLanguage: city.htmlLang,
          mainEntity: city.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Bookei', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: city.parentLocaleLabel, item: city.parentLocaleUrl },
            { '@type': 'ListItem', position: 3, name: city.h1, item: canonicalUrl },
          ],
        },
      ],
    },
    null,
    2
  );

  return `<!DOCTYPE html>
<html lang="${city.htmlLang}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#090d16" />
    <title>${escapeHtml(city.title)}</title>
    <link rel="icon" type="image/png" href="/images/bookei-logo.png" />
    <link rel="apple-touch-icon" href="/images/bookei-logo.png" />
    <meta name="description" content="${escapeHtml(city.desc)}" />
    <meta name="keywords" content="${escapeHtml(city.keywords)}" />
    <meta name="author" content="Alan da Silva Morais — AlanSM Solutions" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <link rel="canonical" href="${canonicalUrl}" />

    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:title" content="${escapeHtml(city.title)}" />
    <meta property="og:description" content="${escapeHtml(city.desc)}" />
    <meta property="og:image" content="${SITE_URL}/images/alansm-booking-weekly-schedule.png" />
    <meta property="og:locale" content="${city.ogLocale}" />
    <meta property="og:site_name" content="Bookei by AlanSM Solutions" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(city.title)}" />
    <meta name="twitter:description" content="${escapeHtml(city.desc)}" />
    <meta name="twitter:image" content="${SITE_URL}/images/alansm-booking-weekly-schedule.png" />

    <script type="application/ld+json">
${jsonLd}
    </script>

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
    <style>
      *,*::before,*::after{box-sizing:border-box}
      body{margin:0;font-family:'Plus Jakarta Sans',system-ui,-apple-system,sans-serif;background:#090d16;color:#f1f5f9;line-height:1.6;-webkit-font-smoothing:antialiased}
      a{color:inherit;text-decoration:none}
      .wrap{max-width:1120px;margin:0 auto;padding:0 24px}
      header{position:sticky;top:0;z-index:20;background:rgba(9,13,22,.88);backdrop-filter:blur(12px);border-bottom:1px solid rgba(255,255,255,.08)}
      .nav{display:flex;align-items:center;justify-content:space-between;height:72px;gap:16px}
      .brand{display:flex;align-items:center;gap:10px;font-weight:800;font-size:1.15rem;letter-spacing:-.02em}
      .brand img{width:34px;height:34px;border-radius:10px}
      .nav-links{display:flex;align-items:center;gap:18px;font-size:.9rem;color:#94a3b8}
      .nav-links a:hover{color:#fff}
      .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px 22px;border-radius:12px;font-weight:700;font-size:.95rem;transition:transform .15s,background .15s}
      .btn-primary{background:#2563eb;color:#fff;box-shadow:0 10px 30px rgba(37,99,235,.32)}
      .btn-primary:hover{background:#3b82f6;transform:translateY(-1px)}
      .btn-ghost{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);color:#e2e8f0}
      .btn-ghost:hover{background:rgba(255,255,255,.11)}
      .hero{padding:72px 0 56px;background:radial-gradient(60% 50% at 50% 0%,rgba(37,99,235,.22),transparent 70%)}
      .badge{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:999px;background:rgba(37,99,235,.15);border:1px solid rgba(96,165,250,.3);color:#93c5fd;font-size:.82rem;font-weight:700;margin-bottom:20px}
      h1{margin:0 0 18px;font-size:clamp(2rem,4.4vw,3.3rem);line-height:1.12;letter-spacing:-.03em;font-weight:800;max-width:860px}
      .sub{margin:0 0 28px;font-size:1.1rem;color:#cbd5e1;max-width:740px}
      .cta-row{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:24px}
      .back-link{display:inline-block;font-size:.9rem;color:#93c5fd;font-weight:600}
      .back-link:hover{text-decoration:underline}
      .preview{margin-top:40px;border-radius:20px;overflow:hidden;border:1px solid rgba(255,255,255,.1);box-shadow:0 24px 60px rgba(0,0,0,.45)}
      .preview img{display:block;width:100%;height:auto}
      section{padding:56px 0}
      h2{margin:0 0 24px;font-size:clamp(1.5rem,3vw,2.1rem);letter-spacing:-.02em;font-weight:800}
      .grid-2{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px}
      .card{background:rgba(15,23,42,.8);border:1px solid rgba(255,255,255,.08);border-radius:18px;padding:24px}
      .card h3{margin:0 0 8px;font-size:1.1rem;color:#fff}
      .card p{margin:0;color:#94a3b8;font-size:.95rem}
      .price-card{background:linear-gradient(180deg,rgba(30,41,59,.75),rgba(15,23,42,.95));border:1px solid rgba(96,165,250,.25);border-radius:20px;padding:28px;display:flex;flex-direction:column;justify-content:space-between}
      .price-tag{display:inline-block;padding:4px 10px;border-radius:999px;background:rgba(59,130,246,.16);color:#93c5fd;font-size:.78rem;font-weight:700;margin-bottom:12px}
      .price-val{font-size:2.4rem;font-weight:800;letter-spacing:-.03em;margin:6px 0 16px}
      .price-val span{font-size:1rem;font-weight:500;color:#94a3b8}
      .price-list{list-style:none;padding:0;margin:0 0 24px;display:grid;gap:10px;color:#cbd5e1;font-size:.94rem}
      .price-list li::before{content:"✓ ";color:#34d399;font-weight:800}
      .chips{display:flex;flex-wrap:wrap;gap:10px}
      .chip{padding:8px 14px;border-radius:999px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.09);color:#cbd5e1;font-size:.88rem;font-weight:500}
      details{background:rgba(15,23,42,.75);border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:18px 20px;margin-bottom:12px}
      summary{cursor:pointer;font-weight:700;color:#fff;font-size:1rem}
      details p{margin:12px 0 0;color:#94a3b8;font-size:.95rem}
      footer{border-top:1px solid rgba(255,255,255,.08);padding:36px 0 48px;color:#94a3b8;font-size:.88rem}
      .foot-row{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px}
      .foot-links{display:flex;flex-wrap:wrap;gap:14px}
      .foot-links a:hover{color:#fff}
      @media(max-width:720px){.nav-links{display:none}}
    </style>
  </head>
  <body>
    <header>
      <div class="wrap nav">
        <a href="${city.parentLocaleUrl}" class="brand">
          <img src="/images/bookei-logo.png" alt="Bookei logo" width="34" height="34" />
          <span>Bookei</span>
        </a>
        <nav class="nav-links" aria-label="Primary">
          <a href="${SITE_URL}/br/">Brasil</a>
          <a href="${SITE_URL}/pl/">Polska</a>
          <a href="${SITE_URL}/no/">Norge</a>
          <a href="${SITE_URL}/en/">Worldwide</a>
        </nav>
        <a href="${city.appUrl}" class="btn btn-primary">${escapeHtml(city.primaryCta)}</a>
      </div>
    </header>

    <main>
      <section class="hero">
        <div class="wrap">
          <div class="badge">${escapeHtml(city.badge)}</div>
          <h1>${escapeHtml(city.h1)}</h1>
          <p class="sub">${escapeHtml(city.subtitle)}</p>
          <div class="cta-row">
            <a href="${city.appUrl}" class="btn btn-primary">${escapeHtml(city.primaryCta)}</a>
            <a href="${city.whatsappUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost">${escapeHtml(city.secondaryCta)}</a>
          </div>
          <a href="${city.parentLocaleUrl}" class="back-link">${escapeHtml(city.backLinkText)}</a>

          <div class="preview">
            <img src="/images/alansm-booking-weekly-schedule.png" alt="${escapeHtml(city.title)}" width="1440" height="880" loading="eager" decoding="async" />
          </div>
        </div>
      </section>

      <section>
        <div class="wrap">
          <h2>${escapeHtml(city.benefitsTitle)}</h2>
          <div class="grid-2">
            ${city.benefits
              .map(
                (b) => `<article class="card"><h3>${escapeHtml(b.title)}</h3><p>${escapeHtml(b.body)}</p></article>`
              )
              .join('\n            ')}
          </div>
        </div>
      </section>

      <section>
        <div class="wrap">
          <h2>${escapeHtml(city.pricingTitle)}</h2>
          <div class="grid-2">
            ${city.plans
              .map(
                (p) => `<article class="price-card">
              <div>
                <span class="price-tag">${escapeHtml(p.tag)}</span>
                <h3 style="margin:0;font-size:1.3rem">${escapeHtml(p.name)}</h3>
                <div class="price-val">${escapeHtml(p.price)}<span>${escapeHtml(p.period)}</span></div>
                <ul class="price-list">${p.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul>
              </div>
              <a href="${city.appUrl}" class="btn btn-primary">${escapeHtml(city.primaryCta)}</a>
            </article>`
              )
              .join('\n            ')}
          </div>
        </div>
      </section>

      <section>
        <div class="wrap">
          <h2>${escapeHtml(city.areasTitle)}</h2>
          <div class="chips" style="margin-bottom:36px">
            ${city.areas.map((a) => `<span class="chip">${escapeHtml(a)}</span>`).join('')}
          </div>
          <h2>${escapeHtml(city.segmentsTitle)}</h2>
          <div class="chips">
            ${city.segments.map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join('')}
          </div>
        </div>
      </section>

      <section>
        <div class="wrap">
          <h2>${escapeHtml(city.faqTitle)}</h2>
          ${city.faqs
            .map(
              (f) => `<details><summary>${escapeHtml(f.q)}</summary><p>${escapeHtml(f.a)}</p></details>`
            )
            .join('\n          ')}
        </div>
      </section>
    </main>

    <footer>
      <div class="wrap foot-row">
        <div>${escapeHtml(city.footerNote)}</div>
        <nav class="foot-links" aria-label="Regional Pages">
          <a href="${SITE_URL}/sao-sebastiao/">São Sebastião - SP</a>
          <a href="${SITE_URL}/krakow/">Kraków / Mogilany</a>
          <a href="${SITE_URL}/oslo/">Oslo, Norway</a>
          <a href="${SITE_URL}/en/">Worldwide</a>
          <a href="https://alansmsolutions.com/" target="_blank" rel="noopener noreferrer">AlanSM Solutions</a>
        </nav>
      </div>
    </footer>
  </body>
</html>
`;
}

const baseHtml = fs.readFileSync(ROOT_HTML_PATH, 'utf8');

// Populate root dist/index.html with complete English x-default structured data & noscript fallback
const rootHtml = applyLocaleMeta(baseHtml, LOCALES.en, `${SITE_URL}/`);
fs.writeFileSync(ROOT_HTML_PATH, rootHtml, 'utf8');
console.log(`Updated root index.html -> ${SITE_URL}/`);

for (const [folder, meta] of Object.entries(LOCALES)) {
  const html = applyLocaleMeta(baseHtml, meta, meta.canonical);
  const targetDir = path.join(DIST_DIR, folder);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
  console.log(`Generated ${folder}/index.html -> ${meta.canonical}`);
}

for (const city of CITY_PAGES) {
  const targetDir = path.join(DIST_DIR, city.slug);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), buildCityPageHtml(city), 'utf8');
  console.log(`Generated ${city.slug}/index.html -> ${SITE_URL}/${city.slug}/`);
}
