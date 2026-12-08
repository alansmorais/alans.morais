import { Language } from '../types';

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
    mockupClientLabel: string;
    mockupOwnerLabel: string;
    mockupPaymentBadge: string;
    mockupPushTitle: string;
    mockupPushBody: string;
    mockupConfirmBadge: string;
    mockupServiceTitle: string;
    mockupServiceRow1: string;
    mockupServiceRow2: string;
    mockupPrice1: string;
    mockupPrice2: string;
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
  features: {
    titleMain: string;
    titleAccent: string;
    subtitle: string;
    replacesLabel: string;
    tabs: CleanFeatureTab[];
    cta: string;
  };
  pricing: {
    titleMain: string;
    titleAccent: string;
    subtitle: string;
    recommendedBadge: string;
    plans: {
      founder: {
        name: string;
        tagline: string;
        price: string;
        period: string;
        shortPrice: string;
        subNote: string;
        promoNote: string;
        cta: string;
        microcopy: string;
        features: string[];
        roiNote: string;
        guarantee: string;
      };
      custom: {
        name: string;
        tagline: string;
        price: string;
        period: string;
        shortPrice: string;
        subNote: string;
        promoNote: string;
        cta: string;
        microcopy: string;
        features: string[];
        roiNote: string;
        guarantee: string;
      };
    };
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

export const cleanLandingData: Record<Language, CleanLandingContent> = {
  pl: {
    nav: {
      features: 'Funkcje',
      howItWorks: 'Jak to działa',
      pricing: 'Cennik',
      portfolio: 'Realizacje',
      faq: 'FAQ',
      signIn: 'Zaloguj się',
      cta: 'Testuj 7 dni za darmo',
    },
    hero: {
      proofPillStrong: 'Oferta startowa dla 10 firm',
      proofPillText: '20 zł/mies. przez BLIK · 0% prowizji',
      eyebrow: 'System rezerwacji online dla salonów, gabinetów i specjalistów',
      titleMain: 'Twój klient umawia się sam.',
      titleAccent: 'Ty tylko pracujesz.',
      subtitle:
        'Własna strona rezerwacji, kalendarz tygodniowy i panel firmy w jednym miejscu. Koniec z odpisywaniem w nocy na wiadomości „czy jest wolny termin?”.',
      ctaPrimary: 'Rozpocznij 7 dni za darmo',
      ctaSecondary: 'Zobacz jak działa',
      microcopy: 'Bez karty płatniczej · gotowe w 5 minut · 0% prowizji od wizyt',
      mockupClientLabel: 'Twój klient',
      mockupOwnerLabel: 'Twój panel',
      mockupPaymentBadge: '0% prowizji · BLIK',
      mockupPushTitle: 'Nowa rezerwacja online',
      mockupPushBody: 'Anna Kowalska · Strzyżenie · Sob 10:30',
      mockupConfirmBadge: 'Termin potwierdzony',
      mockupServiceTitle: 'Wybierz usługę',
      mockupServiceRow1: 'Strzyżenie i stylizacja',
      mockupServiceRow2: 'Konsultacja indywidualna',
      mockupPrice1: '120 zł · 45 min',
      mockupPrice2: '180 zł · 60 min',
    },
    comparison: {
      titlePrefix: '7 na 10 klientów rezygnuje,',
      titleHighlight: 'gdy czeka na odpowiedź',
      titleSuffix: 'w wiadomościach',
      subtitle:
        'Jesteś w trakcie wizyty. Klient nie czeka i rezerwuje u konkurencji. Z AlanSM Booking wybiera wolną godzinę od razu na Twojej stronie — 24/7.',
      withoutTitle: 'Bez AlanSM Booking',
      withoutBadge: '6 wiadomości czeka',
      withoutMessages: [
        'Hej, masz coś wolnego w sobotę?',
        'A o 15:00 da radę?',
        'Ile kosztuje wizyta u Ani?',
        'Halo, widziałaś moją wiadomość?',
      ],
      withoutFoot: 'Odpisujesz dopiero wieczorem. Połowa klientów już umówiła się gdzie indziej.',
      withTitle: 'Z AlanSM Booking',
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
      cta: 'Uruchom bezpłatny test',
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
            'Oferta dla 10 pierwszych firm: tylko 20 zł/mies.',
            'Szybka aktywacja BLIK na telefon (786 847 620)',
          ],
          replaces: 'drogie abonamenty z ukrytymi prowizjami',
        },
      ],
      cta: 'Wypróbuj za darmo przez 7 dni',
    },
    pricing: {
      titleMain: 'Prosty, uczciwy cennik —',
      titleAccent: '0% prowizji od wizyt',
      subtitle: 'Jedna odzyskana wizyta miesięcznie z nawiązką spłaca cały system.',
      recommendedBadge: 'Polecany · 10 miejsc',
      plans: {
        founder: {
          name: 'Plan Startowy (Founder)',
          tagline: 'Pełny system AlanSM Booking dla pierwszych 10 firm w Polsce',
          price: '20 zł',
          period: '/mies.',
          shortPrice: '20 zł',
          subNote: 'Po 7-dniowym bezpłatnym okresie próbnym · płatność BLIK na telefon',
          promoNote: 'Cena promocyjna dla pierwszych 10 firm — bez podpinania karty',
          cta: 'Rozpocznij 7 dni za darmo',
          microcopy: 'Bez karty kredytowej · uruchomienie w 5 minut',
          features: [
            'Nielimitowana liczba rezerwacji online (0% prowizji)',
            'Własna spersonalizowana strona rezerwacji',
            'Grafik tygodniowy i panel administracyjny',
            'Zarządzanie usługami, zespołem i godzinami pracy',
            'Blokady urlopów i przerw w pracy',
            'Prywatna baza klientów i historia wizyt',
            'Prosta płatność BLIK bez automatycznych pobrań z karty',
            'Bezpośrednie wsparcie twórcy systemu',
          ],
          roiNote: 'Zamiast oddawać 15–20% prowizji portalom, płacisz stałe 20 zł miesięcznie i zatrzymujesz 100% swojego przychodu.',
          guarantee: '7 dni testów za darmo — przedłużasz tylko, jeśli widzisz realne efekty.',
        },
        custom: {
          name: 'System Dedykowany / Custom',
          tagline: 'Indywidualna strona, rezerwacje, CRM lub automatyzacja pod Twoją firmę',
          price: 'Wycena',
          period: 'indywidualna',
          shortPrice: 'Indywidualnie',
          subNote: 'Projekt szyty na miarę przez AlanSM Solutions (Kraków & zdalnie)',
          promoNote: 'Dedykowana domena, własne integracje i indywidualny design',
          cta: 'Zapytaj o wycenę projektu',
          microcopy: 'Bezpłatna konsultacja · odpowiedź w 24h',
          features: [
            'Projekt graficzny 100% dopasowany do Twojej marki',
            'Własna domena i zaawansowane SEO pod Google',
            'Dedykowane formularze, płatności lub panel klienta',
            'Integracje z CRM (Salesforce, webhooki, e-mail)',
            'Automatyzacja procesów i raportowania w firmie',
            'Pełne wdrożenie, szkolenie i opieka techniczna',
          ],
          roiNote: 'Idealne rozwiązanie dla klinik, marek premium i firm potrzebujących niestandardowej architektury.',
          guarantee: 'Jasny harmonogram, stały kontakt z inżynierem i zero ukrytych kosztów.',
        },
      },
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
        { id: 'web', label: 'Turystyka i WWW' },
      ],
      visitLabel: 'Zobacz projekt',
      projects: [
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
          a: 'Zakładasz konto w 2 minuty bez podawania karty płatniczej. Przez pełne 7 dni korzystasz ze wszystkich funkcji AlanSM Booking — własnej strony rezerwacji, kalendarza i panelu zarządzania.',
        },
        {
          q: 'Czy naprawdę płacę 0% prowizji od rezerwacji?',
          a: 'Tak. Nie pobieramy żadnego procentu od Twoich wizyt ani od nowych klientów. Płacisz wyłącznie stałą opłatę miesięczną (w ofercie startowej 20 zł/mies.).',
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
          q: 'Czy mogę dodać kilku specjalistów i różne godziny pracy?',
          a: 'Tak. Możesz dodać cały zespół, ustawić indywidualne godziny pracy, przerwy oraz blokady urlopowe dla każdej osoby osobno.',
        },
        {
          q: 'Czy system działa dobrze na telefonie?',
          a: 'Tak, zarówno publiczna strona rezerwacji dla klientów, jak i Twój panel administracyjny są zaprojektowane z myślą o wygodnej obsłudze na smartfonie i komputerze.',
        },
        {
          q: 'Czy tworzysz też indywidualne strony i dedykowane systemy?',
          a: 'Tak — oprócz gotowego systemu AlanSM Booking projektujemy dedykowane strony WWW, prywatne portale klienta oraz integracje CRM. Kliknij „Zapytaj o wycenę”, aby omówić swój projekt.',
        },
      ],
    },
    footer: {
      tagline: 'Niezależne systemy rezerwacji online i nowoczesne oprogramowanie dla firm w Europie i Ameryce Południowej.',
      navTitle: 'Nawigacja',
      productTitle: 'AlanSM Booking',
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
      location: 'Kraków, Polska · São Sebastião, Brazylia',
    },
  },

  br: {
    nav: {
      features: 'Recursos',
      howItWorks: 'Como funciona',
      pricing: 'Preços',
      portfolio: 'Projetos',
      faq: 'FAQ',
      signIn: 'Entrar',
      cta: 'Testar 7 dias grátis',
    },
    hero: {
      proofPillStrong: 'Oferta de lançamento · 10 vagas',
      proofPillText: 'R$ 20/mês via Pix · 0% de comissão',
      eyebrow: 'Sistema de agendamento online para salões, barbearias, clínicas e profissionais',
      titleMain: 'Seu cliente agenda sozinho.',
      titleAccent: 'Você só atende.',
      subtitle:
        'Página própria de agendamento, agenda semanal e painel completo num só lugar. Chega de perder clientes esperando resposta no WhatsApp.',
      ctaPrimary: 'Testar 7 dias grátis',
      ctaSecondary: 'Ver como funciona',
      microcopy: 'Sem cartão de crédito · pronto em 5 minutos · 0% de comissão',
      mockupClientLabel: 'Seu cliente',
      mockupOwnerLabel: 'Seu painel',
      mockupPaymentBadge: '0% comissão · Pix',
      mockupPushTitle: 'Novo agendamento pelo site',
      mockupPushBody: 'Mariana Alves · Corte + escova · Sáb 10:30',
      mockupConfirmBadge: 'Horário confirmado',
      mockupServiceTitle: 'Escolha o serviço',
      mockupServiceRow1: 'Corte + finalização',
      mockupServiceRow2: 'Avaliação personalizada',
      mockupPrice1: 'R$ 80 · 45 min',
      mockupPrice2: 'R$ 120 · 60 min',
    },
    comparison: {
      titlePrefix: '7 em cada 10 clientes desistem',
      titleHighlight: 'enquanto esperam',
      titleSuffix: 'sua resposta no WhatsApp',
      subtitle:
        'Você está atendendo. O cliente cansa de esperar e marca com outro profissional. Com o AlanSM Booking, ele escolhe o horário sozinho na hora — 24h por dia.',
      withoutTitle: 'Sem o AlanSM Booking',
      withoutBadge: '6 mensagens esperando',
      withoutMessages: [
        'Oi, tem horário sábado?',
        'E às 15h consegue encaixar?',
        'Quanto fica o atendimento?',
        'Oi, viu minha mensagem?',
      ],
      withoutFoot: 'Você responde só à noite. Metade já marcou em outro lugar.',
      withTitle: 'Com o AlanSM Booking',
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
      cta: 'Começar teste grátis agora',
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
          desc: 'Teste tudo por 7 dias grátis. Quando quiser continuar, ative com Pix direto pelo painel por apenas R$ 20/mês.',
          bullets: [
            '7 dias grátis com todos os recursos liberados',
            'Condição fundadora (10 primeiras empresas): R$ 20/mês',
            'QR Code Pix na tela — sem cobrança surpresa no cartão',
          ],
          replaces: 'mensalidades caras e taxas abusivas',
        },
      ],
      cta: 'Testar 7 dias grátis',
    },
    pricing: {
      titleMain: 'O plano ideal para o seu negócio —',
      titleAccent: '0% de comissão',
      subtitle: 'Um único cliente que não desiste no WhatsApp já paga o sistema o mês inteiro.',
      recommendedBadge: 'Recomendado · 10 vagas',
      plans: {
        founder: {
          name: 'Plano Fundador (Oferta)',
          tagline: 'AlanSM Booking completo para os 10 primeiros clientes',
          price: 'R$ 20',
          period: '/mês',
          shortPrice: 'R$ 20',
          subNote: 'Após 7 dias grátis · pagamento simples via Pix',
          promoNote: 'Condição exclusiva para os 10 primeiros clientes — sem cartão',
          cta: 'Testar 7 dias grátis',
          microcopy: 'Sem cartão de crédito · pronto em 5 minutos',
          features: [
            'Agendamentos online ilimitados (taxa 0%)',
            'Página pública personalizada com sua logo e cores',
            'Agenda semanal e painel administrativo completo',
            'Gestão de serviços, equipe e horários de atendimento',
            'Bloqueio de férias, folgas e compromissos',
            'Base de clientes própria e histórico de visitas',
            'Ativação rápida via QR Code Pix sem fidelidade',
            'Suporte direto com o criador do sistema',
          ],
          roiNote: 'Sem descontar comissão por atendimento: você fica com 100% do valor de cada cliente.',
          guarantee: '7 dias totalmente grátis — você só paga se o sistema fizer sentido para o seu dia a dia.',
        },
        custom: {
          name: 'Projeto Sob Medida',
          tagline: 'Site exclusivo, portal de clientes, CRM ou automação personalizada',
          price: 'Sob',
          period: 'consulta',
          shortPrice: 'Sob consulta',
          subNote: 'Desenvolvido sob medida pela AlanSM Solutions (Brasil & Europa)',
          promoNote: 'Domínio próprio, integrações sob medida e design exclusivo',
          cta: 'Solicitar orçamento',
          microcopy: 'Conversa inicial gratuita · retorno em até 24h',
          features: [
            'Design exclusivo pensado para posicionar sua marca',
            'Domínio próprio e otimização completa para o Google',
            'Sistemas privados, portais de clientes ou catálogos',
            'Integrações CRM (Salesforce, webhooks, automações)',
            'Fluxos sob medida para economizar horas da equipe',
            'Entrega completa, treinamento e suporte técnico',
          ],
          roiNote: 'Perfeito para clínicas, marcas consolidadas e empresas que precisam de uma solução exclusiva.',
          guarantee: 'Escopo transparente, contato direto com o engenheiro e prazo claro.',
        },
      },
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
        { id: 'web', label: 'Turismo e Portais' },
      ],
      visitLabel: 'Visitar projeto',
      projects: [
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
          a: 'Nenhuma! A taxa é 0%. Você paga apenas o valor fixo mensal do plano (R$ 20/mês na oferta fundadora para os 10 primeiros clientes).',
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
          q: 'Posso cadastrar mais de um profissional na equipe?',
          a: 'Sim! Você pode cadastrar sua equipe, definir horários individuais de trabalho e bloquear férias ou folgas separadamente.',
        },
        {
          q: 'Funciona bem no celular e no computador?',
          a: 'Sim, tanto a página dos seus clientes quanto o seu painel administrativo foram pensados para funcionar perfeitamente em qualquer tela.',
        },
        {
          q: 'Vocês também criam sites exclusivos e sistemas personalizados?',
          a: 'Sim! Além do AlanSM Booking pronto para uso, desenvolvemos sites corporativos, sistemas sob medida e automações CRM. Clique em "Solicitar orçamento" para conversar.',
        },
      ],
    },
    footer: {
      tagline: 'Sistemas próprios de agendamento online e engenharia digital limpa para empresas no Brasil e na Europa.',
      navTitle: 'Navegação',
      productTitle: 'AlanSM Booking',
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
      location: 'São Sebastião, Brasil · Cracóvia, Polônia',
    },
  },

  es: {
    nav: {
      features: 'Funciones',
      howItWorks: 'Cómo funciona',
      pricing: 'Precios',
      portfolio: 'Proyectos',
      faq: 'FAQ',
      signIn: 'Iniciar sesión',
      cta: 'Probar 7 días gratis',
    },
    hero: {
      proofPillStrong: 'Oferta de lanzamiento · 10 plazas',
      proofPillText: '0% de comisión · página propia lista hoy',
      eyebrow: 'Sistema de reservas online para salones, clínicas y profesionales',
      titleMain: 'Tus clientes reservan solos.',
      titleAccent: 'Tú solo atiendes.',
      subtitle:
        'Tu propia página de reservas, agenda semanal y panel de gestión en un solo lugar. Deja de perder clientes esperando respuesta por WhatsApp.',
      ctaPrimary: 'Probar 7 días gratis',
      ctaSecondary: 'Ver cómo funciona',
      microcopy: 'Sin tarjeta de crédito · listo en 5 minutos · 0% comisión',
      mockupClientLabel: 'Tu cliente',
      mockupOwnerLabel: 'Tu panel',
      mockupPaymentBadge: '0% comisión · Online',
      mockupPushTitle: 'Nueva reserva desde tu web',
      mockupPushBody: 'Sofía Ruiz · Corte y estilo · Sáb 10:30',
      mockupConfirmBadge: 'Cita confirmada',
      mockupServiceTitle: 'Elegir servicio',
      mockupServiceRow1: 'Corte y peinado',
      mockupServiceRow2: 'Consulta personalizada',
      mockupPrice1: '35 € · 45 min',
      mockupPrice2: '50 € · 60 min',
    },
    comparison: {
      titlePrefix: '7 de cada 10 clientes se van',
      titleHighlight: 'mientras esperan',
      titleSuffix: 'tu respuesta por WhatsApp',
      subtitle:
        'Estás atendiendo. El cliente se cansa de esperar y reserva en otro sitio. Con AlanSM Booking elige su hora al instante en tu página — 24/7.',
      withoutTitle: 'Sin AlanSM Booking',
      withoutBadge: '6 mensajes esperando',
      withoutMessages: [
        'Hola, ¿tienes hueco el sábado?',
        '¿Y a las 15:00 podría ser?',
        '¿Cuánto cuesta la sesión?',
        '¿Viste mi mensaje?',
      ],
      withoutFoot: 'Respondes por la noche. La mitad ya reservó en otro lugar.',
      withTitle: 'Con AlanSM Booking',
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
      cta: 'Empezar prueba gratuita',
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
          desc: 'Prueba todas las funciones 7 días gratis y continúa solo si te aporta valor real.',
          bullets: [
            '7 días gratis con acceso completo',
            'Tarifa fija plana para fundadores',
            '0% de comisión sobre tus ventas',
          ],
          replaces: 'plataformas con comisiones altas',
        },
      ],
      cta: 'Probar 7 días gratis',
    },
    pricing: {
      titleMain: 'Precios claros y honestos —',
      titleAccent: '0% de comisión',
      subtitle: 'Una sola cita recuperada al mes paga el sistema con creces.',
      recommendedBadge: 'Recomendado · 10 plazas',
      plans: {
        founder: {
          name: 'Plan Fundador',
          tagline: 'AlanSM Booking completo para las primeras 10 empresas',
          price: '5 €',
          period: '/mes',
          shortPrice: '5 €',
          subNote: 'Tras 7 días gratis · sin comisiones ocultas',
          promoNote: 'Tarifa de lanzamiento limitada a los 10 primeros clientes',
          cta: 'Probar 7 días gratis',
          microcopy: 'Sin tarjeta de crédito · listo en 5 minutos',
          features: [
            'Reservas online ilimitadas (0% comisión)',
            'Página pública personalizada con tu marca',
            'Agenda semanal y panel de administración',
            'Gestión de servicios, equipo y horarios',
            'Bloqueo de vacaciones y descansos',
            'Base privada de clientes e historial',
            'Sin permanencia ni cobros sorpresa',
            'Soporte directo con el fundador',
          ],
          roiNote: 'Quédate con el 100% de cada reserva en lugar de pagar porcentajes a intermediarios.',
          guarantee: '7 días completamente gratis — continúa solo si ves resultados reales.',
        },
        custom: {
          name: 'Sistema a Medida',
          tagline: 'Web exclusiva, reservas personalizadas, CRM o automatización',
          price: 'A medida',
          period: 'según proyecto',
          shortPrice: 'A medida',
          subNote: 'Diseñado y desarrollado por AlanSM Solutions (Europa & LATAM)',
          promoNote: 'Dominio propio, integraciones avanzadas y diseño exclusivo',
          cta: 'Solicitar presupuesto',
          microcopy: 'Consulta inicial gratuita · respuesta en 24h',
          features: [
            'Diseño exclusivo alineado con tu marca',
            'Dominio propio y SEO optimizado para Google',
            'Portales de clientes o flujos de reserva a medida',
            'Integraciones CRM (Salesforce, webhooks, email)',
            'Automatización de procesos operativos',
            'Implementación completa y soporte técnico',
          ],
          roiNote: 'Ideal para clínicas, marcas consolidadas y empresas con necesidades específicas.',
          guarantee: 'Alcance claro, trato directo con el ingeniero y cero costes ocultos.',
        },
      },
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
        { id: 'web', label: 'Turismo y Web' },
      ],
      visitLabel: 'Ver proyecto',
      projects: [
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
          a: 'Nunca. La comisión es del 0%. Solo pagas la tarifa fija mensual si decides continuar tras la prueba.',
        },
        {
          q: '¿Mis clientes deben descargar una app para reservar?',
          a: 'No. Abren tu enlace desde el navegador del móvil, eligen servicio, profesional y hora disponible en segundos.',
        },
        {
          q: '¿Puedo añadir varios profesionales con horarios distintos?',
          a: 'Sí, puedes gestionar todo tu equipo, configurar horarios semanales individuales y bloquear vacaciones o descansos.',
        },
        {
          q: '¿También desarrolláis webs y sistemas a medida?',
          a: 'Sí. Además de AlanSM Booking, creamos sitios web a medida, portales de clientes e integraciones CRM.',
        },
      ],
    },
    footer: {
      tagline: 'Sistemas independientes de reservas online e ingeniería digital limpia para negocios en Europa y LATAM.',
      navTitle: 'Navegación',
      productTitle: 'AlanSM Booking',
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
      location: 'Cracovia, Polonia · São Sebastião, Brasil',
    },
  },

  en: {
    nav: {
      features: 'Features',
      howItWorks: 'How it works',
      pricing: 'Pricing',
      portfolio: 'Work',
      faq: 'FAQ',
      signIn: 'Sign in',
      cta: 'Start 7-day free trial',
    },
    hero: {
      proofPillStrong: 'Founder launch · 10 spots',
      proofPillText: '0% commission · your booking page live in 5 min',
      eyebrow: 'Online booking system for salons, clinics, studios & independent professionals',
      titleMain: 'Your clients book online.',
      titleAccent: 'You just show up.',
      subtitle:
        'Your own branded booking page, weekly team calendar, and admin dashboard in one clean place. Stop losing clients waiting for a reply.',
      ctaPrimary: 'Start 7-day free trial',
      ctaSecondary: 'See how it works',
      microcopy: 'No credit card required · live in 5 minutes · 0% booking commission',
      mockupClientLabel: 'Your client',
      mockupOwnerLabel: 'Your dashboard',
      mockupPaymentBadge: '0% commission · Direct',
      mockupPushTitle: 'New online booking',
      mockupPushBody: 'Sarah Miller · Haircut & Style · Sat 10:30',
      mockupConfirmBadge: 'Slot confirmed',
      mockupServiceTitle: 'Select a service',
      mockupServiceRow1: 'Signature Haircut & Style',
      mockupServiceRow2: '1-on-1 Consultation',
      mockupPrice1: '€45 · 45 min',
      mockupPrice2: '€65 · 60 min',
    },
    comparison: {
      titlePrefix: '7 out of 10 clients move on',
      titleHighlight: 'while waiting',
      titleSuffix: 'for a chat reply',
      subtitle:
        'You are busy with a client. They get tired of waiting and book elsewhere. With AlanSM Booking, they pick an open slot on your page instantly — 24/7.',
      withoutTitle: 'Without AlanSM Booking',
      withoutBadge: '6 messages waiting',
      withoutMessages: [
        'Hi, anything free this Saturday?',
        'How about 3:00 PM?',
        'How much is a session?',
        'Hey, did you see my message?',
      ],
      withoutFoot: 'You reply late at night. Half of them already booked somewhere else.',
      withTitle: 'With AlanSM Booking',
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
      cta: 'Start free 7-day trial',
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
          label: 'Simple Flat Plan',
          title: 'Transparent flat pricing with no card trap',
          desc: 'Try everything free for 7 days. Keep using it for a simple flat monthly rate with 0% commission.',
          bullets: [
            'Full access during your 7-day free trial',
            'Founder launch rate for the first 10 businesses',
            'Zero hidden fees or per-booking percentages',
          ],
          replaces: 'expensive SaaS tiers and 15–20% commissions',
        },
      ],
      cta: 'Start 7-day free trial',
    },
    pricing: {
      titleMain: 'Simple, honest pricing —',
      titleAccent: '0% commission',
      subtitle: 'One single booking saved from chat drop-off pays for the entire month.',
      recommendedBadge: 'Recommended · 10 spots',
      plans: {
        founder: {
          name: 'Founder Launch Plan',
          tagline: 'Full AlanSM Booking suite for our first 10 businesses',
          price: '€5',
          period: '/mo',
          shortPrice: '€5',
          subNote: 'After 7-day free trial · flat monthly rate, 0% commission',
          promoNote: 'Limited founder pricing for our first 10 clients — no credit card required',
          cta: 'Start 7-day free trial',
          microcopy: 'No credit card required · ready in 5 minutes',
          features: [
            'Unlimited online bookings (0% commission)',
            'Personalized public booking page with your logo & colors',
            'Weekly schedule and full admin dashboard',
            'Services, team members & working hours management',
            'Vacation, break & time-off blocking',
            'Private client directory and visit history',
            'No lock-in contracts or surprise card charges',
            'Direct support from the founder',
          ],
          roiNote: 'Keep 100% of every appointment instead of handing 15–20% to booking marketplaces.',
          guarantee: '7 days completely free — continue only if it saves you time and brings bookings.',
        },
        custom: {
          name: 'Custom / Bespoke System',
          tagline: 'Tailored booking platform, website, client portal, or CRM automation',
          price: 'Custom',
          period: 'quote',
          shortPrice: 'Custom',
          subNote: 'Engineered to fit your business by AlanSM Solutions (EU & LATAM)',
          promoNote: 'Custom domain, tailored workflows, and dedicated visual design',
          cta: 'Request custom quote',
          microcopy: 'Free discovery chat · reply within 24h',
          features: [
            'Bespoke design crafted around your brand',
            'Custom domain and technical Google SEO setup',
            'Private client portals or custom booking flows',
            'CRM & automation integrations (Salesforce, webhooks, email)',
            'End-to-end engineering, launch & training',
            'Direct communication with your engineer',
          ],
          roiNote: 'Built for clinics, premium studios, and companies that need custom architecture.',
          guarantee: 'Clear scope, transparent timeline, and zero hidden costs.',
        },
      },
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
        { id: 'web', label: 'Tourism & Web' },
      ],
      visitLabel: 'Visit live site',
      projects: [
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
          a: 'Yes — 0% forever. We never take a cut of your appointments or new clients. You only pay the flat monthly plan if you decide to continue.',
        },
        {
          q: 'Do my clients have to download an app or create an account?',
          a: 'No. They tap your link from Instagram, WhatsApp, or Google Maps, pick a service and time slot, and confirm right in their mobile browser.',
        },
        {
          q: 'Can I add multiple team members with different working hours?',
          a: 'Yes. Add your team, configure individual weekly schedules, lunch breaks, and vacation blocks independently.',
        },
        {
          q: 'Does it work smoothly on mobile phones?',
          a: 'Yes — both the public booking page and the owner dashboard are mobile-friendly and fast on any screen.',
        },
        {
          q: 'Do you also build custom websites and tailored systems?',
          a: 'Yes! Alongside AlanSM Booking, AlanSM Solutions builds bespoke websites, client portals, and CRM automations. Click "Request custom quote" to discuss your project.',
        },
      ],
    },
    footer: {
      tagline: 'Independent online booking systems and clean digital engineering for businesses across Europe and Latin America.',
      navTitle: 'Navigation',
      productTitle: 'AlanSM Booking',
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
      location: 'Kraków, Poland · São Sebastião, Brazil',
    },
  },
};
