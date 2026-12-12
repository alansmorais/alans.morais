import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(import.meta.dirname, '..', 'dist');
const ROOT_HTML_PATH = path.join(DIST_DIR, 'index.html');

const ORGANIZATION_SCHEMA = {
  '@type': 'Organization',
  '@id': 'https://alansmsolutions.com/#organization',
  name: 'AlanSM Solutions',
  url: 'https://alansmsolutions.com/',
  logo: 'https://bookei.alansmsolutions.com/images/bookei-logo.png',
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
      streetAddress: 'Gaj, gmina Mogilany',
      addressLocality: 'Kraków / Mogilany',
      addressRegion: 'Małopolska',
      postalCode: '32-031',
      addressCountry: 'PL',
    },
    {
      '@type': 'PostalAddress',
      streetAddress: 'Alameda Santana - Pontal da Cruz',
      addressLocality: 'São Sebastião',
      addressRegion: 'SP',
      postalCode: '11600-000',
      addressCountry: 'BR',
    },
  ],
  areaServed: ['PL', 'BR', 'ES', 'PT', 'MX', 'AR', 'CO', 'US', 'GB', 'EU'],
};

const LOCALES = {
  pl: {
    htmlLang: 'pl',
    ogLocale: 'pl_PL',
    altLocales: ['pt_BR', 'es_ES', 'en_US'],
    canonical: 'https://bookei.alansmsolutions.com/pl/',
    appUrl: 'https://alansmsolutions.com/rezerwacje/',
    title: 'Bookei | System Rezerwacji Online dla Firm — 0% Prowizji, 7 Dni Za Darmo',
    desc: 'Bookei od AlanSM Solutions: własna strona rezerwacji online, grafik tygodniowy i panel firmy z 0% prowizji. Testuj 7 dni za darmo bez karty — Solo od 20 zł/mies. przez BLIK, Studio (3–5 specjalistów) 99 zł/mies.',
    keywords: 'Bookei, system rezerwacji online, kalendarz rezerwacji bez prowizji, rezerwacje online barbershop, system rezerwacji salon fryzjerski, salon kosmetyczny rezerwacje, kalendarz wizyt BLIK, alternatywa dla Booksy, Kraków, Gaj, Mogilany, Małopolska, Polska',
    imageAlt: 'Bookei — grafik tygodniowy i panel rezerwacji online dla salonów i gabinetów',
    currency: 'PLN',
    soloOffer: { name: 'Bookei Solo (1 specjalista — oferta startowa)', price: '20.00', desc: '7 dni za darmo bez karty. Oferta startowa 20 zł/mies. (cena regularna 29 zł/mies.) przez BLIK na telefon, 0% prowizji.' },
    studioOffer: { name: 'Bookei Studio (3–5 specjalistów)', price: '99.00', desc: 'Do 5 specjalistów z osobnymi grafikami, rolami zespołu i własną stroną rezerwacji. 0% prowizji.' },
    h1: 'Bookei — Twój klient umawia się sam. Ty tylko pracujesz.',
    noscriptSummary: 'System rezerwacji online dla barbershopów, salonów urody, klinik i gabinetów w Polsce. 7 dni za darmo bez karty kredytowej, 0% prowizji od wizyt. Plan Solo od 20 zł/mies. (BLIK), Plan Studio (3–5 specjalistów) 99 zł/mies.',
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
  br: {
    htmlLang: 'pt-BR',
    ogLocale: 'pt_BR',
    altLocales: ['pl_PL', 'es_ES', 'en_US'],
    canonical: 'https://bookei.alansmsolutions.com/br/',
    appUrl: 'https://alansmsolutions.com/bookei/',
    title: 'Bookei | Sistema de Agendamento Online — 0% Comissão, 7 Dias Grátis',
    desc: 'Bookei da AlanSM Solutions: página própria de agendamento online, agenda semanal e painel completo sem comissão (0%). Teste 7 dias grátis sem cartão — Solo a partir de R$ 20/mês via Pix, Studio (3 a 5 profissionais) R$ 150/mês.',
    keywords: 'Bookei, sistema de agendamento online, agenda online barbearia, agendamento salão de beleza, clínica de estética agendamento, link de agendamento whatsapp, agendamento sem comissão Pix, Pontal da Cruz, São Sebastião SP, Litoral Norte SP, Brasil',
    imageAlt: 'Bookei — agenda semanal e painel de agendamento online para salões e barbearias',
    currency: 'BRL',
    soloOffer: { name: 'Bookei Solo (1 profissional — oferta fundadora)', price: '20.00', desc: '7 dias grátis sem cartão. Oferta fundadora R$ 20/mês (valor regular R$ 29/mês) via Pix, 0% de comissão.' },
    studioOffer: { name: 'Bookei Studio (3 a 5 profissionais)', price: '150.00', desc: 'Até 5 profissionais com agendas independentes, gestão de equipe e página pública personalizada. 0% de comissão.' },
    h1: 'Bookei — Agenda cheia, menos faltas. Você só atende.',
    noscriptSummary: 'Sistema de agendamento online para barbearias, salões de beleza, clínicas e autônomos no Brasil. 7 dias grátis sem cartão de crédito e 0% de comissão. Plano Solo a partir de R$ 20/mês via Pix e Plano Studio (3 a 5 profissionais) R$ 150/mês.',
    ctaLabel: 'Testar Bookei 7 dias grátis',
    faqs: [
      {
        q: 'Como funciona o teste grátis de 7 dias do Bookei?',
        a: 'Você cria sua conta em poucos minutos sem cartão de crédito e usa todos os recursos por 7 dias completos: página pública de agendamento, agenda semanal e painel administrativo.',
      },
      {
        q: 'Quanto custa o Bookei após os 7 dias grátis?',
        a: 'O plano Solo custa R$ 20/mês na oferta fundadora para os 10 primeiros clientes (regular R$ 29/mês) e o plano Studio para 3 a 5 profissionais custa R$ 150/mês, via Pix e com 0% de comissão.',
      },
      {
        q: 'Meu cliente precisa baixar aplicativo para agendar?',
        a: 'Não. Ele acessa seu link pelo navegador do celular, escolhe o serviço, o profissional e o horário disponível em segundos.',
      },
    ],
  },
  es: {
    htmlLang: 'es',
    ogLocale: 'es_ES',
    altLocales: ['pt_BR', 'pl_PL', 'en_US'],
    canonical: 'https://bookei.alansmsolutions.com/es/',
    appUrl: 'https://alansmsolutions.com/bookei/',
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
    altLocales: ['pl_PL', 'pt_BR', 'es_ES'],
    canonical: 'https://bookei.alansmsolutions.com/en/',
    appUrl: 'https://alansmsolutions.com/bookei/',
    title: 'Bookei | Online Booking System for Businesses — 0% Commission, 7 Days Free',
    desc: 'Bookei by AlanSM Solutions: branded online booking page, weekly team calendar, and client dashboard with 0% booking commission. Start your 7-day free trial — Solo $9/mo, Studio (3–5 pros) $27/mo.',
    keywords: 'Bookei, online booking system, appointment scheduling software, barbershop booking app, salon scheduling calendar, 0% commission booking software, clinic appointment system',
    imageAlt: 'Bookei — weekly team schedule and online booking dashboard',
    currency: 'USD',
    soloOffer: { name: 'Bookei Solo (1 professional)', price: '9.00', desc: '7 days free, no credit card required. Flat $9/month with 0% booking commission.' },
    studioOffer: { name: 'Bookei Studio (3 to 5 professionals)', price: '27.00', desc: 'Up to 5 professionals with individual schedules, role-based access, and branded public booking page. 0% commission.' },
    h1: 'Bookei — Full calendar, fewer no-shows. You just show up.',
    noscriptSummary: 'Online booking system for barbershops, beauty salons, clinics, and independent professionals. 7-day free trial with no credit card and 0% booking commission. Solo plan $9/mo and Studio plan (3–5 professionals) $27/mo.',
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
          '@id': 'https://bookei.alansmsolutions.com/#website',
          name: 'Bookei by AlanSM Solutions',
          url: 'https://bookei.alansmsolutions.com/',
          publisher: { '@id': 'https://alansmsolutions.com/#organization' },
          inLanguage: ['pl', 'pt-BR', 'es', 'en'],
        },
        {
          '@type': 'SoftwareApplication',
          name: 'Bookei',
          alternateName: 'Bookei by AlanSM Solutions',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          inLanguage: meta.htmlLang,
          url: canonicalUrl,
          image: 'https://bookei.alansmsolutions.com/images/alansm-booking-weekly-schedule.png',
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
          <a href="https://bookei.alansmsolutions.com/pl/" style="color:#93c5fd;margin-right:12px">Polski (/pl)</a>
          <a href="https://bookei.alansmsolutions.com/br/" style="color:#93c5fd;margin-right:12px">Português (/br)</a>
          <a href="https://bookei.alansmsolutions.com/es/" style="color:#93c5fd;margin-right:12px">Español (/es)</a>
          <a href="https://bookei.alansmsolutions.com/en/" style="color:#93c5fd">English (/en)</a>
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

const baseHtml = fs.readFileSync(ROOT_HTML_PATH, 'utf8');

// Populate root dist/index.html with complete English x-default structured data & noscript fallback
const rootHtml = applyLocaleMeta(baseHtml, LOCALES.en, 'https://bookei.alansmsolutions.com/');
fs.writeFileSync(ROOT_HTML_PATH, rootHtml, 'utf8');
console.log('Updated root index.html -> https://bookei.alansmsolutions.com/');

for (const [folder, meta] of Object.entries(LOCALES)) {
  const html = applyLocaleMeta(baseHtml, meta, meta.canonical);
  const targetDir = path.join(DIST_DIR, folder);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
  console.log(`Generated ${folder}/index.html -> ${meta.canonical}`);
}
