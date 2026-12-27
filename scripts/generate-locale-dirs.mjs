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
    appUrl: 'https://alansmsolutions.com/bookei/?lang=en&register=1',
    title: 'Bookei | Online Booking System for Businesses — 0% Commission, 7 Days Free',
    desc: 'Bookei by AlanSM Solutions: branded online booking page, weekly team calendar, automated reminders, waitlist, and self-service cancel links with 0% commission. Solo $9/mo, Studio $27/mo, Clinic $79/mo in 9 currencies.',
    keywords: 'Bookei, online booking system, appointment scheduling software, clinic appointment system, barbershop booking app, salon scheduling calendar, 0% commission booking software, waitlist, automated reminders, worldwide',
    imageAlt: 'Bookei — weekly team schedule and online booking dashboard',
    currency: 'USD',
    soloOffer: { name: 'Bookei Solo (1 professional)', price: '9.00', desc: '7 days free, no credit card required. Flat $9/month with 0% booking commission.' },
    studioOffer: { name: 'Bookei Studio (3 to 5 professionals)', price: '27.00', desc: 'Up to 5 professionals with individual schedules, role-based access, and branded public booking page. 0% commission.' },
    clinicOffer: { name: 'Bookei Clinic (up to 15 professionals)', price: '79.00', desc: 'Up to 15 professionals with automated reminders, self-service cancellation links, waitlist, and priority support in 9 currencies. 0% commission.' },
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
            ...(meta.clinicOffer
              ? [
                  {
                    '@type': 'Offer',
                    name: meta.clinicOffer.name,
                    price: meta.clinicOffer.price,
                    priceCurrency: meta.currency,
                    availability: 'https://schema.org/InStock',
                    url: meta.appUrl,
                    description: meta.clinicOffer.desc,
                  },
                ]
              : []),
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
    whatsappUrl: 'https://wa.me/5512982084602?text=Ol%C3%A1%20Alan!%20Quero%20testar%20o%20Bookei%20em%20S%C3%A3o%20Sebasti%C3%A3o%20-%20SP.',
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
      telephone: '+5512982084602',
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
    whatsappUrl: 'https://wa.me/5512982084602?text=Cze%C5%9B%C4%87%20Alan!%20Chc%C4%99%20przetestowa%C4%87%20Bookei%20w%20Krakowie.',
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
      telephone: '+5512982084602',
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
    whatsappUrl: 'https://wa.me/5512982084602?text=Hei%20Alan!%20Jeg%20vil%20pr%C3%B8ve%20Bookei%20for%20min%20bedrift%20i%20Oslo.',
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
      telephone: '+5512982084602',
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

function buildCityJsonLd(city, canonicalUrl) {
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
}

function buildCityNoscript(city) {
  return `<noscript>
      <main style="max-width:820px;margin:40px auto;padding:24px;font-family:sans-serif;color:#f1f5f9;background:#090d16;line-height:1.6">
        <h1>${escapeHtml(city.h1)}</h1>
        <p>${escapeHtml(city.subtitle)}</p>
        <p><a href="${city.appUrl}" style="color:#60a5fa;font-weight:bold">${escapeHtml(city.primaryCta)}</a></p>
        <h2>${escapeHtml(city.areasTitle)}</h2>
        <p>${escapeHtml(city.areas.join(', '))}</p>
        <h2>${escapeHtml(city.segmentsTitle)}</h2>
        <p>${escapeHtml(city.segments.join(', '))}</p>
        <nav aria-label="Regional Pages" style="margin-top:16px">
          <a href="${SITE_URL}/br/" style="color:#93c5fd;margin-right:12px">Brasil (/br)</a>
          <a href="${SITE_URL}/pl/" style="color:#93c5fd;margin-right:12px">Polska (/pl)</a>
          <a href="${SITE_URL}/no/" style="color:#93c5fd;margin-right:12px">Norge (/no)</a>
          <a href="${SITE_URL}/en/" style="color:#93c5fd;margin-right:12px">Worldwide (/en)</a>
          <a href="${SITE_URL}/sao-sebastiao/" style="color:#93c5fd;margin-right:12px">São Sebastião - SP</a>
          <a href="${SITE_URL}/krakow/" style="color:#93c5fd;margin-right:12px">Kraków / Mogilany</a>
          <a href="${SITE_URL}/oslo/" style="color:#93c5fd">Oslo, Norway</a>
        </nav>
      </main>
    </noscript>`;
}

function applyCityMeta(baseHtml, city) {
  const canonicalUrl = `${SITE_URL}/${city.slug}/`;
  let html = baseHtml;

  // City pages are dedicated local landing pages with self-canonical (strip root hreflang block)
  html = html.replace(/\s*<!-- Multilingual Hreflang Directives -->[\s\S]*?(?=\s*<!-- Open Graph)/, '\n');

  html = html.replace(/<html lang="[^"]*"/, `<html lang="${city.htmlLang}"`);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(city.title)}</title>`);
  html = html.replace(/<meta name="title" content="[^"]*" \/>/, `<meta name="title" content="${escapeHtml(city.title)}" />`);
  html = html.replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${escapeHtml(city.desc)}" />`);
  html = html.replace(/<meta name="keywords" content="[^"]*" \/>/, `<meta name="keywords" content="${escapeHtml(city.keywords)}" />`);
  html = html.replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonicalUrl}" />`);
  html = html.replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonicalUrl}" />`);
  html = html.replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${escapeHtml(city.title)}" />`);
  html = html.replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${escapeHtml(city.desc)}" />`);
  html = html.replace(/<meta property="og:image:alt" content="[^"]*" \/>/, `<meta property="og:image:alt" content="${escapeHtml(city.title)}" />`);
  html = html.replace(/<meta property="og:locale" content="[^"]*" \/>/, `<meta property="og:locale" content="${city.ogLocale}" />`);
  html = html.replace(/(?:    <meta property="og:locale:alternate" content="[^"]*" \/>\r?\n?)+/, '');
  html = html.replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${escapeHtml(city.title)}" />`);
  html = html.replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${escapeHtml(city.desc)}" />`);
  html = html.replace(/<meta name="twitter:image:alt" content="[^"]*" \/>/, `<meta name="twitter:image:alt" content="${escapeHtml(city.title)}" />`);

  const jsonLd = buildCityJsonLd(city, canonicalUrl);
  html = html.replace(
    /<!-- SEO_JSONLD_START -->[\s\S]*?<!-- SEO_JSONLD_END -->/,
    `<!-- SEO_JSONLD_START -->\n    <script type="application/ld+json">\n${jsonLd}\n    </script>\n    <!-- SEO_JSONLD_END -->`
  );

  html = html.replace(
    /<!-- SEO_NOSCRIPT_START -->[\s\S]*?<!-- SEO_NOSCRIPT_END -->/,
    `<!-- SEO_NOSCRIPT_START -->\n    ${buildCityNoscript(city)}\n    <!-- SEO_NOSCRIPT_END -->`
  );

  return html;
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
  fs.writeFileSync(path.join(targetDir, 'index.html'), applyCityMeta(baseHtml, city), 'utf8');
  console.log(`Generated ${city.slug}/index.html -> ${SITE_URL}/${city.slug}/ (full Bookei UI + local SEO)`);
}

// Dedicated English pricing landing page (/en/pricing/)
const enPricingMeta = {
  ...LOCALES.en,
  canonical: `${SITE_URL}/en/pricing/`,
  title: 'Bookei Pricing | Solo $9, Studio $27, Clinic $79/mo — 0% Commission',
  desc: 'Compare Bookei plans: Solo ($9/mo, 1 pro), Studio ($27/mo, up to 5 pros), and Clinic ($79/mo, up to 15 pros) billed in 9 currencies (USD, EUR, GBP, AUD, CAD, AED, NOK, PLN, BRL) with automated reminders, waitlist, self-service cancel links, and 0% booking commission.',
  h1: 'Bookei Pricing — Solo $9, Studio $27, Clinic $79/mo',
  noscriptSummary: 'Simple flat monthly pricing with 0% booking commission and a 7-day free trial. Solo $9/mo (1 pro), Studio $27/mo (up to 5 pros), Clinic $79/mo (up to 15 pros). Available in USD, EUR, GBP, AUD, CAD, AED, NOK, PLN, and BRL.',
};
const enPricingDir = path.join(DIST_DIR, 'en', 'pricing');
fs.mkdirSync(enPricingDir, { recursive: true });
fs.writeFileSync(path.join(enPricingDir, 'index.html'), applyLocaleMeta(baseHtml, enPricingMeta, enPricingMeta.canonical), 'utf8');
console.log(`Generated en/pricing/index.html -> ${enPricingMeta.canonical}`);

// Dedicated Clinics niche landing page (/en/clinics/) — hides $9 Solo anchor
const clinicsMeta = {
  ...LOCALES.en,
  canonical: `${SITE_URL}/en/clinics/`,
  title: 'Bookei for Clinics | Online Booking for Physio, Osteo, Chiro & Wellness — 0% Commission',
  desc: 'Online booking built for physio, osteo, chiro, and wellness clinics (3–15 practitioners): pre-visit intake & consent forms, private session notes, automated reminders, self-cancel cutoffs, and waitlist. Studio $27/mo, Clinic $79/mo.',
  keywords: 'physiotherapy booking software, osteopathy clinic scheduling, chiropractic online booking, wellness clinic booking system, intake forms, clinic waitlist, Jane alternative, Cliniko alternative, Fresha alternative 0% commission',
  h1: 'Bookei for Clinics — Online booking built for physio, osteo & wellness teams',
  noscriptSummary: 'Flat monthly online booking for multi-practitioner clinics (3–15 staff) with pre-visit intake & consent forms, private session notes, automated reminders, self-service cancel cutoffs, and automatic waitlist. Studio $27/mo (up to 5 practitioners), Clinic $79/mo (up to 15 practitioners). 0% commission.',
  faqs: [
    {
      q: 'Is Bookei a certified medical EHR?',
      a: 'No. Bookei handles online booking, pre-visit intake questions, timestamped consent, self-service cancel links, waitlists, and concise session notes — without heavy EHR setup.',
    },
    {
      q: 'How much does Bookei for Clinics cost?',
      a: 'Studio is $27/mo (up to 5 practitioners) and Clinic is $79/mo (up to 15 practitioners), flat rate with 0% booking commission in 9 currencies.',
    },
    {
      q: 'Does Bookei charge per practitioner or take commission?',
      a: 'Never. Every plan is a flat monthly price with 0% commission on your appointments.',
    },
  ],
};
const clinicsJsonLd = JSON.stringify(
  {
    '@context': 'https://schema.org',
    '@graph': [
      ORGANIZATION_SCHEMA,
      {
        '@type': 'SoftwareApplication',
        name: 'Bookei for Clinics',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        inLanguage: 'en',
        url: clinicsMeta.canonical,
        image: `${SITE_URL}/images/alansm-booking-weekly-schedule.png`,
        description: clinicsMeta.desc,
        provider: { '@id': 'https://alansmsolutions.com/#organization' },
        offers: [
          {
            '@type': 'Offer',
            name: clinicsMeta.studioOffer.name,
            price: clinicsMeta.studioOffer.price,
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
            url: clinicsMeta.appUrl,
            description: clinicsMeta.studioOffer.desc,
          },
          {
            '@type': 'Offer',
            name: clinicsMeta.clinicOffer.name,
            price: clinicsMeta.clinicOffer.price,
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
            url: clinicsMeta.appUrl,
            description: clinicsMeta.clinicOffer.desc,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        inLanguage: 'en',
        mainEntity: clinicsMeta.faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  },
  null,
  2
);
let clinicsHtml = applyLocaleMeta(baseHtml, clinicsMeta, clinicsMeta.canonical);
clinicsHtml = clinicsHtml.replace(
  /<!-- SEO_JSONLD_START -->[\s\S]*?<!-- SEO_JSONLD_END -->/,
  `<!-- SEO_JSONLD_START -->\n    <script type="application/ld+json">\n${clinicsJsonLd}\n    </script>\n    <!-- SEO_JSONLD_END -->`
);
const clinicsDir = path.join(DIST_DIR, 'en', 'clinics');
fs.mkdirSync(clinicsDir, { recursive: true });
fs.writeFileSync(path.join(clinicsDir, 'index.html'), clinicsHtml, 'utf8');
console.log(`Generated en/clinics/index.html -> ${clinicsMeta.canonical}`);

// High-intent clinic competitor comparison pages
const COMPETITOR_SEO_PAGES = [
  {
    slug: 'cliniko-alternative',
    title: 'Cliniko Alternative for Clinics | Flat $79/mo, 0% Commission — Bookei',
    desc: 'Looking for a simpler, flat-rate Cliniko alternative? Bookei covers up to 5 practitioners at $27/mo or up to 15 at $79/mo with intake forms, consent, private session notes, reminders, and waitlist.',
    keywords: 'Cliniko alternative, Cliniko pricing comparison, flat rate physiotherapy booking software, osteo clinic scheduling, chiro online booking, clinic waitlist, intake forms',
    h1: 'A lighter, flat-rate Cliniko alternative for clinics',
    noscriptSummary: 'Flat monthly online booking for physio, osteo, chiro, and wellness clinics (3–15 practitioners) without per-practitioner seat fees. Studio $27/mo (up to 5 pros), Clinic $79/mo (up to 15 pros). Includes intake & consent forms, private session notes, reminders, self-cancel cutoffs, and automatic waitlist.',
    faqs: [
      {
        q: 'How does Bookei pricing compare to Cliniko for a growing clinic?',
        a: 'Bookei charges a flat monthly rate — Studio is $27/mo for up to 5 practitioners and Clinic is $79/mo for up to 15 practitioners, with 0% booking commission.',
      },
      {
        q: 'Is Bookei a full replacement for Cliniko’s medical EHR?',
        a: 'No. Cliniko is a full practice-management and EHR suite. Bookei focuses on fast daily booking, pre-visit intake & consent, concise private session notes, reminders, self-cancel cutoffs, and automatic waitlists.',
      },
      {
        q: 'Can I migrate my services and team from Cliniko?',
        a: 'Yes. You can add your services, practitioners, and hours in under 10 minutes, and Multi-Clinic rollouts include hands-on migration support.',
      },
    ],
  },
  {
    slug: 'jane-app-alternative',
    title: 'Jane App Alternative for Clinics | Flat $79/mo, 0% Commission — Bookei',
    desc: 'Searching for a simpler Jane App alternative without per-practitioner multipliers? Bookei offers flat pricing ($27 Studio / $79 Clinic) with intake forms, consent, session notes, reminders, and waitlist.',
    keywords: 'Jane App alternative, JaneApp alternative for physiotherapy, simpler Jane alternative, flat rate clinic scheduling, osteopathy booking software, chiro scheduling app',
    h1: 'A faster, flat-rate Jane App alternative for clinics',
    noscriptSummary: 'Replace base-plus-practitioner fees with flat monthly pricing: Studio $27/mo (up to 5 pros) or Clinic $79/mo (up to 15 pros), billed in 9 currencies. Pre-visit intake & consent, private session notes, automated reminders, and waitlist — live in under 10 minutes.',
    faqs: [
      {
        q: 'Why switch from Jane App to Bookei?',
        a: 'Clinics outside North American insurance billing often pay per-practitioner rates for EHR features they do not use. Bookei keeps scheduling, intake, consent, reminders, notes, and waitlist fast and flat-priced.',
      },
      {
        q: 'Do my patients need to create an account or download an app?',
        a: 'No. Patients open your clinic’s branded booking link on any phone or desktop, complete intake questions and consent, and confirm in seconds.',
      },
      {
        q: 'How much does Bookei cost for 8–15 practitioners?',
        a: 'The Clinic plan is a flat $79/mo for up to 15 practitioners with 0% booking commission, billed in 9 currencies.',
      },
    ],
  },
  {
    slug: 'fresha-alternative',
    title: 'Fresha Alternative for Clinics | 0% Commission, No Marketplace — Bookei',
    desc: 'Tired of Fresha marketplace fees and competing listings next to your clinic? Bookei gives you a standalone booking link, 0% commission always, intake & consent forms, session notes, and waitlist.',
    keywords: 'Fresha alternative for clinics, Fresha alternative 0% commission, no marketplace booking software, physiotherapy booking without commission, wellness clinic scheduling',
    h1: 'A 0% commission Fresha alternative for clinics',
    noscriptSummary: 'Own your patient relationship with a standalone booking link that never displays competing clinics or takes marketplace commissions. Studio $27/mo (up to 5 pros), Clinic $79/mo (up to 15 pros) with intake & consent forms, private session notes, reminders, and automatic waitlist.',
    faqs: [
      {
        q: 'Does Bookei ever charge commission on new patients?',
        a: 'Never. Whether a patient finds you on Google Maps, Instagram, or referrals, Bookei charges 0% commission — only your flat monthly plan.',
      },
      {
        q: 'Will Bookei show other clinics to my patients?',
        a: 'No. Bookei is not a consumer marketplace. Your booking link only shows your clinic, services, practitioners, and intake form.',
      },
      {
        q: 'Can I set cancellation cutoffs and fill freed slots automatically?',
        a: 'Yes. Every booking includes a signed self-service cancel link respecting your cutoff window (0–168 hours), and cancellations automatically alert up to 3 waitlisted patients.',
      },
    ],
  },
];

for (const page of COMPETITOR_SEO_PAGES) {
  const canonical = `${SITE_URL}/en/${page.slug}/`;
  const pageMeta = { ...LOCALES.en, ...page, canonical };
  const pageJsonLd = JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@graph': [
        ORGANIZATION_SCHEMA,
        {
          '@type': 'SoftwareApplication',
          name: `Bookei — ${page.slug.replace(/-/g, ' ')}`,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          inLanguage: 'en',
          url: canonical,
          image: `${SITE_URL}/images/alansm-booking-weekly-schedule.png`,
          description: page.desc,
          provider: { '@id': 'https://alansmsolutions.com/#organization' },
          offers: [
            {
              '@type': 'Offer',
              name: pageMeta.studioOffer.name,
              price: pageMeta.studioOffer.price,
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
              url: pageMeta.appUrl,
              description: pageMeta.studioOffer.desc,
            },
            {
              '@type': 'Offer',
              name: pageMeta.clinicOffer.name,
              price: pageMeta.clinicOffer.price,
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
              url: pageMeta.appUrl,
              description: pageMeta.clinicOffer.desc,
            },
          ],
        },
        {
          '@type': 'FAQPage',
          inLanguage: 'en',
          mainEntity: page.faqs.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        },
      ],
    },
    null,
    2
  );
  let pageHtml = applyLocaleMeta(baseHtml, pageMeta, canonical);
  pageHtml = pageHtml.replace(
    /<!-- SEO_JSONLD_START -->[\s\S]*?<!-- SEO_JSONLD_END -->/,
    `<!-- SEO_JSONLD_START -->\n    <script type="application/ld+json">\n${pageJsonLd}\n    </script>\n    <!-- SEO_JSONLD_END -->`
  );
  const outDir = path.join(DIST_DIR, 'en', page.slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), pageHtml, 'utf8');
  console.log(`Generated en/${page.slug}/index.html -> ${canonical}`);
}
