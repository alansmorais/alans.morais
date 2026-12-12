import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(import.meta.dirname, '..', 'dist');
const ROOT_HTML_PATH = path.join(DIST_DIR, 'index.html');

const LOCALES = {
  pl: {
    htmlLang: 'pl',
    ogLocale: 'pl_PL',
    canonical: 'https://alansmsolutions.com/pl/',
    title: 'AlanSM Solutions | Automatyzacja, Systemy Bez Prowizji (0%) i CRM | Kraków & São Sebastião',
    desc: 'AlanSM Solutions buduje niezależne systemy rezerwacji i platformy DeliveryHub bez prowizji (0%) dla branży usługowej i gastro w Europie i LATAM. Kraków, Polska & São Sebastião, Brazylia.'
  },
  br: {
    htmlLang: 'pt-BR',
    ogLocale: 'pt_BR',
    canonical: 'https://alansmsolutions.com/br/',
    title: 'AlanSM Solutions | Automação Comercial, Sistemas de Agendamento (0%) e DeliveryHub',
    desc: 'AlanSM Solutions cria sistemas próprios de agendamento online (AlanSM Booking), plataformas DeliveryHub sem comissão (0%) e automações CRM para empresas no Brasil e Europa.'
  },
  es: {
    htmlLang: 'es',
    ogLocale: 'es_ES',
    canonical: 'https://alansmsolutions.com/es/',
    title: 'AlanSM Solutions | Automatización de Negocios, Sistemas de Reservas (0%) y DeliveryHub',
    desc: 'AlanSM Solutions desarrolla sistemas propios de reservas online (AlanSM Booking), plataformas DeliveryHub sin comisiones (0%) y automatizaciones CRM para empresas.'
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    canonical: 'https://alansmsolutions.com/en/',
    title: 'AlanSM Solutions | Business Automation, 0% Commission Booking Systems & DeliveryHub',
    desc: 'AlanSM Solutions builds independent online booking systems (AlanSM Booking), 0% commission DeliveryHub food ordering platforms, and CRM automation for Europe and LATAM.'
  }
};

const baseHtml = fs.readFileSync(ROOT_HTML_PATH, 'utf8');

for (const [folder, meta] of Object.entries(LOCALES)) {
  let html = baseHtml;
  html = html.replace(/<html lang="[^"]*"/, `<html lang="${meta.htmlLang}"`);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${meta.title}</title>`);
  html = html.replace(/<meta name="title" content="[^"]*" \/>/, `<meta name="title" content="${meta.title}" />`);
  html = html.replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${meta.desc}" />`);
  html = html.replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${meta.canonical}" />`);
  html = html.replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${meta.canonical}" />`);
  html = html.replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${meta.title}" />`);
  html = html.replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${meta.desc}" />`);
  html = html.replace(/<meta property="og:locale" content="[^"]*" \/>/, `<meta property="og:locale" content="${meta.ogLocale}" />`);

  const targetDir = path.join(DIST_DIR, folder);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
  console.log(`Generated ${folder}/index.html -> ${meta.canonical}`);
}
