import { BookeiLanguage } from './cleanLandingData';

export type CitySeoKey = 'sao-sebastiao' | 'krakow' | 'oslo';

export interface CitySeoConfig {
  slug: CitySeoKey;
  lang: BookeiLanguage;
  seo: {
    title: string;
    desc: string;
    locale: string;
    htmlLang: string;
    canonical: string;
  };
  hero: {
    eyebrow: string;
    titleMain: string;
    titleAccent: string;
    subtitle: string;
  };
  localSection: {
    badge: string;
    title: string;
    subtitle: string;
    areasTitle: string;
    areas: string[];
    addressNote: string;
  };
}

export const CITY_SEO_DATA: Record<CitySeoKey, CitySeoConfig> = {
  'sao-sebastiao': {
    slug: 'sao-sebastiao',
    lang: 'br',
    seo: {
      title: 'Sistema de Agendamento Online em São Sebastião - SP | Bookei (0% Comissão)',
      desc: 'Bookei em São Sebastião - SP (Pontal da Cruz, Centro, Maresias, Boiçucanga e Ilhabela): página própria de agendamento online e agenda semanal com 0% comissão. Teste 7 dias grátis, depois R$ 20/mês no Pix automático (Asaas).',
      locale: 'pt_BR',
      htmlLang: 'pt-BR',
      canonical: 'https://bookei.app.br/sao-sebastiao/',
    },
    hero: {
      eyebrow: 'SÃO SEBASTIÃO - SP · PONTAL DA CRUZ & LITORAL NORTE',
      titleMain: 'Agendamento online em São Sebastião.',
      titleAccent: '0% de comissão.',
      subtitle:
        'Tenha sua própria página de agendamento 24h conectada ao WhatsApp, Instagram e Google Maps — feita para barbearias, salões, clínicas de estética e autônomos em Pontal da Cruz, Centro, Maresias, Boiçucanga e Ilhabela.',
    },
    localSection: {
      badge: 'Atendimento local · Litoral Norte SP',
      title: 'Feito para negócios de São Sebastião, Ilhabela e região',
      subtitle:
        'Suporte direto em português a partir da nossa base em Alameda Santana – Pontal da Cruz, São Sebastião - SP, com cobrança simples via Pix automático (Asaas) e 0% de comissão.',
      areasTitle: 'Bairros e cidades atendidas',
      areas: [
        'Pontal da Cruz',
        'Centro de São Sebastião',
        'São Francisco',
        'Porto Grande',
        'Topolândia',
        'Barequeçaba',
        'Guaecá',
        'Toque-Toque',
        'Maresias',
        'Boiçucanga',
        'Cambury',
        'Juquehy',
        'Barra do Sahy',
        'Ilhabela',
        'Caraguatatuba',
      ],
      addressNote: 'Base local: Alameda Santana - Pontal da Cruz, São Sebastião - SP · 11600-000',
    },
  },
  krakow: {
    slug: 'krakow',
    lang: 'pl',
    seo: {
      title: 'System Rezerwacji Online Kraków, Gaj i Mogilany | Bookei — 0% Prowizji',
      desc: 'Bookei w Krakowie, Gaju, Mogilanach i Małopolsce: własna strona rezerwacji online i grafik tygodniowy z 0% prowizji. 7 dni za darmo bez karty, potem od 20 zł/mies. przez BLIK (Studio 3–5 osób: 99 zł/mies.).',
      locale: 'pl_PL',
      htmlLang: 'pl',
      canonical: 'https://bookei.app.br/krakow/',
    },
    hero: {
      eyebrow: 'KRAKÓW · GAJ, MOGILANY, WIELICZKA & MAŁOPOLSKA',
      titleMain: 'Rezerwacje online w Krakowie.',
      titleAccent: 'Zawsze 0% prowizji.',
      subtitle:
        'Własna strona rezerwacji 24/7 pod Twoją marką do Google Maps i Instagrama — idealna dla barbershopów, salonów fryzjerskich, gabinetów kosmetycznych i fizjoterapeutów w Krakowie, Gaju, Mogilanach i Wieliczce.',
    },
    localSection: {
      badge: 'Lokalne wsparcie · Małopolska',
      title: 'System rezerwacji dla salonów i gabinetów z Krakowa i okolic',
      subtitle:
        'Rozwijany lokalnie w Gaju (gmina Mogilany pod Krakowem) — wygodna płatność BLIK od 20 zł/mies. w ofercie startowej, 0% prowizji i bezpośredni kontakt po polsku.',
      areasTitle: 'Obsługiwane dzielnice i gminy',
      areas: [
        'Kraków Stare Miasto',
        'Kazimierz',
        'Podgórze',
        'Ruczaj',
        'Dębniki',
        'Krowodrza',
        'Nowa Huta',
        'Swoszowice',
        'Gaj',
        'Mogilany',
        'Wieliczka',
        'Skawina',
        'Świątniki Górne',
        'Libertów',
        'Myślenice',
      ],
      addressNote: 'Lokalizacja: Gaj, gmina Mogilany / Kraków, Małopolska · 32-031',
    },
  },
  oslo: {
    slug: 'oslo',
    lang: 'no',
    seo: {
      title: 'Online Bookingsystem i Oslo | Bookei — 0% Provisjon, 7 Dager Gratis',
      desc: 'Bookei i Oslo (Grünerløkka, Majorstuen, Frogner, Sentrum, Bærum & Asker): egen bookingside, ukeskalender og kundepanel med 0% provisjon. Prøv 7 dager gratis uten kort — Solo 99 kr/mnd, Studio (3–5 spesialister) 299 kr/mnd.',
      locale: 'nb_NO',
      htmlLang: 'nb-NO',
      canonical: 'https://bookei.app.br/oslo/',
    },
    hero: {
      eyebrow: 'OSLO · GRÜNERLØKKA, MAJORSTUEN, FROGNER & BÆRUM',
      titleMain: 'Online bookingsystem i Oslo.',
      titleAccent: 'Alltid 0% provisjon.',
      subtitle:
        'Din egen merkede bookingside og ukeskalender for frisører, barbershops, skjønnhetssalonger, klinikker og terapeuter i Oslo og Viken. Prøv 7 dager gratis uten kort — fast pris fra 99 kr/mnd.',
    },
    localSection: {
      badge: 'Oslo & Viken · Norge',
      title: 'Bygget for salonger, barbershops og klinikker i hele Oslo',
      subtitle:
        'Koble Bookei rett til Google Bedriftsprofil (Google Maps) og Instagram-bio. Kundene bestiller på 15 sekunder rett i mobilen uten app — tilgjengelig på både norsk og engelsk.',
      areasTitle: 'Bydeler og områder vi dekker rundt Oslo',
      areas: [
        'Oslo Sentrum',
        'Grünerløkka',
        'Majorstuen',
        'Frogner',
        'Bislett',
        'St. Hanshaugen',
        'Aker Brygge',
        'Bjørvika',
        'Tøyen',
        'Sagene',
        'Nydalen',
        'Bærum / Sandvika',
        'Asker',
        'Lillestrøm',
        'Drammen',
      ],
      addressNote: 'Oslo, Norway · 0% commission online booking for local & international clients',
    },
  },
};

export function getCityFromPath(pathname: string): CitySeoKey | null {
  const path = String(pathname || '').toLowerCase();
  if (path === '/sao-sebastiao' || path.startsWith('/sao-sebastiao/')) return 'sao-sebastiao';
  if (path === '/krakow' || path.startsWith('/krakow/')) return 'krakow';
  if (path === '/oslo' || path.startsWith('/oslo/')) return 'oslo';
  return null;
}
