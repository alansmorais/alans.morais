import { Language } from '../types';

export type BookeiLanguage = Language | 'no';

export interface CleanFeatureTab {
  id: 'site' | 'schedule' | 'services' | 'hours' | 'clients' | 'billing';
  label: string;
  title: string;
  desc: string;
  bullets: string[];
  replaces: string;
}

export interface CleanStep {
  number: string;
  title: string;
  desc: string;
  pills: string[];
}

export interface CleanSegmentCard {
  id: string;
  title: string;
  desc: string;
  tag: string;
  image: string;
}

export interface CleanHeroSegmentPreset {
  id: string;
  label: string;
  studioName: string;
  service1: string;
  price1: string;
  service2: string;
  price2: string;
  bookingClient: string;
  bookingDetail: string;
}

export interface CleanPricingTier {
  id: 'solo' | 'studio' | 'clinic' | 'custom';
  name: string;
  badge?: string;
  price: string;
  period: string;
  regularPriceNote?: string;
  staffLimit: string;
  desc: string;
  cta: string;
  features: string[];
}

export interface CleanFaqItem {
  q: string;
  a: string;
}

export interface CleanPortfolioItem {
  name: string;
  role: string;
  category: 'booking' | 'beauty' | 'web';
  categoryLabel: string;
  desc: string;
  url: string;
  image: string;
}

export interface CleanLandingContent {
  nav: {
    features: string;
    segments: string;
    howItWorks: string;
    pricing: string;
    portfolio: string;
    faq: string;
    signIn: string;
    cta: string;
  };
  hero: {
    proofPillStrong: string;
    proofPillText: string;
    eyebrow: string;
    titleMain: string;
    titleAccent: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    microcopy: string;
    viewAsLabel: string;
    workflowTabs: { id: 'booking' | 'calendar' | 'dashboard'; label: string }[];
    presets: CleanHeroSegmentPreset[];
    mockupPaymentBadge: string;
    mockupPushTitle: string;
    mockupConfirmBadge: string;
    mockupServiceTitle: string;
  };
  comparison: {
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    subtitle: string;
    withoutTitle: string;
    withoutBadge: string;
    withoutMessages: string[];
    withoutFoot: string;
    withTitle: string;
    withBadge: string;
    withBookings: { time: string; client: string; service: string; status: string }[];
    withFoot: string;
    cta: string;
  };
  howItWorks: {
    eyebrow: string;
    titleMain: string;
    titleAccent: string;
    steps: CleanStep[];
    urlPill: string;
    publishedBadge: string;
    confirmedBadge: string;
    zeroFeeBadge: string;
    cta: string;
  };
  segments: {
    eyebrow: string;
    titleMain: string;
    titleAccent: string;
    subtitle: string;
    cardCta: string;
    items: CleanSegmentCard[];
  };
  features: {
    titleMain: string;
    titleAccent: string;
    subtitle: string;
    replacesLabel: string;
    tabs: CleanFeatureTab[];
    cta: string;
  };
  pricing: {
    eyebrow: string;
    titleMain: string;
    titleAccent: string;
    subtitle: string;
    tiers: CleanPricingTier[];
    roiBannerStrong: string;
    roiBannerText: string;
    paymentNote: string;
  };
  portfolio: {
    eyebrow: string;
    titleMain: string;
    titleAccent: string;
    subtitle: string;
    filters: { id: 'all' | 'booking' | 'beauty' | 'web'; label: string }[];
    visitLabel: string;
    projects: CleanPortfolioItem[];
  };
  faq: {
    titleMain: string;
    titleAccent: string;
    items: CleanFaqItem[];
  };
  footer: {
    tagline: string;
    navTitle: string;
    productTitle: string;
    languagesTitle: string;
    contactTitle: string;
    tryFree: string;
    signIn: string;
    productDetails: string;
    bannerTitle: string;
    bannerSub: string;
    bannerCta: string;
    securityNote: string;
    rights: string;
    terms: string;
    privacy: string;
    location: string;
  };
}

export const cleanLandingData: Record<BookeiLanguage, CleanLandingContent> = {
  pl: {
    nav: {
      features: 'Funkcje',
      segments: 'Branże',
      howItWorks: 'Jak to działa',
      pricing: 'Cennik',
      portfolio: 'Realizacje',
      faq: 'FAQ',
      signIn: 'Zaloguj się',
      cta: 'Testuj 7 dni za darmo',
    },
    hero: {
      proofPillStrong: 'Oferta startowa · 10 miejsc',
      proofPillText: 'Solo od 20 zł/mies. przez BLIK · 0% prowizji',
      eyebrow: 'System rezerwacji online dla salonów, gabinetów i specjalistów',
      titleMain: 'Twój klient umawia się sam.',
      titleAccent: 'Ty tylko pracujesz.',
      subtitle:
        'Własna strona rezerwacji, grafik tygodniowy i panel zarządzania zespołem w jednym miejscu. Koniec z traceniem klientów, którzy czekają na odpowiedź.',
      ctaPrimary: 'Testuj 7 dni za darmo',
      ctaSecondary: 'Zobacz cennik',
      microcopy: '7 dni za darmo bez karty płatniczej · uruchomienie w 5 minut · 0% prowizji',
      viewAsLabel: 'Zobacz jako:',
      workflowTabs: [
        { id: 'booking', label: 'Strona klienta' },
        { id: 'calendar', label: 'Grafik tygodniowy' },
        { id: 'dashboard', label: 'Panel firmy' },
      ],
      presets: [
        {
          id: 'barber',
          label: 'Barbershop',
          studioName: 'Barber Studio Kraków',
          service1: 'Strzyżenie męskie + broda',
          price1: '110 zł · 45 min',
          service2: 'Combo Classic',
          price2: '85 zł · 30 min',
          bookingClient: 'Marek Wiśniewski',
          bookingDetail: 'Strzyżenie + broda · Sob 10:30',
        },
        {
          id: 'beauty',
          label: 'Salon urody',
          studioName: 'Atelier Piękna',
          service1: 'Manicure hybrydowy',
          price1: '130 zł · 60 min',
          service2: 'Stylizacja brwi i rzęs',
          price2: '150 zł · 45 min',
          bookingClient: 'Anna Kowalska',
          bookingDetail: 'Manicure hybrydowy · Pt 14:00',
        },
        {
          id: 'clinic',
          label: 'Gabinet / Terapia',
          studioName: 'Gabinet Konsultacji',
          service1: 'Konsultacja indywidualna',
          price1: '200 zł · 50 min',
          service2: 'Sesja kontrolna online',
          price2: '160 zł · 45 min',
          bookingClient: 'Katarzyna Nowak',
          bookingDetail: 'Konsultacja · Czw 11:00',
        },
      ],
      mockupPaymentBadge: '0% prowizji · BLIK',
      mockupPushTitle: 'Nowa rezerwacja online',
      mockupConfirmBadge: 'Termin potwierdzony',
      mockupServiceTitle: 'Wybierz usługę',
    },
    comparison: {
      titlePrefix: '7 na 10 klientów rezygnuje,',
      titleHighlight: 'gdy czeka na odpowiedź',
      titleSuffix: 'w wiadomościach',
      subtitle:
        'Jesteś w trakcie wizyty. Klient nie czeka i rezerwuje u konkurencji. Z Bookei wybiera wolną godzinę od razu na Twojej stronie — 24/7.',
      withoutTitle: 'Bez Bookei',
      withoutBadge: '6 wiadomości czeka',
      withoutMessages: [
        'Hej, masz coś wolnego w sobotę?',
        'A o 15:00 da radę?',
        'Ile kosztuje wizyta u Ani?',
        'Halo, widziałaś moją wiadomość?',
      ],
      withoutFoot: 'Odpisujesz dopiero wieczorem. Połowa klientów już umówiła się gdzie indziej.',
      withTitle: 'Z Bookei',
      withBadge: '0 wiadomości do odpisywania',
      withBookings: [
        { time: 'Sob 09:00', client: 'Katarzyna N.', service: 'Manicure hybrydowy', status: 'Potwierdzona' },
        { time: 'Sob 10:30', client: 'Marek W.', service: 'Strzyżenie męskie', status: 'Potwierdzona' },
        { time: 'Sob 13:00', client: 'Julia K.', service: 'Konsultacja', status: 'Potwierdzona' },
      ],
      withFoot: 'Klienci rezerwują sami przez link w bio. Kalendarz aktualizuje się automatycznie.',
      cta: 'Testuj 7 dni za darmo',
    },
    howItWorks: {
      eyebrow: 'JAK TO DZIAŁA',
      titleMain: 'Od linku w bio do pełnego kalendarza',
      titleAccent: 'w 3 krokach',
      steps: [
        {
          number: '01',
          title: 'Uruchom swoją stronę w 5 minut',
          desc: 'Dodaj nazwę firmy, usługi, ceny i godziny pracy. Twoja prywatna strona rezerwacji jest gotowa od razu — bez pomocy programisty.',
          pills: ['Twoje usługi i ceny', 'Własne logo i kolory', 'Link do Instagrama'],
        },
        {
          number: '02',
          title: 'Klienci rezerwują 24/7 bez dzwonienia',
          desc: 'Udostępnij link na Instagramie, w Google Maps lub na Facebooku. System sam pilnuje wolnych okienek, przerw i dostępności zespołu.',
          pills: ['Brak podwójnych rezerwacji', 'Wybór specjalisty', 'Działa na każdym telefonie'],
        },
        {
          number: '03',
          title: 'Zarządzaj całym biznesem z jednego panelu',
          desc: 'Przejrzysty przegląd dnia, grafik tygodniowy, urlopy, baza klientów i prosta aktywacja BLIK bez ukrytych opłat i prowizji.',
          pills: ['Grafik zespołu', 'Urlopy i blokady', '0% prowizji od wizyt'],
        },
      ],
      urlPill: 'alansmsolutions.com/rezerwacje/?company=twoj-salon',
      publishedBadge: 'Strona opublikowana',
      confirmedBadge: 'Rezerwacja zapisana automatycznie',
      zeroFeeBadge: '0% prowizji od każdej wizyty',
      cta: 'Uruchom 7-dniowy test za darmo',
    },
    segments: {
      eyebrow: 'STWORZONY DLA TWOJEJ BRANŻY',
      titleMain: 'Dopasowany do firm,',
      titleAccent: 'które żyją z kalendarza',
      subtitle: 'Niezależnie czy pracujesz solo, czy zarządzasz zespołem specjalistów — konfiguracja zajmuje kilka minut.',
      cardCta: 'Testuj za darmo →',
      items: [
        {
          id: 'barber',
          title: 'Barbershop',
          desc: 'Szybkie zapisy na strzyżenie i brodę, wybór konkretnego barbera i zero pustych luk w grafiku.',
          tag: 'Zapisy 24/7',
          image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'salon',
          title: 'Salon fryzjerski',
          desc: 'Wszystkie fotele, czasy usług i dostępność zespołu pod pełną kontrolą w jednym widoku.',
          tag: 'Zespół i fotele',
          image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'clinic',
          title: 'Klinika estetyczna',
          desc: 'Profesjonalna wizytówka zabiegów, dokładne przedziały czasowe i prywatna baza pacjentów.',
          tag: 'Estetyka',
          image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'nails',
          title: 'Manicure i stylizacja',
          desc: 'Klientki rezerwują paznokcie, brwi i rzęsy w 3 kliknięciach z linku na Instagramie.',
          tag: 'Link w bio',
          image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'therapy',
          title: 'Psychoterapia i coaching',
          desc: 'Spokojny, dyskretny kalendarz sesji stacjonarnych i online bez pośredników i reklam.',
          tag: 'Prywatny kalendarz',
          image: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'health',
          title: 'Fizjoterapia i trening',
          desc: 'Indywidualne godziny przyjęć, przerwy regeneracyjne i łatwe blokowanie urlopów.',
          tag: 'Zdrowie i sport',
          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=700&auto=format&fit=crop',
        },
      ],
    },
    features: {
      titleMain: 'Wszystko, czego potrzebuje Twój biznes,',
      titleAccent: 'w jednym miejscu',
      subtitle: 'Strona rezerwacji, grafik tygodniowy, specjaliści, godziny pracy i klienci. Bez łączenia pięciu aplikacji.',
      replacesLabel: 'Zastępuje:',
      tabs: [
        {
          id: 'site',
          label: 'Strona rezerwacji',
          title: 'Własna, estetyczna strona gotowa na klientów',
          desc: 'Twój spersonalizowany adres z logo, opisem, listą usług i natychmiastowym wyborem terminu — bez kierowania klientów do konkurencji.',
          bullets: [
            'Własne logo, kolory marki i krótki link do bio',
            'Rezerwacja w 3 kliknięciach bez zakładania konta przez klienta',
            'Zero reklam innych salonów i 0% prowizji',
          ],
          replaces: 'portale z prowizją i ręczne zapisy w DM',
        },
        {
          id: 'schedule',
          label: 'Grafik tygodniowy',
          title: 'Cały tydzień pracy widoczny na jednym ekranie',
          desc: 'Przejrzysty widok 7 dni z podziałem na specjalistów, statusy wizyt i prywatne blokady czasu.',
          bullets: [
            'Filtrowanie grafiku według wybranego specjalisty',
            'Czytelne oznaczenia: potwierdzone, oczekujące, blokady',
            'Dodawanie ręcznych wizyt w kilka sekund',
          ],
          replaces: 'papierowy kalendarz i arkusze Excel',
        },
        {
          id: 'services',
          label: 'Usługi i zespół',
          title: 'Pełna kontrola nad cennikiem i uprawnieniami',
          desc: 'Ustalaj czas trwania, ceny i przypisuj usługi do konkretnych członków zespołu wraz z rolami dostępu.',
          bullets: [
            'Dowolna liczba usług z indywidualnym czasem trwania',
            'Zaproszenia dla zespołu (Właściciel, Admin, Specjalista)',
            'Wiele firm / lokalizacji na jednym koncie',
          ],
          replaces: 'rozproszone cenniki i notatki na kartkach',
        },
        {
          id: 'hours',
          label: 'Godziny i urlopy',
          title: 'Twoje zasady dostępności zawsze respektowane',
          desc: 'Skonfiguruj godziny otwarcia, przerwy obiadowe oraz pojedyncze dni wolne lub urlopy dla każdego specjalisty.',
          bullets: [
            'Indywidualne grafiki pracy dla każdego dnia tygodnia',
            'Przerwy i odstępy między wizytami wyliczane automatycznie',
            'Blokady urlopów i nieobecności jednym kliknięciem',
          ],
          replaces: 'ciągłe poprawki i pomyłki z godzinami',
        },
        {
          id: 'clients',
          label: 'Baza klientów',
          title: 'Historia wizyt i kontakty zawsze pod ręką',
          desc: 'Każda rezerwacja automatycznie buduje Twoją własną, prywatną bazę klientów z historią spotkań.',
          bullets: [
            'Błyskawiczne wyszukiwanie po nazwisku lub telefonie',
            'Pełna historia rezerwacji i preferencji klienta',
            'Baza należy wyłącznie do Twojej firmy',
          ],
          replaces: 'szukanie numerów w historii połączeń',
        },
        {
          id: 'billing',
          label: 'Prosty plan BLIK',
          title: 'Stała niska cena bez abonamentów na karcie',
          desc: 'Przetestuj wszystko przez 7 dni za darmo. Jeśli system Ci się spodoba, przedłużasz prostym BLIKIEM na telefon.',
          bullets: [
            '7 dni pełnego dostępu zupełnie bez zobowiązań',
            'Plan Solo od 20 zł/mies. (oferta startowa dla 10 firm)',
            'Szybka aktywacja BLIK na telefon (786 847 620)',
          ],
          replaces: 'drogie abonamenty z ukrytymi prowizjami',
        },
      ],
      cta: 'Wypróbuj za darmo przez 7 dni',
    },
    pricing: {
      eyebrow: 'PRZEJRZYSTY CENNIK · PLN',
      titleMain: 'Plany już od 20 zł miesięcznie —',
      titleAccent: 'zawsze 0% prowizji',
      subtitle: 'Rozpocznij 7-dniowy bezpłatny okres próbny bez podpinania karty. Wybierz plan dopasowany do wielkości Twojego zespołu.',
      tiers: [
        {
          id: 'solo',
          name: 'Solo',
          badge: 'Oferta startowa · 10 miejsc',
          price: '20 zł',
          period: '/mies.',
          regularPriceNote: 'Cena regularna 29 zł/mies. · dla pierwszych 10 firm 20 zł',
          staffLimit: '1 specjalista',
          desc: 'Dla niezależnych specjalistów, gabinetów i jednoosobowych salonów.',
          cta: 'Testuj 7 dni za darmo',
          features: [
            'Nielimitowane rezerwacje online (0% prowizji)',
            'Własna strona rezerwacji z logo i kolorami',
            'Grafik tygodniowy i panel administracyjny',
            'Godziny pracy, przerwy i blokady urlopów',
            'Prywatna baza klientów i historia wizyt',
            'Prosta płatność BLIK bez karty kredytowej',
          ],
        },
        {
          id: 'studio',
          name: 'Studio',
          badge: 'Polecany dla zespołów',
          price: '99 zł',
          period: '/mies.',
          regularPriceNote: 'Stała cena miesięczna · 0% prowizji od wizyt',
          staffLimit: '3 do 5 specjalistów',
          desc: 'Dla rozwijających się salonów, barbershopów i klinik z zespołem.',
          cta: 'Testuj 7 dni za darmo',
          features: [
            'Wszystko z planu Solo',
            'Do 5 specjalistów z osobnymi grafikami',
            'Role i uprawnienia zespołu (Admin / Specjalista)',
            'Filtrowanie grafiku według każdego pracownika',
            'Indywidualne urlopy i nieobecności w zespole',
            'Priorytetowe wsparcie wdrożeniowe',
          ],
        },
        {
          id: 'clinic',
          name: 'Clinic',
          badge: 'Dla klinik i zespołów',
          price: '299 zł',
          period: '/mies.',
          regularPriceNote: 'Stała cena miesięczna · 0% prowizji od wizyt',
          staffLimit: 'Do 15 specjalistów',
          desc: 'Dla klinik i większych zespołów, które chcą ograniczyć nieobecności.',
          cta: 'Testuj 7 dni za darmo',
          features: [
            'Wszystko z planu Studio',
            'Do 15 specjalistów z osobnymi grafikami',
            'Automatyczne przypomnienia i lista oczekujących',
            'Linki do samodzielnego odwoływania wizyt',
            'Priorytetowe wsparcie założyciela',
            'Stała cena · 0% prowizji od rezerwacji',
          ],
        },
        {
          id: 'custom',
          name: 'Custom / Multi-unit',
          price: 'Wycena',
          period: 'indywidualna',
          regularPriceNote: 'Projekt szyty na miarę przez AlanSM Solutions',
          staffLimit: '15+ specjalistów lub dedykowany system',
          desc: 'Dla większych klinik, sieci salonów oraz firm szukających dedykowanej strony lub CRM.',
          cta: 'Zapytaj o wycenę',
          features: [
            'Nielimitowana liczba specjalistów i lokalizacji',
            'Indywidualny design strony i własna domena',
            'Zaawansowane SEO pod Google',
            'Integracje CRM (Salesforce, webhooki, API)',
            'Dedykowane automatyzacje procesów',
            'Bezpośrednia opieka inżyniera',
          ],
        },
      ],
      roiBannerStrong: 'Miesiąc planu Solo kosztuje mniej niż pół jednej wizyty.',
      roiBannerText: 'Jeśli jedna klientka nie zrezygnuje czekając na odpowiedź w wiadomości, system zwraca się z ogromną nawiązką.',
      paymentNote: '7 dni za darmo bez karty · Płatność w Polsce przez BLIK na telefon (786 847 620) · 0% prowizji od rezerwacji.',
    },
    portfolio: {
      eyebrow: 'WYBRANE REALIZACJE',
      titleMain: 'Sprawdzone wdrożenia dla',
      titleAccent: 'prawdziwych firm',
      subtitle: 'Systemy rezerwacji, strony specjalistów i projekty webowe zbudowane przez AlanSM Solutions.',
      filters: [
        { id: 'all', label: 'Wszystkie' },
        { id: 'booking', label: 'Rezerwacje i Terapia' },
        { id: 'beauty', label: 'Beauty i Salony' },
        { id: 'web', label: 'Aplikacje i WWW' },
      ],
      visitLabel: 'Zobacz projekt',
      projects: [
        {
          name: 'VaiCar',
          role: 'Mobilność Miejska i Dostawy · Brazylia',
          category: 'web',
          categoryLabel: 'Aplikacje i WWW',
          desc: 'Aplikacja do lokalnych przejazdów i dostaw w São Sebastião — 100% płatności bezpośrednio do kierowcy (Pix/gotówka) i system poleceń.',
          url: 'https://vaicar.app',
          image: '/images/vaicar-logo.png',
        },
        {
          name: 'Espaço Angélica do Carmo',
          role: 'Haute Nail Atelier · System Rezerwacji',
          category: 'beauty',
          categoryLabel: 'Beauty i Salony',
          desc: 'Ekskluzywny salon stylizacji paznokci w São Sebastião z autorskim kalendarzem rezerwacji online i prezentacją zabiegów.',
          url: 'https://espacoangelica.alansmsolutions.com',
          image: '/images/espaco-angelica-logo.png',
        },
        {
          name: 'Joanna Filek',
          role: 'Psychoterapia · Kraków',
          category: 'booking',
          categoryLabel: 'Rezerwacje i Terapia',
          desc: 'Profesjonalna strona gabinetu psychoterapii z czytelną ofertą i bezpośrednim umawianiem konsultacji online.',
          url: 'https://joannafilek.com',
          image: 'https://joannafilek.com/images/joanna.png',
        },
        {
          name: 'Daniela Torp',
          role: 'Intimacy Coach · System Rezerwacji',
          category: 'booking',
          categoryLabel: 'Rezerwacje i Terapia',
          desc: 'Prywatna platforma coachingowa z dedykowanym kalendarzem spotkań i pełną niezależnością od pośredników.',
          url: 'https://she.alansmsolutions.com',
          image: 'https://she.alansmsolutions.com/images/daniela.jpg',
        },
        {
          name: 'Jessica Franco',
          role: 'Nail Designer & Salon',
          category: 'beauty',
          categoryLabel: 'Beauty i Salony',
          desc: 'Nowoczesna wizytówka salonu stylizacji paznokci prezentująca portfolio prac i szybki kontakt dla klientek.',
          url: 'https://jessicafranco.alansmsolutions.com',
          image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&auto=format&fit=crop',
        },
        {
          name: 'Litoral em Movimento',
          role: 'Turystyka i Przewodnik · Brazylia',
          category: 'web',
          categoryLabel: 'Turystyka i WWW',
          desc: 'Portal turystyczny promujący atrakcje i usługi lokalne na wybrzeżu São Paulo z szybkim ładowaniem mobilnym.',
          url: 'https://www.litoralemmovimento.alansmsolutions.com',
          image: 'https://www.litoralemmovimento.alansmsolutions.com/images/logo.jpg',
        },
        {
          name: 'Salão da Michelly',
          role: 'Salon Fryzjerski i Beauty',
          category: 'beauty',
          categoryLabel: 'Beauty i Salony',
          desc: 'Elegancka strona salonu urody stworzona z myślą o lokalnych klientkach i wygodnym umawianiu wizyt.',
          url: 'https://salaomichelly.alansmsolutions.com',
          image: 'https://raw.githubusercontent.com/alansmorais/salaomichelly/refs/heads/main/Michelly%20Salon/images/Michelly_Rose-Gold_Salon_Logo.png',
        },
      ],
    },
    faq: {
      titleMain: 'Najczęstsze pytania',
      titleAccent: '(FAQ)',
      items: [
        {
          q: 'Jak działa 7-dniowy bezpłatny okres próbny?',
          a: 'Zakładasz konto w 2 minuty bez podawania karty płatniczej. Przez pełne 7 dni korzystasz ze wszystkich funkcji Bookei — własnej strony rezerwacji, kalendarza i panelu zarządzania.',
        },
        {
          q: 'Czy naprawdę płacę 0% prowizji od rezerwacji?',
          a: 'Tak. Nie pobieramy żadnego procentu od Twoich wizyt ani od nowych klientów. Płacisz wyłącznie stałą opłatę miesięczną (Solo od 20 zł/mies. w ofercie startowej, Studio 99 zł/mies.).',
        },
        {
          q: 'Jak wygląda płatność po zakończeniu testu?',
          a: 'Po 7 dniach możesz aktywować konto prostym przelewem BLIK na telefon (786 847 620) w panelu „Plan i BLIK”. Zero podpiętych kart i zero niespodziewanych obciążeń.',
        },
        {
          q: 'Czy moi klienci muszą pobierać aplikację lub zakładać konto?',
          a: 'Nie! Klient klika Twój link (np. z Instagrama lub Google Maps), wybiera usługę, specjalistę i wolną godzinę bezpośrednio w przeglądarce telefonu.',
        },
        {
          q: 'Czy mogę przejść z planu Solo na Studio, gdy rozwinę zespół?',
          a: 'Oczywiście — w każdej chwili możesz dodać kolejnych specjalistów i zmienić plan bez utraty jakichkolwiek danych ani linku rezerwacji.',
        },
        {
          q: 'Czy tworzysz też indywidualne strony i dedykowane systemy?',
          a: 'Tak — w ramach planu Custom projektujemy dedykowane strony WWW, prywatne portale klienta oraz integracje CRM.',
        },
      ],
    },
    footer: {
      tagline: 'Niezależne systemy rezerwacji online i nowoczesne oprogramowanie dla firm w Europie i Ameryce Południowej.',
      navTitle: 'Nawigacja',
      productTitle: 'Bookei',
      languagesTitle: 'Języki',
      contactTitle: 'Kontakt',
      tryFree: 'Testuj 7 dni za darmo',
      signIn: 'Logowanie do panelu',
      productDetails: 'Szczegóły systemu',
      bannerTitle: 'Potrzebujesz indywidualnego systemu lub strony dla swojej firmy?',
      bannerSub: 'Porozmawiaj bezpośrednio z Alanem — bezpłatna konsultacja i konkretna wycena.',
      bannerCta: 'Skontaktuj się',
      securityNote: 'Bezpieczne połączenie SSL · Infrastruktura Cloudflare & Firebase · 0% prowizji od wizyt',
      rights: 'Wszelkie prawa zastrzeżone.',
      terms: 'Regulamin',
      privacy: 'Polityka prywatności',
      location: 'Kraków & Gaj (Mogilany), Polska · Alameda Santana, Pontal da Cruz — São Sebastião, SP',
    },
  },

  br: {
    nav: {
      features: 'Recursos',
      segments: 'Segmentos',
      howItWorks: 'Como funciona',
      pricing: 'Planos',
      portfolio: 'Projetos',
      faq: 'FAQ',
      signIn: 'Entrar',
      cta: 'Testar 7 dias grátis',
    },
    hero: {
      proofPillStrong: 'Oferta fundadora · 10 vagas',
      proofPillText: 'Solo por R$ 20/mês via Pix · 0% comissão',
      eyebrow: 'Sistema de agendamento online para salões, barbearias, clínicas e autônomos',
      titleMain: 'Agenda cheia, menos faltas.',
      titleAccent: 'Você só atende.',
      subtitle:
        'Da profissional autônoma ao estúdio com equipe: página própria de agendamento, agenda semanal e painel completo num só lugar — sem comissão por cliente.',
      ctaPrimary: 'Testar 7 dias grátis',
      ctaSecondary: 'Ver planos',
      microcopy: '7 dias grátis sem cartão de crédito · pronto em 5 minutos · 0% de comissão',
      viewAsLabel: 'Ver como:',
      workflowTabs: [
        { id: 'booking', label: 'Cliente agenda' },
        { id: 'calendar', label: 'Agenda semanal' },
        { id: 'dashboard', label: 'Painel gestão' },
      ],
      presets: [
        {
          id: 'barber',
          label: 'Barbearia',
          studioName: 'Barbearia Modelo',
          service1: 'Corte masculino + barba',
          price1: 'R$ 75 · 45 min',
          service2: 'Degradê navalhado',
          price2: 'R$ 50 · 30 min',
          bookingClient: 'Lucas Ferreira',
          bookingDetail: 'Corte + barba · Sáb 10:30',
        },
        {
          id: 'beauty',
          label: 'Salão de beleza',
          studioName: 'Studio Bella',
          service1: 'Corte + escova modelada',
          price1: 'R$ 120 · 60 min',
          service2: 'Design de sobrancelhas',
          price2: 'R$ 55 · 30 min',
          bookingClient: 'Mariana Alves',
          bookingDetail: 'Corte + escova · Sex 14:30',
        },
        {
          id: 'clinic',
          label: 'Clínica / Terapia',
          studioName: 'Espaço Saúde',
          service1: 'Avaliação personalizada',
          price1: 'R$ 150 · 50 min',
          service2: 'Sessão de retorno',
          price2: 'R$ 120 · 45 min',
          bookingClient: 'Camila Rocha',
          bookingDetail: 'Avaliação · Qui 11:00',
        },
      ],
      mockupPaymentBadge: '0% comissão · Pix',
      mockupPushTitle: 'Novo agendamento pelo site',
      mockupConfirmBadge: 'Horário confirmado',
      mockupServiceTitle: 'Escolha o serviço',
    },
    comparison: {
      titlePrefix: '7 em cada 10 clientes desistem',
      titleHighlight: 'enquanto esperam',
      titleSuffix: 'sua resposta no WhatsApp',
      subtitle:
        'Você está atendendo. O cliente cansa de esperar e marca com outro profissional. Com o Bookei, ele escolhe o horário sozinho na hora — 24h por dia.',
      withoutTitle: 'Sem o Bookei',
      withoutBadge: '6 mensagens esperando',
      withoutMessages: [
        'Oi, tem horário sábado?',
        'E às 15h consegue encaixar?',
        'Quanto fica o atendimento?',
        'Oi, viu minha mensagem?',
      ],
      withoutFoot: 'Você responde só à noite. Metade já marcou em outro lugar.',
      withTitle: 'Com o Bookei',
      withBadge: '0 mensagens para responder',
      withBookings: [
        { time: 'Sáb 09:00', client: 'Lucas Ferreira', service: 'Corte masculino', status: 'Confirmado' },
        { time: 'Sáb 10:30', client: 'Mariana Alves', service: 'Corte + barba', status: 'Confirmado' },
        { time: 'Sáb 14:30', client: 'Camila Rocha', service: 'Sobrancelha', status: 'Confirmado' },
      ],
      withFoot: 'Seus clientes agendam sozinhos pelo link na bio. Sua agenda atualiza na hora.',
      cta: 'Testar 7 dias grátis',
    },
    howItWorks: {
      eyebrow: 'COMO FUNCIONA',
      titleMain: 'Do link na bio à agenda cheia',
      titleAccent: 'em 3 passos',
      steps: [
        {
          number: '01',
          title: 'Crie sua página em 5 minutos',
          desc: 'Cadastre seus serviços, preços, profissionais e horários. Sua página de agendamento fica pronta com a sua marca, sem depender de ninguém.',
          pills: ['Seus serviços e preços', 'Sua logo e cores', 'Link para Instagram'],
        },
        {
          number: '02',
          title: 'Clientes agendam 24/7 pelo celular',
          desc: 'Coloque o link na bio do Instagram, WhatsApp ou Google. O sistema calcula horários livres, intervalos e evita conflitos automaticamente.',
          pills: ['Zero conflito de horário', 'Escolha do profissional', 'Sem precisar baixar app'],
        },
        {
          number: '03',
          title: 'Controle equipe e horários num só painel',
          desc: 'Acompanhe os próximos atendimentos, agenda semanal, folgas e base de clientes — com 0% de comissão e pagamento simples via Pix.',
          pills: ['Agenda da equipe', 'Folgas e bloqueios', 'Taxa 0% por cliente'],
        },
      ],
      urlPill: 'alansmsolutions.com/bookei/?company=seu-negocio',
      publishedBadge: 'Página publicada',
      confirmedBadge: 'Agendamento salvo na hora',
      zeroFeeBadge: '0% de comissão por agendamento',
      cta: 'Testar 7 dias grátis agora',
    },
    segments: {
      eyebrow: 'FEITO PARA O SEU NEGÓCIO',
      titleMain: 'Perfeito para quem',
      titleAccent: 'vive de agenda',
      subtitle: 'Do atendimento individual ao salão com várias cadeiras — personalize serviços, durações e profissionais em minutos.',
      cardCta: 'Testar grátis →',
      items: [
        {
          id: 'barber',
          title: 'Barbearia',
          desc: 'Agendamento rápido de corte + barba, escolha do barbeiro favorito e agenda sem buracos.',
          tag: 'Agenda 24/7',
          image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'salon',
          title: 'Salão de beleza',
          desc: 'Todas as cadeiras, serviços de longa duração e horários da equipe organizados numa tela.',
          tag: 'Equipe completa',
          image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'clinic',
          title: 'Clínica de estética',
          desc: 'Apresentação profissional dos procedimentos, intervalos certos e histórico de clientes.',
          tag: 'Estética',
          image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'nails',
          title: 'Esmalteria e cílios',
          desc: 'Clientes marcam unhas, sobrancelhas e manutenção direto pelo link na bio do Instagram.',
          tag: 'Link na bio',
          image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'therapy',
          title: 'Terapia e consultoria',
          desc: 'Agenda privada para sessões presenciais ou online com visual limpo e zero distrações.',
          tag: 'Agenda privada',
          image: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'health',
          title: 'Personal e bem-estar',
          desc: 'Controle individual de horários, pausas entre atendimentos e bloqueio rápido de folgas.',
          tag: 'Saúde',
          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=700&auto=format&fit=crop',
        },
      ],
    },
    features: {
      titleMain: 'Tudo o que o seu negócio precisa,',
      titleAccent: 'num lugar só',
      subtitle: 'Página de reservas, agenda semanal, profissionais, horários e clientes. Sem juntar cinco aplicativos.',
      replacesLabel: 'Substitui:',
      tabs: [
        {
          id: 'site',
          label: 'Página de agendamento',
          title: 'Um site só seu, pronto para receber reservas',
          desc: 'Link profissional com sua logo, cores e serviços para o cliente escolher dia e hora direto do celular — sem distrações nem concorrentes.',
          bullets: [
            'Endereço próprio com sua logo e identidade visual',
            'Agendamento rápido em 3 passos sem o cliente criar senha',
            'Sem anúncios de outros negócios e 0% de comissão',
          ],
          replaces: 'responder "tem horário?" o dia inteiro',
        },
        {
          id: 'schedule',
          label: 'Agenda semanal',
          title: 'Sua semana inteira organizada numa tela limpa',
          desc: 'Visualize todos os horários, filtre por profissional e identifique na hora reservas confirmadas, pendentes e bloqueios.',
          bullets: [
            'Filtro rápido por profissional ou visão completa da equipe',
            'Status visuais claros: confirmado, pendente e bloqueado',
            'Encaixe de agendamentos manuais em segundos',
          ],
          replaces: 'agenda de papel e planilhas bagunçadas',
        },
        {
          id: 'services',
          label: 'Serviços e equipe',
          title: 'Preços, durações e acessos sob controle',
          desc: 'Configure cada serviço com tempo exato e convide sua equipe com permissões específicas para cada função.',
          bullets: [
            'Serviços ilimitados com preço e duração personalizada',
            'Convite de equipe (Proprietário, Admin, Profissional)',
            'Gerencie múltiplas unidades na mesma conta',
          ],
          replaces: 'tabelas soltas e falhas de comunicação',
        },
        {
          id: 'hours',
          label: 'Horários e folgas',
          title: 'Sua disponibilidade sempre respeitada',
          desc: 'Defina horário de abertura, almoço, feriados e férias individuais para que ninguém agende fora do expediente.',
          bullets: [
            'Horário customizado por dia da semana e intervalo',
            'Bloqueio rápido de férias, folgas e compromissos externos',
            'Cálculo automático de horários livres sem erro',
          ],
          replaces: 'encaixes errados e retrabalho na agenda',
        },
        {
          id: 'clients',
          label: 'Base de clientes',
          title: 'Histórico completo de cada cliente sempre à mão',
          desc: 'Cada novo agendamento alimenta automaticamente sua base própria de contatos com histórico de visitas.',
          bullets: [
            'Busca instantânea por nome ou telefone',
            'Histórico de serviços realizados por cliente',
            'Seus dados são 100% seus, nunca compartilhados',
          ],
          replaces: 'contatos perdidos no WhatsApp',
        },
        {
          id: 'billing',
          label: 'Plano via Pix',
          title: 'Preço justo sem cartão de crédito obrigatório',
          desc: 'Teste tudo por 7 dias grátis. Quando quiser continuar, ative com Pix direto pelo painel a partir de R$ 20/mês.',
          bullets: [
            '7 dias grátis com todos os recursos liberados',
            'Oferta fundadora Solo (10 vagas): R$ 20/mês',
            'QR Code Pix na tela — sem cobrança surpresa no cartão',
          ],
          replaces: 'mensalidades caras e taxas abusivas',
        },
      ],
      cta: 'Testar 7 dias grátis',
    },
    pricing: {
      eyebrow: 'PLANOS TRANSPARENTES · BRL',
      titleMain: 'Planos a partir de R$ 20 por mês —',
      titleAccent: 'sempre 0% de comissão',
      subtitle: 'Comece com 7 dias grátis sem precisar de cartão de crédito. Escolha o plano ideal para o momento do seu negócio.',
      tiers: [
        {
          id: 'solo',
          name: 'Solo',
          badge: 'Oferta fundadora · 10 vagas',
          price: 'R$ 20',
          period: '/mês',
          regularPriceNote: 'Valor regular R$ 29/mês · primeiros 10 clientes pagam R$ 20',
          staffLimit: '1 profissional',
          desc: 'Ideal para quem atende sozinho e quer profissionalizar a agenda hoje.',
          cta: 'Testar 7 dias grátis',
          features: [
            'Agendamentos online ilimitados (taxa 0%)',
            'Página pública personalizada com sua logo e cores',
            'Agenda semanal e painel administrativo completo',
            'Horários de atendimento, pausas e bloqueios',
            'Base de clientes própria e histórico de visitas',
            'Ativação simples via Pix sem cartão de crédito',
          ],
        },
        {
          id: 'studio',
          name: 'Studio',
          badge: 'Mais escolhido para equipes',
          price: 'R$ 150',
          period: '/mês',
          regularPriceNote: 'Mensalidade fixa · zero comissão por agendamento',
          staffLimit: '3 a 5 profissionais',
          desc: 'Para barbearias, salões e clínicas que gerenciam vários profissionais.',
          cta: 'Testar 7 dias grátis',
          features: [
            'Tudo o que está incluso no plano Solo',
            'Até 5 profissionais com agendas independentes',
            'Convite de equipe com papéis (Admin / Profissional)',
            'Filtro semanal rápido por profissional',
            'Férias, folgas e exceções individuais',
            'Suporte prioritário direto com o fundador',
          ],
        },
        {
          id: 'clinic',
          name: 'Clinic',
          badge: 'Para clínicas e equipes',
          price: 'R$ 390',
          period: '/mês',
          regularPriceNote: 'Mensalidade fixa · 0% de comissão',
          staffLimit: 'Até 15 profissionais',
          desc: 'Para clínicas e grandes equipes que querem reduzir faltas todos os dias.',
          cta: 'Testar 7 dias grátis',
          features: [
            'Tudo do plano Studio',
            'Até 15 profissionais com agendas independentes',
            'Lembretes automáticos e lista de espera',
            'Link de cancelamento pelo próprio cliente',
            'Suporte prioritário direto',
            'Mensalidade fixa · 0% comissão',
          ],
        },
        {
          id: 'custom',
          name: 'Sob Medida / Multi-unidade',
          price: 'Sob',
          period: 'consulta',
          regularPriceNote: 'Projeto exclusivo pela AlanSM Solutions',
          staffLimit: '15+ profissionais ou projeto customizado',
          desc: 'Para redes, clínicas maiores ou negócios que querem site exclusivo e integrações CRM.',
          cta: 'Solicitar orçamento',
          features: [
            'Profissionais e unidades ilimitados',
            'Design sob medida e domínio próprio',
            'SEO técnico avançado para o Google',
            'Integrações CRM (Salesforce, webhooks, API)',
            'Automações exclusivas sob demanda',
            'Acompanhamento direto de engenharia',
          ],
        },
      ],
      roiBannerStrong: 'Um mês do plano Solo custa menos que metade de um único atendimento.',
      roiBannerText: 'Se apenas 1 cliente agendar pelo seu link em vez de desistir no WhatsApp, o sistema já se pagou com folga.',
      paymentNote: '7 dias grátis sem cartão · Pagamento via Pix (chave 34776327880) · 0% de comissão sobre seus serviços.',
    },
    portfolio: {
      eyebrow: 'PROJETOS ENTREGUES',
      titleMain: 'Trabalhos reais em',
      titleAccent: 'produção',
      subtitle: 'Sistemas de agendamento, sites profissionais e portais criados pela AlanSM Solutions.',
      filters: [
        { id: 'all', label: 'Todos' },
        { id: 'booking', label: 'Agendamento e Saúde' },
        { id: 'beauty', label: 'Beleza e Salões' },
        { id: 'web', label: 'Apps e Portais' },
      ],
      visitLabel: 'Visitar projeto',
      projects: [
        {
          name: 'VaiCar',
          role: 'Mobilidade Urbana e Entregas · São Sebastião',
          category: 'web',
          categoryLabel: 'Apps e Portais',
          desc: 'Plataforma local de corridas e entregas no Litoral Norte SP com pagamento 100% direto ao motorista via Pix, programa de indicação e parcerias.',
          url: 'https://vaicar.app',
          image: '/images/vaicar-logo.png',
        },
        {
          name: 'Espaço Angélica do Carmo',
          role: 'Manicure & Nail Designer · Agendamento Online',
          category: 'beauty',
          categoryLabel: 'Beleza e Salões',
          desc: 'Refúgio privativo de nail design em São Sebastião com experiência digital elegante e agendamento online integrado.',
          url: 'https://espacoangelica.alansmsolutions.com',
          image: '/images/espaco-angelica-logo.png',
        },
        {
          name: 'Joanna Filek',
          role: 'Psicoterapia · Cracóvia',
          category: 'booking',
          categoryLabel: 'Agendamento e Saúde',
          desc: 'Plataforma profissional de psicoterapia com apresentação clara dos serviços e agendamento online direto.',
          url: 'https://joannafilek.com',
          image: 'https://joannafilek.com/images/joanna.png',
        },
        {
          name: 'Daniela Torp',
          role: 'Intimacy Coach · Agenda Privada',
          category: 'booking',
          categoryLabel: 'Agendamento e Saúde',
          desc: 'Portal de coaching com calendário privado de sessões e experiência fluida sem intermediários.',
          url: 'https://she.alansmsolutions.com',
          image: 'https://she.alansmsolutions.com/images/daniela.jpg',
        },
        {
          name: 'Jessica Franco',
          role: 'Nail Designer & Studio',
          category: 'beauty',
          categoryLabel: 'Beleza e Salões',
          desc: 'Vitrine digital moderna para estúdio de unhas com portfólio de trabalhos e contato rápido para clientes.',
          url: 'https://jessicafranco.alansmsolutions.com',
          image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&auto=format&fit=crop',
        },
        {
          name: 'Litoral em Movimento',
          role: 'Turismo · Litoral Norte SP',
          category: 'web',
          categoryLabel: 'Turismo e Portais',
          desc: 'Guia digital e portal turístico destacando roteiros e serviços locais no litoral de São Paulo.',
          url: 'https://www.litoralemmovimento.alansmsolutions.com',
          image: 'https://www.litoralemmovimento.alansmsolutions.com/images/logo.jpg',
        },
        {
          name: 'Salão da Michelly',
          role: 'Salão de Beleza',
          category: 'beauty',
          categoryLabel: 'Beleza e Salões',
          desc: 'Site elegante para salão de beleza focado em atrair clientes locais e facilitar agendamentos.',
          url: 'https://salaomichelly.alansmsolutions.com',
          image: 'https://raw.githubusercontent.com/alansmorais/salaomichelly/refs/heads/main/Michelly%20Salon/images/Michelly_Rose-Gold_Salon_Logo.png',
        },
      ],
    },
    faq: {
      titleMain: 'Perguntas frequentes',
      titleAccent: '(FAQ)',
      items: [
        {
          q: 'Como funciona o teste grátis de 7 dias?',
          a: 'Você cria sua conta em poucos minutos sem precisar informar cartão de crédito. Durante 7 dias tem acesso completo ao painel, agenda semanal e sua página pública de agendamento.',
        },
        {
          q: 'Existe alguma comissão por agendamento feito no site?',
          a: 'Nenhuma! A taxa é 0%. Você paga apenas a mensalidade fixa do plano escolhido (Solo a partir de R$ 20/mês na oferta fundadora, Studio R$ 150/mês).',
        },
        {
          q: 'Como faço para pagar depois dos 7 dias grátis?',
          a: 'Diretamente dentro do sistema, na aba "Plano e Pix", você gera o QR Code ou copia a chave Pix (34776327880), envia o pagamento e informa no painel para liberação rápida.',
        },
        {
          q: 'Meu cliente precisa baixar aplicativo para agendar?',
          a: 'Não. Ele abre o link da sua página no navegador do celular, escolhe o serviço, o profissional e o horário disponível em segundos.',
        },
        {
          q: 'Posso começar no Solo e mudar para o Studio quando contratar equipe?',
          a: 'Sim! Você pode atualizar seu plano a qualquer momento mantendo todos os seus clientes, agendamentos e o mesmo link da sua página.',
        },
        {
          q: 'Vocês também criam sites exclusivos e sistemas personalizados?',
          a: 'Sim! No plano Sob Medida desenvolvemos sites corporativos, sistemas privados e automações CRM.',
        },
      ],
    },
    footer: {
      tagline: 'Sistemas próprios de agendamento online e engenharia digital limpa para empresas no Brasil e na Europa.',
      navTitle: 'Navegação',
      productTitle: 'Bookei',
      languagesTitle: 'Idiomas',
      contactTitle: 'Contato',
      tryFree: 'Testar 7 dias grátis',
      signIn: 'Entrar no painel',
      productDetails: 'Detalhes do sistema',
      bannerTitle: 'Precisa de um site exclusivo ou automação sob medida?',
      bannerSub: 'Fale direto com o Alan — diagnóstico gratuito e proposta clara.',
      bannerCta: 'Falar agora',
      securityNote: 'Dados protegidos com SSL · Infraestrutura Cloudflare & Firebase · 0% de comissão',
      rights: 'Todos os direitos reservados.',
      terms: 'Termos de Uso',
      privacy: 'Privacidade',
      location: 'Alameda Santana, Pontal da Cruz — São Sebastião, SP · Kraków & Gaj (Mogilany), Polônia',
    },
  },

  es: {
    nav: {
      features: 'Funciones',
      segments: 'Sectores',
      howItWorks: 'Cómo funciona',
      pricing: 'Precios',
      portfolio: 'Proyectos',
      faq: 'FAQ',
      signIn: 'Iniciar sesión',
      cta: 'Probar 7 días gratis',
    },
    hero: {
      proofPillStrong: 'Planes desde €9/mes',
      proofPillText: '0% de comisión · página propia lista en 5 min',
      eyebrow: 'Sistema de reservas online para salones, clínicas, barberías y profesionales',
      titleMain: 'Agenda llena, menos ausencias.',
      titleAccent: 'Tú solo atiendes.',
      subtitle:
        'Tu propia página de reservas, agenda semanal y gestión de equipo en un solo lugar. Deja de perder clientes esperando respuesta por WhatsApp.',
      ctaPrimary: 'Probar 7 días gratis',
      ctaSecondary: 'Ver planes',
      microcopy: '7 días gratis sin tarjeta de crédito · listo en 5 minutos · 0% comisión',
      viewAsLabel: 'Ver como:',
      workflowTabs: [
        { id: 'booking', label: 'Reserva cliente' },
        { id: 'calendar', label: 'Agenda semanal' },
        { id: 'dashboard', label: 'Panel gestión' },
      ],
      presets: [
        {
          id: 'barber',
          label: 'Barbería',
          studioName: 'Barber Studio',
          service1: 'Corte + arreglo de barba',
          price1: '28 € · 45 min',
          service2: 'Corte clásico',
          price2: '18 € · 30 min',
          bookingClient: 'Carlos Ruiz',
          bookingDetail: 'Corte + barba · Sáb 10:30',
        },
        {
          id: 'beauty',
          label: 'Salón de belleza',
          studioName: 'Estudio Bella',
          service1: 'Manicura semipermanente',
          price1: '32 € · 60 min',
          service2: 'Diseño de cejas',
          price2: '22 € · 30 min',
          bookingClient: 'Laura Méndez',
          bookingDetail: 'Manicura · Vie 14:30',
        },
        {
          id: 'clinic',
          label: 'Clínica / Terapia',
          studioName: 'Centro Bienestar',
          service1: 'Sesión individual',
          price1: '60 € · 50 min',
          service2: 'Consulta de seguimiento',
          price2: '45 € · 45 min',
          bookingClient: 'Elena Gómez',
          bookingDetail: 'Sesión · Jue 11:00',
        },
      ],
      mockupPaymentBadge: '0% comisión · Online',
      mockupPushTitle: 'Nueva reserva desde tu web',
      mockupConfirmBadge: 'Cita confirmada',
      mockupServiceTitle: 'Elegir servicio',
    },
    comparison: {
      titlePrefix: '7 de cada 10 clientes se van',
      titleHighlight: 'mientras esperan',
      titleSuffix: 'tu respuesta por WhatsApp',
      subtitle:
        'Estás atendiendo. El cliente se cansa de esperar y reserva en otro sitio. Con Bookei elige su hora al instante en tu página — 24/7.',
      withoutTitle: 'Sin Bookei',
      withoutBadge: '6 mensajes esperando',
      withoutMessages: [
        'Hola, ¿tienes hueco el sábado?',
        '¿Y a las 15:00 podría ser?',
        '¿Cuánto cuesta la sesión?',
        '¿Viste mi mensaje?',
      ],
      withoutFoot: 'Respondes por la noche. La mitad ya reservó en otro lugar.',
      withTitle: 'Con Bookei',
      withBadge: '0 mensajes por responder',
      withBookings: [
        { time: 'Sáb 09:00', client: 'Laura M.', service: 'Manicura', status: 'Confirmada' },
        { time: 'Sáb 10:30', client: 'Carlos R.', service: 'Corte masculino', status: 'Confirmada' },
        { time: 'Sáb 14:30', client: 'Elena G.', service: 'Consulta', status: 'Confirmada' },
      ],
      withFoot: 'Reservan solos desde tu enlace en bio. Tu agenda se actualiza automáticamente.',
      cta: 'Probar 7 días gratis',
    },
    howItWorks: {
      eyebrow: 'CÓMO FUNCIONA',
      titleMain: 'Del enlace en tu bio a una agenda llena',
      titleAccent: 'en 3 pasos',
      steps: [
        {
          number: '01',
          title: 'Crea tu página en 5 minutos',
          desc: 'Añade servicios, precios, equipo y horarios. Tu página de reservas queda lista con tu marca sin depender de técnicos.',
          pills: ['Tus servicios y precios', 'Tu logo y colores', 'Enlace para Instagram'],
        },
        {
          number: '02',
          title: 'Tus clientes reservan 24/7 desde el móvil',
          desc: 'Comparte tu enlace en Instagram, WhatsApp o Google Maps. El sistema calcula huecos libres y evita solapamientos automáticamente.',
          pills: ['Sin reservas duplicadas', 'Elección de especialista', 'Sin descargar apps'],
        },
        {
          number: '03',
          title: 'Gestiona equipo y horarios en un solo panel',
          desc: 'Consulta próximas citas, calendario semanal, ausencias y base de clientes con total control y 0% de comisión.',
          pills: ['Agenda de equipo', 'Vacaciones y bloqueos', '0% de comisión'],
        },
      ],
      urlPill: 'alansmsolutions.com/bookei/?company=tu-negocio',
      publishedBadge: 'Página publicada',
      confirmedBadge: 'Reserva guardada al instante',
      zeroFeeBadge: '0% de comisión por reserva',
      cta: 'Empezar 7 días gratis',
    },
    segments: {
      eyebrow: 'DISEÑADO PARA TU SECTOR',
      titleMain: 'Hecho para negocios',
      titleAccent: 'que viven de su agenda',
      subtitle: 'Desde profesionales independientes hasta estudios con varios especialistas — configúralo en minutos.',
      cardCta: 'Probar gratis →',
      items: [
        {
          id: 'barber',
          title: 'Barbería',
          desc: 'Reservas rápidas de corte y barba, elección de barbero y agenda sin huecos vacíos.',
          tag: 'Reservas 24/7',
          image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'salon',
          title: 'Salón de belleza',
          desc: 'Todos los puestos, duraciones y turnos de tu equipo bajo control en una sola vista.',
          tag: 'Equipo y puestos',
          image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'clinic',
          title: 'Clínica estética',
          desc: 'Catálogo limpio de tratamientos, intervalos precisos y ficha privada de clientes.',
          tag: 'Estética',
          image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'nails',
          title: 'Uñas y pestañas',
          desc: 'Tus clientas reservan manicura y retoques en 3 toques desde tu perfil de Instagram.',
          tag: 'Enlace en bio',
          image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'therapy',
          title: 'Psicología y coaching',
          desc: 'Calendario privado para sesiones presenciales u online sin intermediarios.',
          tag: 'Agenda privada',
          image: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'health',
          title: 'Fisioterapia y entrenamiento',
          desc: 'Horarios personalizados, pausas entre sesiones y bloqueos rápidos de vacaciones.',
          tag: 'Salud',
          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=700&auto=format&fit=crop',
        },
      ],
    },
    features: {
      titleMain: 'Todo lo que necesita tu negocio,',
      titleAccent: 'en un solo lugar',
      subtitle: 'Página de reservas, agenda semanal, profesionales, horarios y clientes. Sin juntar cinco aplicaciones.',
      replacesLabel: 'Reemplaza:',
      tabs: [
        {
          id: 'site',
          label: 'Página de reservas',
          title: 'Tu propia web lista para recibir citas',
          desc: 'Dirección propia con tu logo, colores y catálogo de servicios para reservar en segundos desde el móvil.',
          bullets: [
            'Enlace propio con tu identidad visual',
            'Reserva en 3 clics sin que el cliente cree contraseña',
            'Sin anuncios de competidores y 0% comisión',
          ],
          replaces: 'responder mensajes manuales todo el día',
        },
        {
          id: 'schedule',
          label: 'Agenda semanal',
          title: 'Toda tu semana visible de un vistazo',
          desc: 'Vista limpia de 7 días con filtros por profesional, estados claros y bloqueos internos.',
          bullets: [
            'Filtro instantáneo por especialista',
            'Estados claros: confirmada, pendiente y bloqueada',
            'Creación rápida de citas manuales',
          ],
          replaces: 'agendas de papel y hojas de cálculo',
        },
        {
          id: 'services',
          label: 'Servicios y equipo',
          title: 'Control total sobre tarifas y permisos',
          desc: 'Configura duración y precio por servicio e invita a tu equipo con roles diferenciados.',
          bullets: [
            'Servicios ilimitados con duración exacta',
            'Invitaciones de equipo por rol',
            'Múltiples sedes en una misma cuenta',
          ],
          replaces: 'listas desactualizadas y desorden interno',
        },
        {
          id: 'hours',
          label: 'Horarios y ausencias',
          title: 'Tus reglas de disponibilidad siempre activas',
          desc: 'Define horarios semanales, descansos y días libres por persona sin errores.',
          bullets: [
            'Horarios y pausas por día de la semana',
            'Bloqueos de vacaciones y festivos en un clic',
            'Cálculo automático de horas disponibles',
          ],
          replaces: 'citas fuera de horario y confusiones',
        },
        {
          id: 'clients',
          label: 'Base de clientes',
          title: 'Historial y contactos siempre accesibles',
          desc: 'Cada cita registrada construye tu base privada de clientes con historial completo.',
          bullets: [
            'Búsqueda instantánea por nombre o teléfono',
            'Historial completo de visitas',
            'Datos 100% propiedad de tu negocio',
          ],
          replaces: 'números perdidos en chats',
        },
        {
          id: 'billing',
          label: 'Plan transparente',
          title: 'Sin tarjeta obligatoria y sin sorpresas',
          desc: 'Prueba todas las funciones 7 días gratis y elige Solo (€9/mes) o Studio (€25/mes).',
          bullets: [
            '7 días gratis con acceso completo',
            'Tarifa fija transparente desde €9/mes',
            '0% de comisión sobre tus ventas',
          ],
          replaces: 'plataformas con comisiones altas',
        },
      ],
      cta: 'Probar 7 días gratis',
    },
    pricing: {
      eyebrow: 'PRECIOS CLAROS · EUR',
      titleMain: 'Planes desde €9 al mes —',
      titleAccent: 'siempre 0% comisión',
      subtitle: 'Empieza tu prueba gratuita de 7 días sin tarjeta de crédito. Escala cuando crezca tu equipo.',
      tiers: [
        {
          id: 'solo',
          name: 'Solo',
          badge: 'Ideal independientes',
          price: '€9',
          period: '/mes',
          regularPriceNote: 'Tarifa plana mensual · 0% de comisión',
          staffLimit: '1 profesional',
          desc: 'Perfecto para profesionales independientes que quieren reservas automáticas 24/7.',
          cta: 'Probar 7 días gratis',
          features: [
            'Reservas online ilimitadas (0% comisión)',
            'Página pública personalizada con tu marca',
            'Agenda semanal y panel de administración',
            'Horarios semanales, pausas y bloqueos',
            'Base privada de clientes e historial',
            'Sin permanencia ni cobros ocultos',
          ],
        },
        {
          id: 'studio',
          name: 'Studio',
          badge: 'Recomendado · Equipos',
          price: '€25',
          period: '/mes',
          regularPriceNote: 'Tarifa plana para todo el equipo · 0% comisión',
          staffLimit: '3 a 5 profesionales',
          desc: 'Para salones, barberías y clínicas que coordinan varios especialistas.',
          cta: 'Probar 7 días gratis',
          features: [
            'Todo lo incluido en el plan Solo',
            'Hasta 5 profesionales con agendas propias',
            'Invitaciones de equipo con roles y permisos',
            'Filtro semanal por especialista',
            'Vacaciones y ausencias individuales',
            'Soporte prioritario directo',
          ],
        },
        {
          id: 'clinic',
          name: 'Clinic',
          badge: 'Ideal clínicas',
          price: '€69',
          period: '/mes',
          regularPriceNote: 'Tarifa plana mensual · 0% comisión',
          staffLimit: 'Hasta 15 profesionales',
          desc: 'Para clínicas y equipos que quieren reducir cancelaciones y ausencias.',
          cta: 'Probar 7 días gratis',
          features: [
            'Todo lo incluido en Studio',
            'Hasta 15 profesionales con horarios propios',
            'Recordatorios automáticos y lista de espera',
            'Enlaces de cancelación para clientes',
            'Soporte prioritario',
            'Tarifa fija · 0% comisión',
          ],
        },
        {
          id: 'custom',
          name: 'A Medida / Multi-sede',
          price: 'A medida',
          period: 'presupuesto',
          regularPriceNote: 'Desarrollado por AlanSM Solutions',
          staffLimit: '15+ profesionales o sistema propio',
          desc: 'Para clínicas grandes, cadenas o marcas que requieren web exclusiva e integraciones CRM.',
          cta: 'Solicitar presupuesto',
          features: [
            'Profesionales y sedes ilimitadas',
            'Diseño web exclusivo y dominio propio',
            'SEO técnico optimizado para Google',
            'Integraciones CRM (Salesforce, API, webhooks)',
            'Automatizaciones a medida',
            'Contacto directo con ingeniería',
          ],
        },
      ],
      roiBannerStrong: 'Un mes del plan Solo cuesta menos que una sola cita.',
      roiBannerText: 'Si recuperas tan solo 1 cliente al mes que habría abandonado esperando respuesta, el sistema se paga solo.',
      paymentNote: '7 días gratis sin tarjeta · Sin permanencia · 0% de comisión por reserva.',
    },
    portfolio: {
      eyebrow: 'PROYECTOS REALES',
      titleMain: 'Trabajos entregados en',
      titleAccent: 'producción',
      subtitle: 'Sistemas de reservas, webs profesionales y portales desarrollados por AlanSM Solutions.',
      filters: [
        { id: 'all', label: 'Todos' },
        { id: 'booking', label: 'Reservas y Salud' },
        { id: 'beauty', label: 'Belleza y Salones' },
        { id: 'web', label: 'Apps y Web' },
      ],
      visitLabel: 'Ver proyecto',
      projects: [
        {
          name: 'VaiCar',
          role: 'Movilidad Urbana y Envíos · Brasil',
          category: 'web',
          categoryLabel: 'Apps y Web',
          desc: 'Aplicación local de transporte y entregas en São Sebastião con pago 100% directo al conductor vía Pix y sistema de referidos.',
          url: 'https://vaicar.app',
          image: '/images/vaicar-logo.png',
        },
        {
          name: 'Espaço Angélica do Carmo',
          role: 'Manicura & Nail Designer · Reservas Online',
          category: 'beauty',
          categoryLabel: 'Belleza y Salones',
          desc: 'Estudio privado de diseño de uñas en São Sebastião con presencia digital elegante y agenda de citas online integrada.',
          url: 'https://espacoangelica.alansmsolutions.com',
          image: '/images/espaco-angelica-logo.png',
        },
        {
          name: 'Joanna Filek',
          role: 'Psicoterapia · Cracovia',
          category: 'booking',
          categoryLabel: 'Reservas y Salud',
          desc: 'Plataforma profesional de psicoterapia con servicios claros y reserva directa de sesiones online.',
          url: 'https://joannafilek.com',
          image: 'https://joannafilek.com/images/joanna.png',
        },
        {
          name: 'Daniela Torp',
          role: 'Intimacy Coach · Calendario Privado',
          category: 'booking',
          categoryLabel: 'Reservas y Salud',
          desc: 'Portal privado de coaching con agenda independiente de sesiones sin intermediarios.',
          url: 'https://she.alansmsolutions.com',
          image: 'https://she.alansmsolutions.com/images/daniela.jpg',
        },
        {
          name: 'Jessica Franco',
          role: 'Nail Designer & Salón',
          category: 'beauty',
          categoryLabel: 'Belleza y Salones',
          desc: 'Web moderna para estudio de uñas con galería de trabajos y acceso rápido para clientas.',
          url: 'https://jessicafranco.alansmsolutions.com',
          image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&auto=format&fit=crop',
        },
        {
          name: 'Litoral em Movimento',
          role: 'Turismo · Brasil',
          category: 'web',
          categoryLabel: 'Turismo y Web',
          desc: 'Portal turístico de la costa de São Paulo diseñado para carga ultrarrápida en dispositivos móviles.',
          url: 'https://www.litoralemmovimento.alansmsolutions.com',
          image: 'https://www.litoralemmovimento.alansmsolutions.com/images/logo.jpg',
        },
        {
          name: 'Salão da Michelly',
          role: 'Salón de Belleza',
          category: 'beauty',
          categoryLabel: 'Belleza y Salones',
          desc: 'Sitio elegante para salón de belleza enfocado en atraer clientela local y facilitar reservas.',
          url: 'https://salaomichelly.alansmsolutions.com',
          image: 'https://raw.githubusercontent.com/alansmorais/salaomichelly/refs/heads/main/Michelly%20Salon/images/Michelly_Rose-Gold_Salon_Logo.png',
        },
      ],
    },
    faq: {
      titleMain: 'Preguntas frecuentes',
      titleAccent: '(FAQ)',
      items: [
        {
          q: '¿Cómo funciona la prueba gratuita de 7 días?',
          a: 'Creas tu cuenta en minutos sin tarjeta de crédito y pruebas todas las funciones: página pública de reservas, agenda semanal y gestión de equipo.',
        },
        {
          q: '¿Cobráis comisión por cada cita reservada?',
          a: 'Nunca. La comisión es del 0%. Solo pagas la tarifa fija mensual (Solo €9/mes o Studio €25/mes).',
        },
        {
          q: '¿Mis clientes deben descargar una app para reservar?',
          a: 'No. Abren tu enlace desde el navegador del móvil, eligen servicio, profesional y hora disponible en segundos.',
        },
        {
          q: '¿Puedo empezar en Solo y pasar a Studio cuando crezca mi equipo?',
          a: 'Sí, puedes cambiar de plan en cualquier momento sin perder tus clientes ni el enlace de tu página.',
        },
        {
          q: '¿También desarrolláis webs y sistemas a medida?',
          a: 'Sí. En el plan A Medida creamos sitios web exclusivos, portales de clientes e integraciones CRM.',
        },
      ],
    },
    footer: {
      tagline: 'Sistemas independientes de reservas online e ingeniería digital limpia para negocios en Europa y LATAM.',
      navTitle: 'Navegación',
      productTitle: 'Bookei',
      languagesTitle: 'Idiomas',
      contactTitle: 'Contacto',
      tryFree: 'Probar 7 días gratis',
      signIn: 'Iniciar sesión',
      productDetails: 'Detalles del sistema',
      bannerTitle: '¿Necesitas una web o sistema de reservas a medida?',
      bannerSub: 'Habla directamente con Alan — consulta inicial gratuita y presupuesto claro.',
      bannerCta: 'Contactar ahora',
      securityNote: 'Conexión segura SSL · Infraestructura Cloudflare & Firebase · 0% comisión',
      rights: 'Todos los derechos reservados.',
      terms: 'Términos',
      privacy: 'Privacidad',
      location: 'Kraków & Gaj (Mogilany), Polonia · Alameda Santana, Pontal da Cruz — São Sebastião, SP',
    },
  },

  en: {
    nav: {
      features: 'Features',
      segments: 'Industries',
      howItWorks: 'How it works',
      pricing: 'Pricing',
      portfolio: 'Work',
      faq: 'FAQ',
      signIn: 'Sign in',
      cta: 'Start 7-day free trial',
    },
    hero: {
      proofPillStrong: 'Plans from $9/mo',
      proofPillText: '0% booking commission · live in 5 minutes',
      eyebrow: 'Online booking system for barbershops, salons, clinics & independent pros',
      titleMain: 'Full calendar, fewer no-shows.',
      titleAccent: 'You just show up.',
      subtitle:
        'From solo professionals to multi-staff studios: your own branded booking page, weekly team calendar, and admin dashboard in one clean place.',
      ctaPrimary: 'Start 7-day free trial',
      ctaSecondary: 'View pricing',
      microcopy: '7 days free, no credit card required · ready in 5 minutes · 0% commission',
      viewAsLabel: 'View as:',
      workflowTabs: [
        { id: 'booking', label: 'Client page' },
        { id: 'calendar', label: 'Weekly schedule' },
        { id: 'dashboard', label: 'Owner panel' },
      ],
      presets: [
        {
          id: 'barber',
          label: 'Barbershop',
          studioName: 'Crown Barber Studio',
          service1: 'Haircut & Beard Trim',
          price1: '$45 · 45 min',
          service2: 'Skin Fade Classic',
          price2: '$35 · 30 min',
          bookingClient: 'Lucas Meyer',
          bookingDetail: 'Haircut & Beard · Sat 10:30',
        },
        {
          id: 'beauty',
          label: 'Beauty Salon',
          studioName: 'Luna Beauty Lab',
          service1: 'Signature Cut & Blowout',
          price1: '$65 · 60 min',
          service2: 'Gel Manicure & Care',
          price2: '$45 · 45 min',
          bookingClient: 'Emma Taylor',
          bookingDetail: 'Gel Manicure · Fri 14:30',
        },
        {
          id: 'clinic',
          label: 'Clinic / Therapy',
          studioName: 'Clarity Practice',
          service1: '1-on-1 Consultation',
          price1: '$90 · 50 min',
          service2: 'Follow-up Session',
          price2: '$70 · 45 min',
          bookingClient: 'Clara Novak',
          bookingDetail: 'Consultation · Thu 11:00',
        },
      ],
      mockupPaymentBadge: '0% commission · Direct',
      mockupPushTitle: 'New online booking',
      mockupConfirmBadge: 'Slot confirmed',
      mockupServiceTitle: 'Select a service',
    },
    comparison: {
      titlePrefix: '7 out of 10 clients move on',
      titleHighlight: 'while waiting',
      titleSuffix: 'for a chat reply',
      subtitle:
        'You are busy with a client. They get tired of waiting and book elsewhere. With Bookei, they pick an open slot on your page instantly — 24/7.',
      withoutTitle: 'Without Bookei',
      withoutBadge: '6 messages waiting',
      withoutMessages: [
        'Hi, anything free this Saturday?',
        'How about 3:00 PM?',
        'How much is a session?',
        'Hey, did you see my message?',
      ],
      withoutFoot: 'You reply late at night. Half of them already booked somewhere else.',
      withTitle: 'With Bookei',
      withBadge: '0 messages to answer',
      withBookings: [
        { time: 'Sat 09:00', client: 'Emma Taylor', service: 'Manicure & Care', status: 'Confirmed' },
        { time: 'Sat 10:30', client: 'Lucas Meyer', service: 'Classic Haircut', status: 'Confirmed' },
        { time: 'Sat 14:30', client: 'Clara Novak', service: 'Consultation', status: 'Confirmed' },
      ],
      withFoot: 'Clients book themselves from your bio link. Your schedule updates in real time.',
      cta: 'Start 7-day free trial',
    },
    howItWorks: {
      eyebrow: 'HOW IT WORKS',
      titleMain: 'From bio link to a full calendar',
      titleAccent: 'in 3 steps',
      steps: [
        {
          number: '01',
          title: 'Launch your page in 5 minutes',
          desc: 'Add your services, prices, staff, and working hours. Your branded booking page goes live immediately — no developer needed.',
          pills: ['Services & pricing', 'Your logo & colors', 'Instagram bio link'],
        },
        {
          number: '02',
          title: 'Clients book 24/7 on any device',
          desc: 'Share your link on Instagram, Google Maps, or WhatsApp. Real-time availability prevents double bookings and respects your breaks.',
          pills: ['Zero double bookings', 'Specialist selection', 'No app download'],
        },
        {
          number: '03',
          title: 'Run your whole operation in one dashboard',
          desc: 'Track upcoming appointments, weekly team schedules, time-off blocks, and your private client list — with 0% commission.',
          pills: ['Team calendar', 'Time-off & breaks', '0% marketplace fees'],
        },
      ],
      urlPill: 'alansmsolutions.com/bookei/?company=your-studio',
      publishedBadge: 'Page live',
      confirmedBadge: 'Booking confirmed instantly',
      zeroFeeBadge: '0% commission on every booking',
      cta: 'Start 7-day free trial',
    },
    segments: {
      eyebrow: 'BUILT FOR YOUR INDUSTRY',
      titleMain: 'Tailored for businesses',
      titleAccent: 'that run on appointments',
      subtitle: 'Whether you work solo or manage a full studio team, set up your services and availability in minutes.',
      cardCta: 'Try free →',
      items: [
        {
          id: 'barber',
          title: 'Barbershop',
          desc: 'Fast haircut & beard booking, barber selection, and zero awkward gaps in your day.',
          tag: '24/7 Booking',
          image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'salon',
          title: 'Beauty Salon',
          desc: 'Keep every chair, service duration, and team schedule coordinated in one view.',
          tag: 'Multi-chair',
          image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'clinic',
          title: 'Aesthetics Clinic',
          desc: 'Clean treatment menu, precise slot intervals, and a private client directory.',
          tag: 'Aesthetics',
          image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'nails',
          title: 'Nail & Lash Studio',
          desc: 'Clients book manicures, brows, and refills in 3 taps straight from your Instagram bio.',
          tag: 'Link in bio',
          image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'therapy',
          title: 'Therapy & Coaching',
          desc: 'Calm, private booking calendar for in-person or online sessions with zero distractions.',
          tag: 'Private calendar',
          image: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'health',
          title: 'Wellness & Fitness',
          desc: 'Custom working hours, buffer breaks, and one-click time-off blocks for every specialist.',
          tag: 'Wellness',
          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=700&auto=format&fit=crop',
        },
      ],
    },
    features: {
      titleMain: 'Everything your business needs,',
      titleAccent: 'in one clean place',
      subtitle: 'Booking page, weekly schedule, staff, working hours, and client history. No juggling five separate tools.',
      replacesLabel: 'Replaces:',
      tabs: [
        {
          id: 'site',
          label: 'Booking Page',
          title: 'A clean page built around your brand',
          desc: 'Your own shareable booking link with your logo, brand colors, and service menu — without sending clients to a marketplace full of competitors.',
          bullets: [
            'Custom logo, colors, and clean shareable link',
            '3-tap mobile booking with no client password required',
            'Zero competitor ads and 0% commission',
          ],
          replaces: 'endless back-and-forth DMs and marketplace fees',
        },
        {
          id: 'schedule',
          label: 'Weekly Schedule',
          title: 'Your entire week at a glance',
          desc: 'Clean 7-day grid with specialist filtering, color-coded statuses, and personal time blocks.',
          bullets: [
            'Filter instantly by team member or full studio',
            'Clear visual badges: confirmed, pending, blocked',
            'Add walk-in or phone bookings in seconds',
          ],
          replaces: 'paper notebooks and messy spreadsheets',
        },
        {
          id: 'services',
          label: 'Services & Team',
          title: 'Full control over services, duration & roles',
          desc: 'Define exact service durations, pricing, and invite team members with role-based permissions.',
          bullets: [
            'Unlimited services with custom price & duration',
            'Team invitations (Owner, Admin, Specialist)',
            'Manage multiple workspaces under one account',
          ],
          replaces: 'scattered price lists and manual coordination',
        },
        {
          id: 'hours',
          label: 'Hours & Time-Off',
          title: 'Your availability rules always respected',
          desc: 'Set daily opening hours, lunch breaks, holidays, and per-specialist days off so no one books when you are closed.',
          bullets: [
            'Per-day opening hours and automatic break gaps',
            'One-click holiday and personal time-off blocks',
            'Smart slot calculation with zero manual math',
          ],
          replaces: 'accidental out-of-hours bookings',
        },
        {
          id: 'clients',
          label: 'Client Directory',
          title: 'Every client and visit history in one list',
          desc: 'Every online booking automatically builds your private, searchable client database.',
          bullets: [
            'Instant search by name or phone number',
            'Full booking history per client',
            '100% owned by your business — never shared',
          ],
          replaces: 'hunting through call logs and chat threads',
        },
        {
          id: 'billing',
          label: 'Transparent Pricing',
          title: 'Simple flat monthly plans with no card trap',
          desc: 'Try everything free for 7 days. Continue with Solo ($9/mo) or Studio ($27/mo) — always 0% commission.',
          bullets: [
            'Full access during your 7-day free trial',
            'Flat predictable monthly pricing',
            'Zero hidden fees or per-booking percentages',
          ],
          replaces: 'expensive SaaS tiers and 15–20% commissions',
        },
      ],
      cta: 'Start 7-day free trial',
    },
    pricing: {
      eyebrow: 'TRANSPARENT PRICING · USD',
      titleMain: 'Plans starting at $9/month —',
      titleAccent: 'always 0% commission',
      subtitle: 'Start your 7-day free trial with no credit card required. Upgrade seamlessly as your team grows — billed in 9 currencies (USD, EUR, GBP, AUD, CAD, AED, NOK, PLN, BRL).',
      tiers: [
        {
          id: 'solo',
          name: 'Solo',
          badge: 'Best for independents',
          price: '$9',
          period: '/mo',
          regularPriceNote: 'Flat monthly rate · 0% booking commission',
          staffLimit: '1 professional',
          desc: 'Everything an independent specialist needs to accept online bookings 24/7.',
          cta: 'Start 7-day free trial',
          features: [
            'Unlimited online bookings (0% commission)',
            'Branded public booking page with logo & colors',
            'Weekly calendar & full admin dashboard',
            'Working hours, breaks & vacation blocking',
            'Private client directory & visit history',
            'No lock-in contracts or surprise fees',
          ],
        },
        {
          id: 'studio',
          name: 'Studio',
          badge: 'Recommended · Teams',
          price: '$27',
          period: '/mo',
          regularPriceNote: 'Flat rate for the whole team · 0% commission',
          staffLimit: '3 to 5 professionals',
          desc: 'Built for barbershops, salons, and clinics coordinating multiple specialists.',
          cta: 'Start 7-day free trial',
          features: [
            'Everything included in Solo',
            'Up to 5 professionals with individual schedules',
            'Role-based team access (Admin / Specialist)',
            'Instant per-specialist calendar filtering',
            'Individual time-off & holiday blocks',
            'Priority direct founder support',
          ],
        },
        {
          id: 'clinic',
          name: 'Clinic',
          badge: 'Best for clinics',
          price: '$79',
          period: '/mo',
          regularPriceNote: 'Flat monthly rate · 9 currencies (USD, EUR, GBP, AUD, CAD, AED, NOK, PLN, BRL) · 0% commission',
          staffLimit: 'Up to 15 professionals',
          desc: 'Built for multi-practitioner clinics and busy studios that want fewer no-shows.',
          cta: 'Start 7-day free trial',
          features: [
            'Everything included in Studio',
            'Up to 15 professionals with individual schedules',
            'Automated email & WhatsApp reminders (configurable)',
            'Self-service booking cancel links with cutoff policy',
            'Waitlist with instant alerts when slots open',
            'Priority support & 0% booking commission',
          ],
        },
        {
          id: 'custom',
          name: 'Custom / Multi-unit',
          price: 'Custom',
          period: 'quote',
          regularPriceNote: 'Engineered by AlanSM Solutions',
          staffLimit: '15+ pros or bespoke platform',
          desc: 'For larger clinics, multi-location brands, or custom websites & CRM integrations.',
          cta: 'Request custom quote',
          features: [
            'Unlimited professionals & locations',
            'Bespoke website design & custom domain',
            'Advanced technical Google SEO',
            'CRM & API integrations (Salesforce, webhooks)',
            'Tailored business workflow automation',
            'Direct engineering partnership',
          ],
        },
      ],
      roiBannerStrong: 'One month of Solo costs less than a single appointment.',
      roiBannerText: 'Saving just 1 client per month who would have dropped off waiting for a reply pays for the entire platform.',
      paymentNote: '7 days free, no credit card required · Automated reminders, waitlist & cancel links · 9 currencies · 0% commission.',
    },
    portfolio: {
      eyebrow: 'SELECTED WORK',
      titleMain: 'Live projects built for',
      titleAccent: 'real clients',
      subtitle: 'Booking systems, specialist websites, and client portals crafted by AlanSM Solutions.',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'booking', label: 'Booking & Therapy' },
        { id: 'beauty', label: 'Beauty & Salons' },
        { id: 'web', label: 'Apps & Web' },
      ],
      visitLabel: 'Visit live site',
      projects: [
        {
          name: 'VaiCar',
          role: 'Urban Mobility & Local Rides App · Brazil',
          category: 'web',
          categoryLabel: 'Apps & Web',
          desc: 'Local ride-hailing and delivery platform in São Sebastião featuring 100% direct Pix payments to drivers, referral rewards, and partner tools.',
          url: 'https://vaicar.app',
          image: '/images/vaicar-logo.png',
        },
        {
          name: 'Espaço Angélica do Carmo',
          role: 'Haute Nail Atelier · Online Booking',
          category: 'beauty',
          categoryLabel: 'Beauty & Salons',
          desc: 'Private luxury nail design studio in São Sebastião with an elevated brand site and custom integrated online appointment scheduling.',
          url: 'https://espacoangelica.alansmsolutions.com',
          image: '/images/espaco-angelica-logo.png',
        },
        {
          name: 'Joanna Filek',
          role: 'Psychotherapy · Kraków',
          category: 'booking',
          categoryLabel: 'Booking & Therapy',
          desc: 'Clean psychotherapy practice platform with clear service presentation and direct online consultation booking.',
          url: 'https://joannafilek.com',
          image: 'https://joannafilek.com/images/joanna.png',
        },
        {
          name: 'Daniela Torp',
          role: 'Intimacy Coach · Private Booking',
          category: 'booking',
          categoryLabel: 'Booking & Therapy',
          desc: 'Private coaching portal with a dedicated booking calendar and full independence from third-party marketplaces.',
          url: 'https://she.alansmsolutions.com',
          image: 'https://she.alansmsolutions.com/images/daniela.jpg',
        },
        {
          name: 'Jessica Franco',
          role: 'Nail Designer & Salon',
          category: 'beauty',
          categoryLabel: 'Beauty & Salons',
          desc: 'Modern nail studio showcase highlighting portfolio craftsmanship and seamless mobile client booking.',
          url: 'https://jessicafranco.alansmsolutions.com',
          image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&auto=format&fit=crop',
        },
        {
          name: 'Litoral em Movimento',
          role: 'Tourism Portal · Brazil',
          category: 'web',
          categoryLabel: 'Tourism & Web',
          desc: 'Regional coastal tourism guide for São Paulo designed for fast mobile browsing and local business discovery.',
          url: 'https://www.litoralemmovimento.alansmsolutions.com',
          image: 'https://www.litoralemmovimento.alansmsolutions.com/images/logo.jpg',
        },
        {
          name: 'Salão da Michelly',
          role: 'Beauty Salon',
          category: 'beauty',
          categoryLabel: 'Beauty & Salons',
          desc: 'Elegant beauty salon web presence tailored for local clients and effortless appointment inquiries.',
          url: 'https://salaomichelly.alansmsolutions.com',
          image: 'https://raw.githubusercontent.com/alansmorais/salaomichelly/refs/heads/main/Michelly%20Salon/images/Michelly_Rose-Gold_Salon_Logo.png',
        },
      ],
    },
    faq: {
      titleMain: 'Frequently asked',
      titleAccent: 'questions',
      items: [
        {
          q: 'How does the 7-day free trial work?',
          a: 'Sign up in 2 minutes with no credit card required. You get full access to your public booking page, weekly calendar, team management, and admin dashboard for 7 full days.',
        },
        {
          q: 'Is booking commission really 0%?',
          a: 'Yes — 0% forever. We never take a cut of your appointments or new clients. You only pay the flat monthly rate (Solo $9/mo or Studio $27/mo).',
        },
        {
          q: 'Do my clients have to download an app or create an account?',
          a: 'No. They tap your link from Instagram, WhatsApp, or Google Maps, pick a service and time slot, and confirm right in their mobile browser.',
        },
        {
          q: 'Can I start on Solo and upgrade to Studio when I hire staff?',
          a: 'Yes — upgrade anytime while keeping all your clients, bookings, and the exact same booking page URL.',
        },
        {
          q: 'Do you also build custom websites and tailored systems?',
          a: 'Yes! Under our Custom plan, AlanSM Solutions builds bespoke websites, client portals, and CRM automations.',
        },
      ],
    },
    footer: {
      tagline: 'Independent online booking systems and clean digital engineering for businesses across Europe and Latin America.',
      navTitle: 'Navigation',
      productTitle: 'Bookei',
      languagesTitle: 'Languages',
      contactTitle: 'Contact',
      tryFree: 'Start 7-day free trial',
      signIn: 'Sign in to dashboard',
      productDetails: 'Product details',
      bannerTitle: 'Need a custom website, portal, or booking workflow?',
      bannerSub: 'Talk directly with Alan — free discovery chat and transparent proposal.',
      bannerCta: 'Get in touch',
      securityNote: 'Protected with SSL encryption · Cloudflare & Firebase infrastructure · 0% commission',
      rights: 'All rights reserved.',
      terms: 'Terms',
      privacy: 'Privacy',
      location: 'Kraków & Gaj (Mogilany), Poland · Oslo, Norway · São Sebastião (Pontal da Cruz, SP), Brazil',
    },
  },

  no: {
    nav: {
      features: 'Funksjoner',
      segments: 'Bransjer',
      howItWorks: 'Slik fungerer det',
      pricing: 'Priser',
      portfolio: 'Prosjekter',
      faq: 'FAQ',
      signIn: 'Logg inn',
      cta: 'Prøv 7 dager gratis',
    },
    hero: {
      proofPillStrong: 'Fra 99 kr/mnd · 0% provisjon',
      proofPillText: 'Klar på 5 minutter · ideell for Oslo og hele Norge',
      eyebrow: 'Online bookingsystem for frisører, barbershops, klinikker og terapeuter i Norge',
      titleMain: 'Full kalender, færre avbestillinger.',
      titleAccent: 'Du bare møter opp.',
      subtitle:
        'Din egen bookingside, ukeskalender og kunderegister på ett sted — uten provisjon per bestilling. Slutt å miste kunder som venter på svar på melding.',
      ctaPrimary: 'Prøv 7 dager gratis',
      ctaSecondary: 'Se priser',
      microcopy: '7 dager gratis uten bankkort · klar på 5 minutter · 0% provisjon',
      viewAsLabel: 'Se som:',
      workflowTabs: [
        { id: 'booking', label: 'Kundeside' },
        { id: 'calendar', label: 'Ukeskalender' },
        { id: 'dashboard', label: 'Adminpanel' },
      ],
      presets: [
        {
          id: 'barber',
          label: 'Barbershop',
          studioName: 'Grünerløkka Barber',
          service1: 'Herreklipp & skjeggtrim',
          price1: '590 kr · 45 min',
          service2: 'Skin Fade Classic',
          price2: '450 kr · 30 min',
          bookingClient: 'Henrik Solberg',
          bookingDetail: 'Herreklipp & skjegg · Lør 10:30',
        },
        {
          id: 'beauty',
          label: 'Frisør & Skjønnhet',
          studioName: 'Majorstuen Studio',
          service1: 'Klipp & føn',
          price1: '890 kr · 60 min',
          service2: 'Vipper & bryn',
          price2: '650 kr · 45 min',
          bookingClient: 'Ingrid Hansen',
          bookingDetail: 'Klipp & føn · Fre 14:30',
        },
        {
          id: 'clinic',
          label: 'Klinikk / Terapi',
          studioName: 'Oslo Helse & Terapi',
          service1: '1-til-1 konsultasjon',
          price1: '1 100 kr · 50 min',
          service2: 'Oppfølgingstime',
          price2: '890 kr · 45 min',
          bookingClient: 'Sofie Larsen',
          bookingDetail: 'Konsultasjon · Tor 11:00',
        },
      ],
      mockupPaymentBadge: '0% provisjon · Direkte',
      mockupPushTitle: 'Ny timebestilling på nett',
      mockupConfirmBadge: 'Time bekreftet',
      mockupServiceTitle: 'Velg behandling',
    },
    comparison: {
      titlePrefix: '7 av 10 kunder går videre',
      titleHighlight: 'mens de venter',
      titleSuffix: 'på svar på melding',
      subtitle:
        'Du er opptatt med en kunde. Neste kunde blir lei av å vente og bestiller et annet sted. Med Bookei velger de ledig tid direkte på siden din — døgnet rundt.',
      withoutTitle: 'Uten Bookei',
      withoutBadge: '6 ubesvarte meldinger',
      withoutMessages: [
        'Hei, har du noe ledig på lørdag?',
        'Hva med kl. 15:00?',
        'Hva koster klipp og skjegg?',
        'Hei, så du meldingen min?',
      ],
      withoutFoot: 'Du svarer sent på kvelden. Halvparten har allerede bestilt hos noen andre.',
      withTitle: 'Med Bookei',
      withBadge: '0 meldinger å svare på',
      withBookings: [
        { time: 'Lør 09:00', client: 'Ingrid H.', service: 'Klipp & føn', status: 'Bekreftet' },
        { time: 'Lør 10:30', client: 'Henrik S.', service: 'Herreklipp', status: 'Bekreftet' },
        { time: 'Lør 14:30', client: 'Sofie L.', service: 'Konsultasjon', status: 'Bekreftet' },
      ],
      withFoot: 'Kundene bestiller selv via lenken i bio. Kalenderen oppdateres i sanntid.',
      cta: 'Prøv 7 dager gratis',
    },
    howItWorks: {
      eyebrow: 'SLIK FUNGERER DET',
      titleMain: 'Fra lenke i bio til full kalender',
      titleAccent: 'på 3 enkle steg',
      steps: [
        {
          number: '01',
          title: 'Lag din bookingside på 5 minutter',
          desc: 'Legg inn behandlinger, priser, ansatte og åpningstider. Din egen bookingside med logo og farger er klar med én gang.',
          pills: ['Behandlinger og priser', 'Egen logo og farger', 'Lenke til Instagram'],
        },
        {
          number: '02',
          title: 'Kundene bestiller 24/7 fra mobilen',
          desc: 'Del lenken på Instagram, Google Maps eller SMS. Systemet beregner ledige tider automatisk og hindrer dobbeltbookinger.',
          pills: ['Ingen dobbeltbooking', 'Velg behandler', 'Ingen app å laste ned'],
        },
        {
          number: '03',
          title: 'Styr hele bedriften fra ett panel',
          desc: 'Full oversikt over ukeskalender, team, ferieblokkeringer og eget kunderegister — alltid med 0% provisjon.',
          pills: ['Teamkalender', 'Ferie og pauser', '0% markedsplassgebyr'],
        },
      ],
      urlPill: 'alansmsolutions.com/bookei/?company=ditt-studio',
      publishedBadge: 'Side publisert',
      confirmedBadge: 'Bestilling lagret umiddelbart',
      zeroFeeBadge: '0% provisjon på alle bestillinger',
      cta: 'Start 7 dager gratis',
    },
    segments: {
      eyebrow: 'LAGET FOR DIN BRANSJE',
      titleMain: 'Skreddersydd for bedrifter',
      titleAccent: 'som lever av timeboka',
      subtitle: 'Enten du driver alene i Oslo eller leder et team med flere spesialister — oppsettet tar bare noen få minutter.',
      cardCta: 'Prøv gratis →',
      items: [
        {
          id: 'barber',
          title: 'Barbershop',
          desc: 'Rask booking for klipp og skjegg, valg av barber og ingen tomme hull i arbeidsdagen.',
          tag: 'Booking 24/7',
          image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'salon',
          title: 'Frisørsalong',
          desc: 'Full oversikt over alle stoler, behandlingstider og skiftplan for hele teamet.',
          tag: 'Flere stoler',
          image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'clinic',
          title: 'Hud- & skjønnhetsklinikk',
          desc: 'Ryddig behandlingsmeny, nøyaktige tidsintervaller og privat kundehistorikk.',
          tag: 'Klinikk',
          image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'nails',
          title: 'Negler, vipper & bryn',
          desc: 'Kundene booker manikyr og påfyll på 3 klikk rett fra Instagram-profilen din.',
          tag: 'Lenke i bio',
          image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'therapy',
          title: 'Terapi & coaching',
          desc: 'Rolig, diskret kalender for fysiske timer og videokonsultasjoner uten støy.',
          tag: 'Privat kalender',
          image: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?q=80&w=700&auto=format&fit=crop',
        },
        {
          id: 'health',
          title: 'Fysioterapi & PT',
          desc: 'Egne arbeidstider, pauser mellom timer og enkel blokkering av ferie og fridager.',
          tag: 'Helse & trening',
          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=700&auto=format&fit=crop',
        },
      ],
    },
    features: {
      titleMain: 'Alt bedriften din trenger,',
      titleAccent: 'på ett ryddig sted',
      subtitle: 'Bookingside, ukeskalender, ansatte, åpningstider og kundehistorikk. Ingen rot med fem ulike apper.',
      replacesLabel: 'Erstatter:',
      tabs: [
        {
          id: 'site',
          label: 'Bookingside',
          title: 'En ren side bygget rundt din merkevare',
          desc: 'Din egen delbare lenke med logo, farger og tjenesteliste — uten å sende kunder til en markedsplass full av konkurrenter.',
          bullets: [
            'Egen logo, farger og enkel lenke til Instagram og Google',
            'Bestilling på 3 trykk uten at kunden må lage passord',
            'Ingen reklame for andre salonger og 0% provisjon',
          ],
          replaces: 'endeløse meldinger og dyre markedsplasser',
        },
        {
          id: 'schedule',
          label: 'Ukeskalender',
          title: 'Hele uken synlig på ett øyeblikk',
          desc: 'Tydelig 7-dagers oversikt med filtrering per behandler, fargekoder og egne blokkeringer.',
          bullets: [
            'Filtrer umiddelbart per ansatt eller hele salongen',
            'Klare statuser: bekreftet, avventer, blokkert',
            'Legg inn drop-in og telefonbestillinger på sekunder',
          ],
          replaces: 'papirkalender og uoversiktlige regneark',
        },
        {
          id: 'services',
          label: 'Tjenester & team',
          title: 'Full kontroll på priser, varighet og roller',
          desc: 'Sett nøyaktig varighet og pris per behandling og inviter teamet med egne roller.',
          bullets: [
            'Ubegrenset antall tjenester med egen tid og pris',
            'Teaminvitasjoner (Eier, Admin, Spesialist)',
            'Administrer flere avdelinger fra samme konto',
          ],
          replaces: 'spredte prislister og manuell koordinering',
        },
        {
          id: 'hours',
          label: 'Åpningstider & fri',
          title: 'Reglene dine blir alltid respektert',
          desc: 'Sett åpningstider per ukedag, lunsjpauser, helligdager og ferie per spesialist.',
          bullets: [
            'Individuelle åpningstider og automatiske pauser',
            'Blokker ferie og fravær med ett klikk',
            'Smart beregning av ledige tidspunkter',
          ],
          replaces: 'feilbookinger utenfor arbeidstid',
        },
        {
          id: 'clients',
          label: 'Kunderegister',
          title: 'Alle kunder og besøkshistorikk samlet',
          desc: 'Hver online bestilling bygger automatisk ditt eget, private kunderegister.',
          bullets: [
            'Raskt søk på navn eller telefonnummer',
            'Full historikk over tidligere behandlinger',
            '100% eid av din bedrift — deles aldri',
          ],
          replaces: 'leting i anropslogg og SMS-tråder',
        },
        {
          id: 'billing',
          label: 'Enkle priser',
          title: 'Fast lav månedspris uten skjulte gebyrer',
          desc: 'Prøv alt gratis i 7 dager. Fortsett med Solo (99 kr/mnd) eller Studio (299 kr/mnd) — alltid 0% provisjon.',
          bullets: [
            'Full tilgang i 7 dager helt gratis uten kort',
            'Forutsigbar fast månedspris i NOK',
            'Ingen bindingstid og 0% provisjon per kunde',
          ],
          replaces: 'dyre abonnementer og 15–20% provisjon',
        },
      ],
      cta: 'Prøv 7 dager gratis',
    },
    pricing: {
      eyebrow: 'ENKLE PRISER · NOK',
      titleMain: 'Planer fra 99 kr i måneden —',
      titleAccent: 'alltid 0% provisjon',
      subtitle: 'Start 7 dager gratis uten bankkort. Oppgrader sømløst når teamet vokser.',
      tiers: [
        {
          id: 'solo',
          name: 'Solo',
          badge: 'Best for selvstendige',
          price: '99 kr',
          period: '/mnd',
          regularPriceNote: 'Fast månedspris · 0% provisjon på bestillinger',
          staffLimit: '1 spesialist',
          desc: 'Alt en selvstendig behandler trenger for å ta imot online bookinger 24/7.',
          cta: 'Prøv 7 dager gratis',
          features: [
            'Ubegrensede online bestillinger (0% provisjon)',
            'Egen bookingside med din logo og dine farger',
            'Ukeskalender og komplett adminpanel',
            'Åpningstider, pauser og ferieblokkering',
            'Privat kunderegister og besøkshistorikk',
            'Ingen bindingstid eller skjulte gebyrer',
          ],
        },
        {
          id: 'studio',
          name: 'Studio',
          badge: 'Anbefalt · Team',
          price: '299 kr',
          period: '/mnd',
          regularPriceNote: 'Fast pris for hele teamet · 0% provisjon',
          staffLimit: '3 til 5 spesialister',
          desc: 'Laget for frisører, barbershops og klinikker i Oslo og Norge med flere ansatte.',
          cta: 'Prøv 7 dager gratis',
          features: [
            'Alt inkludert i Solo-planen',
            'Opptil 5 spesialister med egne kalendere',
            'Rollebasert tilgang (Admin / Spesialist)',
            'Rask kalenderfiltrering per ansatt',
            'Individuelle ferier og fridager',
            'Prioritert direkte støtte',
          ],
        },
        {
          id: 'clinic',
          name: 'Clinic',
          badge: 'For klinikker',
          price: '799 kr',
          period: '/mnd',
          regularPriceNote: 'Fast månedspris · 0% provisjon',
          staffLimit: 'Opptil 15 spesialister',
          desc: 'For klinikker og større team som vil ha færre uteblivelser.',
          cta: 'Prøv 7 dager gratis',
          features: [
            'Alt inkludert i Studio',
            'Opptil 15 spesialister med egne kalendere',
            'Automatiske påminnelser og venteliste',
            'Lenke for enkel avbestilling',
            'Prioritert støtte',
            'Fast pris · 0% provisjon',
          ],
        },
        {
          id: 'custom',
          name: 'Custom / Flere avdelinger',
          price: 'Tilbud',
          period: 'på forespørsel',
          regularPriceNote: 'Skreddersydd av AlanSM Solutions',
          staffLimit: '15+ spesialister eller egen plattform',
          desc: 'For større klinikker, kjeder eller bedrifter som ønsker egen nettside og CRM-integrasjon.',
          cta: 'Be om tilbud',
          features: [
            'Ubegrenset antall spesialister og avdelinger',
            'Skreddersydd nettside og eget domene',
            'Avansert teknisk Google SEO',
            'CRM- og API-integrasjoner (Salesforce, webhooks)',
            'Tilpasset automatisering av arbeidsflyt',
            'Direkte samarbeid med utvikler',
          ],
        },
      ],
      roiBannerStrong: 'Én måned med Solo koster mindre enn en kvart klipp i Oslo.',
      roiBannerText: 'Hvis bare 1 kunde i måneden booker selv i stedet for å gi opp på melding, har systemet betalt seg selv mange ganger.',
      paymentNote: '7 dager gratis uten bankkort · Ingen bindingstid · 0% provisjon per bestilling.',
    },
    portfolio: {
      eyebrow: 'UTVALGTE PROSJEKTER',
      titleMain: 'Reelle løsninger i',
      titleAccent: 'produksjon',
      subtitle: 'Bookingsystemer, profesjonelle nettsider og apper bygget av AlanSM Solutions.',
      filters: [
        { id: 'all', label: 'Alle' },
        { id: 'booking', label: 'Booking & Helse' },
        { id: 'beauty', label: 'Skjønnhet & Salong' },
        { id: 'web', label: 'Apper & Web' },
      ],
      visitLabel: 'Besøk siden',
      projects: [
        {
          name: 'VaiCar',
          role: 'Lokal mobilitetsapp · Brasil',
          category: 'web',
          categoryLabel: 'Apper & Web',
          desc: 'Lokal plattform for kjøring og levering i São Sebastião med direkte betaling og verveprogram.',
          url: 'https://vaicar.app',
          image: '/images/vaicar-logo.png',
        },
        {
          name: 'Espaço Angélica do Carmo',
          role: 'Neglestudio · Online Booking',
          category: 'beauty',
          categoryLabel: 'Skjønnhet & Salong',
          desc: 'Eksklusivt neglestudio med egen nettside og skreddersydd online timebestilling.',
          url: 'https://espacoangelica.alansmsolutions.com',
          image: '/images/espaco-angelica-logo.png',
        },
        {
          name: 'Joanna Filek',
          role: 'Psykoterapi · Kraków',
          category: 'booking',
          categoryLabel: 'Booking & Helse',
          desc: 'Profesjonell nettside for psykoterapipraksis med tydelig tjenesteoversikt og direkte timebestilling.',
          url: 'https://joannafilek.com',
          image: 'https://joannafilek.com/images/joanna.png',
        },
        {
          name: 'Daniela Torp',
          role: 'Intimacy Coach · Privat Booking',
          category: 'booking',
          categoryLabel: 'Booking & Helse',
          desc: 'Privat coachingportal med egen kalender og full uavhengighet fra tredjepartsportaler.',
          url: 'https://she.alansmsolutions.com',
          image: 'https://she.alansmsolutions.com/images/daniela.jpg',
        },
        {
          name: 'Jessica Franco',
          role: 'Nail Designer & Salong',
          category: 'beauty',
          categoryLabel: 'Skjønnhet & Salong',
          desc: 'Moderne porteføljeside for neglestudio med rask mobilbooking for kunder.',
          url: 'https://jessicafranco.alansmsolutions.com',
          image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&auto=format&fit=crop',
        },
        {
          name: 'Litoral em Movimento',
          role: 'Turismeportal · Brasil',
          category: 'web',
          categoryLabel: 'Apper & Web',
          desc: 'Regional reiseguide optimalisert for rask lastetid på mobil.',
          url: 'https://www.litoralemmovimento.alansmsolutions.com',
          image: 'https://www.litoralemmovimento.alansmsolutions.com/images/logo.jpg',
        },
        {
          name: 'Salão da Michelly',
          role: 'Skjønnhetssalong',
          category: 'beauty',
          categoryLabel: 'Skjønnhet & Salong',
          desc: 'Elegant nettside for lokal skjønnhetssalong laget for enkel timebestilling.',
          url: 'https://salaomichelly.alansmsolutions.com',
          image: 'https://raw.githubusercontent.com/alansmorais/salaomichelly/refs/heads/main/Michelly%20Salon/images/Michelly_Rose-Gold_Salon_Logo.png',
        },
      ],
    },
    faq: {
      titleMain: 'Ofte stilte spørsmål',
      titleAccent: '(FAQ)',
      items: [
        {
          q: 'Hvordan fungerer 7 dager gratis prøveperiode?',
          a: 'Du oppretter konto på 2 minutter uten bankkort og får full tilgang til din egen bookingside, ukeskalender og adminpanel i 7 fulle dager.',
        },
        {
          q: 'Er det virkelig 0% provisjon på bestillinger?',
          a: 'Ja — 0% for alltid. Vi tar aldri prosentandel av timene dine. Du betaler kun fast månedspris (Solo 99 kr/mnd eller Studio 299 kr/mnd).',
        },
        {
          q: 'Må kundene mine laste ned en app for å bestille?',
          a: 'Nei. De klikker på lenken din fra Instagram, Google Maps eller SMS og bestiller direkte i nettleseren på mobilen.',
        },
        {
          q: 'Passer Bookei for salonger og klinikker i Oslo og resten av Norge?',
          a: 'Ja! Bookei støtter norsk tidssone (Europe/Oslo), flere behandlere med egne arbeidstider, og fungerer raskt på alle enheter.',
        },
        {
          q: 'Lager dere også skreddersydde nettsider og integrasjoner?',
          a: 'Ja — under Custom-planen bygger AlanSM Solutions skreddersydde nettsider, kundeportaler og CRM-automatisering.',
        },
      ],
    },
    footer: {
      tagline: 'Uavhengig online bookingsystem og ren digital utvikling for bedrifter i Norge, Polen, Brasil og resten av verden.',
      navTitle: 'Navigasjon',
      productTitle: 'Bookei',
      languagesTitle: 'Språk & regioner',
      contactTitle: 'Kontakt',
      tryFree: 'Prøv 7 dager gratis',
      signIn: 'Logg inn i panelet',
      productDetails: 'Produktdetaljer',
      bannerTitle: 'Trenger du en skreddersydd nettside eller bookingløsning?',
      bannerSub: 'Snakk direkte med Alan — gratis uforpliktende prat og tydelig tilbud.',
      bannerCta: 'Ta kontakt',
      securityNote: 'SSL-kryptering · Cloudflare & Firebase infrastruktur · 0% provisjon',
      rights: 'Alle rettigheter forbeholdt.',
      terms: 'Vilkår',
      privacy: 'Personvern',
      location: 'Oslo, Norge · Kraków & Gaj (Mogilany), Polen · São Sebastião, Brasil',
    },
  },
};
