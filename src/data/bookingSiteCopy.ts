import { Language } from '../types';

export type PortfolioCategory = 'all' | 'beauty' | 'therapy' | 'tourism' | 'saas';

export interface PortfolioProject {
  id: string;
  category: Exclude<PortfolioCategory, 'all'>;
  name: string;
  role: string;
  desc: string;
  url: string;
  image: string;
  imageFit?: 'cover' | 'contain';
}

export interface BookingCopy {
  seoTitle: string;
  seoDesc: string;
  nav: {
    features: string;
    pricing: string;
    custom: string;
    portfolio: string;
    faq: string;
    signin: string;
    cta: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleHighlight: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    signinPrefix: string;
    signinAction: string;
    trust: string[];
    previewTabs: { dashboard: string; schedule: string };
    previewUrl: string;
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { title: string; desc: string }[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    saas: {
      badge: string;
      name: string;
      price: string;
      period: string;
      subnote: string;
      bullets: string[];
      cta: string;
      signin: string;
    };
    custom: {
      badge: string;
      name: string;
      price: string;
      period: string;
      subnote: string;
      bullets: string[];
      cta: string;
      packageName: string;
    };
  };
  segments: {
    eyebrow: string;
    title: string;
    items: { name: string; desc: string }[];
  };
  portfolio: {
    eyebrow: string;
    title: string;
    subtitle: string;
    visitLabel: string;
    categories: { id: PortfolioCategory; label: string }[];
    projects: PortfolioProject[];
  };
  faq: {
    eyebrow: string;
    title: string;
    items: { q: string; a: string }[];
  };
  finalCta: {
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  footer: {
    tagline: string;
    locations: string;
    privacy: string;
    terms: string;
    contact: string;
    polandApp: string;
    brazilApp: string;
  };
}

export const BOOKING_SITE_COPY: Record<Language, BookingCopy> = {
  pl: {
    seoTitle: 'AlanSM Booking | Systemy Rezerwacji Online i Dedykowane Kalendarze Wizyt — 0% Prowizji',
    seoDesc:
      'System rezerwacji online dla barbershopów, salonów, klinik i gabinetów. 7 dni za darmo, potem 20 PLN/mies. przez BLIK (0% prowizji) oraz dedykowane systemy rezerwacji na zamówienie.',
    nav: {
      features: 'Funkcje',
      pricing: 'Cennik',
      custom: 'Systemy dedykowane',
      portfolio: 'Realizacje',
      faq: 'FAQ',
      signin: 'Zaloguj się',
      cta: '7 dni za darmo'
    },
    hero: {
      badge: '0% prowizji · 7 dni za darmo · Oferta startowa 20 PLN/mies. (BLIK)',
      titleLine1: 'System rezerwacji online',
      titleHighlight: 'stworzony dla Twojej firmy.',
      subtitle:
        'Przyjmuj rezerwacje 24/7 bez prowizji portali pośredniczących. Zacznij w 2 minuty w gotowym AlanSM Booking lub zamów w pełni spersonalizowany system rezerwacji pod swoją markę.',
      primaryCta: 'Rozpocznij 7 dni za darmo',
      secondaryCta: 'Zamów system dedykowany',
      signinPrefix: 'Masz już konto?',
      signinAction: 'Zaloguj się do panelu',
      trust: ['0% prowizji od wizyt', 'Bez karty kredytowej', 'Klienci rezerwują bez konta', 'Własny link rezerwacji'],
      previewTabs: { dashboard: 'Panel zarządzania', schedule: 'Grafik tygodniowy' },
      previewUrl: 'alansmsolutions.com/rezerwacje/'
    },
    features: {
      eyebrow: 'WSZYSTKO DO ZARZĄDZANIA WIZYTAMI',
      title: 'Prosty kalendarz dla Ciebie. Wygodna rezerwacja dla klientów.',
      subtitle: 'Zero zbędnych funkcji — tylko narzędzia, które realnie wypełniają grafik i oszczędzają Twój czas.',
      items: [
        {
          title: 'Rezerwacje online 24/7 bez logowania',
          desc: 'Udostępniasz link na Instagramie, w Google Maps lub SMS — klient wybiera usługę, specjalistę i godzinę w 30 sekund.'
        },
        {
          title: 'Usługi, ceny i automatyczny czas wizyt',
          desc: 'System sam wylicza dostępne terminy na podstawie długości zabiegu i eliminuje nakładanie się wizyt.'
        },
        {
          title: 'Zespół i indywidualne grafiki',
          desc: 'Każdy specjalista ma własne godziny pracy, przypisane wizyty oraz oddzielny dostęp z wybraną rolą.'
        },
        {
          title: 'Przerwy, urlopy i blokady terminów',
          desc: 'Dodawaj przerwy obiadowe, święta, urlopy oraz jednorazowe blokady jednym kliknięciem.'
        },
        {
          title: 'Własna strona rezerwacji z Twoim logo',
          desc: 'Dostosuj kolory, układ, opis, lokalizację i krótki adres firmy — Twoja marka zawsze na pierwszym planie.'
        },
        {
          title: 'Prywatna baza klientów',
          desc: 'Pełna historia wizyt i dane kontaktowe należą wyłącznie do Ciebie, nie do portalu pośredniczącego.'
        }
      ]
    },
    pricing: {
      eyebrow: 'DWA PROSTE MODELE',
      title: 'Wybierz gotowy system lub rozwiązanie szyte na miarę',
      subtitle: 'Bez ukrytych opłat i bez oddawania 20% prowizji od nowych klientów.',
      saas: {
        badge: 'OFERTA STARTOWA · 10 PIERWSZYCH FIRM',
        name: 'AlanSM Booking',
        price: '20 zł',
        period: '/ miesiąc',
        subnote: '7 dni za darmo na start · Potem wygodny przelew BLIK na telefon (786 847 620)',
        bullets: [
          '7-dniowy darmowy okres próbny bez karty',
          'Nielimitowane rezerwacje — 0% prowizji',
          'Publiczna strona rezerwacji z Twoim logo i kolorami',
          'Grafik tygodniowy, przerwy, urlopy i blokady',
          'Zarządzanie zespołem, usługami i bazą klientów',
          'Brak automatycznego obciążania karty'
        ],
        cta: 'Uruchom 7 dni za darmo',
        signin: 'Masz konto? Zaloguj się →'
      },
      custom: {
        badge: 'DLA SIECI, KLINIK I MAREK PREMIUM',
        name: 'Spersonalizowany System Rezerwacji',
        price: 'Wycena indywidualna',
        period: '',
        subnote: 'Projektujemy i wdrażamy dedykowany system dokładnie pod proces Twojej firmy',
        bullets: [
          'Własna domena (np. rezerwacje.twojafirma.pl) i unikalny design',
          'Obsługa wielu lokalizacji, gabinetów lub zasobów',
          'Zaawansowane reguły rezerwacji, zadatki i płatności online',
          'Integracje z WhatsApp, SMS, CRM i kalendarzami',
          'Pełne wdrożenie, migracja danych i wsparcie techniczne'
        ],
        cta: 'Poproś o wycenę indywidualną',
        packageName: 'Spersonalizowany System Rezerwacji (PL)'
      }
    },
    segments: {
      eyebrow: 'DLA KOGO',
      title: 'Stworzony dla biznesów opartych na wizytach',
      items: [
        { name: 'Barbershopy', desc: 'Szybkie umawianie strzyżenia i brody bez odbierania telefonu w trakcie pracy.' },
        { name: 'Salony fryzjerskie i beauty', desc: 'Zarządzanie czasem długich zabiegów, koloryzacjami i grafikiem wielu stylistów.' },
        { name: 'Kliniki i gabinety', desc: 'Przejrzysty kalendarz wizyt dla gabinetów estetycznych, stomatologicznych i fizjoterapii.' },
        { name: 'Studia tatuażu i piercingu', desc: 'Kontrola sesji, blokady dni i własna wizytówka rezerwacyjna w bio na Instagramie.' },
        { name: 'Trenerzy i studia fitness', desc: 'Rezerwacje treningów personalnych i konsultacji bez chaosu na Messengerze.' },
        { name: 'Konsultanci i specjaliści', desc: 'Proste umawianie spotkań 1:1 i pełna kontrola nad wolnymi oknami w tygodniu.' }
      ]
    },
    portfolio: {
      eyebrow: 'ZREALIZOWANE PROJEKTY',
      title: 'Prace i wdrożenia pogrupowane według kategorii',
      subtitle: 'Prawdziwe strony, systemy rezerwacji i platformy zbudowane dla klientów w Polsce i Brazylii.',
      visitLabel: 'Otwórz projekt na żywo',
      categories: [
        { id: 'all', label: 'Wszystkie' },
        { id: 'beauty', label: 'Beauty & Salony' },
        { id: 'therapy', label: 'Terapia & Coaching' },
        { id: 'tourism', label: 'Turystyka' },
        { id: 'saas', label: 'Systemy SaaS' }
      ],
      projects: [
        {
          id: 'alansm-booking-pl',
          category: 'saas',
          name: 'AlanSM Booking (PL & BR)',
          role: 'Platforma rezerwacji online SaaS',
          desc: 'Wielofirmowy system rezerwacji z grafikiem tygodniowym, publiczną stroną firmy oraz płatnościami BLIK i Pix.',
          url: 'https://alansmsolutions.com/rezerwacje/',
          image: '/images/alansm-booking-weekly-schedule.png',
          imageFit: 'cover'
        },
        {
          id: 'joanna-filek',
          category: 'therapy',
          name: 'Joanna Filek',
          role: 'Psychoterapia · Kraków',
          desc: 'Strona gabinetu psychoterapii wraz z przejrzystą ścieżką umawiania wizyt i kontaktem dla pacjentów.',
          url: 'https://joannafilek.com/',
          image: 'https://joannafilek.com/images/joanna.png',
          imageFit: 'cover'
        },
        {
          id: 'daniela-torp',
          category: 'therapy',
          name: 'Daniela Torp',
          role: 'Intimacy Coach · Prywatny kalendarz',
          desc: 'Dedykowana strona ekspercka i prywatny system rezerwacji sesji indywidualnych online.',
          url: 'https://she.alansmsolutions.com/',
          image: 'https://she.alansmsolutions.com/images/daniela.jpg',
          imageFit: 'cover'
        },
        {
          id: 'salao-michelly',
          category: 'beauty',
          name: 'Salão da Michelly',
          role: 'Salon urody i rezerwacje',
          desc: 'Spersonalizowana witryna salonu z prezentacją usług i wygodnym umawianiem wizyt.',
          url: 'https://www.salaodamichelly.alansmsolutions.com/',
          image: 'https://raw.githubusercontent.com/alansmorais/salaomichelly/refs/heads/main/Michelly%20Salon/images/Michelly_Rose-Gold_Salon_Logo.png',
          imageFit: 'contain'
        },
        {
          id: 'jessica-franco',
          category: 'beauty',
          name: 'Jessica Franco',
          role: 'Nail Designer & Salon',
          desc: 'Nowoczesna wizytówka stylistki paznokci z portfolio i szybką rezerwacją terminów.',
          url: 'https://jessicafranco.alansmsolutions.com/',
          image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&auto=format&fit=crop',
          imageFit: 'cover'
        },
        {
          id: 'litoral-em-movimento',
          category: 'tourism',
          name: 'Litoral em Movimento',
          role: 'Turystyka i wycieczki',
          desc: 'Platforma lokalnych atrakcji i rezerwacji doświadczeń turystycznych na wybrzeżu São Paulo.',
          url: 'https://www.litoralemmovimento.alansmsolutions.com/',
          image: 'https://www.litoralemmovimento.alansmsolutions.com/images/logo.jpg',
          imageFit: 'contain'
        }
      ]
    },
    faq: {
      eyebrow: 'NAJCZĘSTSZE PYTANIA',
      title: 'Wszystko, co warto wiedzieć przed startem',
      items: [
        {
          q: 'Jak działa 7-dniowy darmowy okres próbny?',
          a: 'Zakładasz konto w 2 minuty bez podawania karty. Przez pełne 7 dni testujesz panel, usługi, grafiki oraz własną stronę rezerwacji dla klientów.'
        },
        {
          q: 'Co się dzieje po 7 dniach i jak zapłacić BLIK-iem?',
          a: 'Jeśli chcesz kontynuować, w panelu (zakładka Plan i BLIK) widzisz numer do przelewu BLIK na telefon (786 847 620) oraz kwotę 20,00 zł za 30 dni. Twoje dane nigdy nie są usuwane.'
        },
        {
          q: 'Czy moi klienci muszą zakładać konto lub pobierać aplikację?',
          a: 'Nie. Otwierają Twój link w przeglądarce na telefonie, wybierają usługę, specjalistę oraz godzinę i potwierdzają wizytę w kilka sekund.'
        },
        {
          q: 'Czym AlanSM Booking różni się od portali z prowizją?',
          a: 'Nie pobieramy żadnych prowizji od rezerwacji i nie pokazujemy obok Ciebie Twojej konkurencji. Klient trafia wyłącznie na Twoją stronę i zostaje w Twojej bazie.'
        },
        {
          q: 'Kiedy warto wybrać spersonalizowany system rezerwacji?',
          a: 'Gdy potrzebujesz własnej domeny, nietypowych reguł rezerwacji (np. kilka gabinetów, pakiety, zadatki online) lub integracji z zewnętrznym CRM i automatyzacjami.'
        }
      ]
    },
    finalCta: {
      title: 'Przejmij pełną kontrolę nad swoim kalendarzem',
      subtitle: 'Wypróbuj AlanSM Booking przez 7 dni za darmo lub napisz do nas, jeśli potrzebujesz systemu szytego na miarę.',
      primaryCta: 'Rozpocznij 7 dni za darmo',
      secondaryCta: 'Porozmawiaj o systemie dedykowanym'
    },
    footer: {
      tagline: 'Niezależne systemy rezerwacji online i dedykowane kalendarze wizyt bez prowizji.',
      locations: 'Kraków, Polska · São Sebastião, Brazylia',
      privacy: 'Polityka prywatności',
      terms: 'Regulamin',
      contact: 'Kontakt',
      polandApp: '🇵🇱 Wersja PL (/rezerwacje/)',
      brazilApp: '🇧🇷 Wersja BR (/bookei/)'
    }
  },
  br: {
    seoTitle: 'AlanSM Booking | Sistemas de Agendamento Online e Sob Medida — 0% Comissão',
    seoDesc:
      'Sistema de agendamento online para barbearias, salões, clínicas e estúdios. 7 dias grátis, depois R$ 20/mês via Pix (0% de comissão) e sistemas personalizados sob medida.',
    nav: {
      features: 'Recursos',
      pricing: 'Planos',
      custom: 'Sob medida',
      portfolio: 'Portfólio',
      faq: 'Dúvidas',
      signin: 'Entrar',
      cta: '7 dias grátis'
    },
    hero: {
      badge: '0% de comissão · 7 dias grátis · Oferta de lançamento R$ 20/mês (Pix)',
      titleLine1: 'Sistema de agendamento online',
      titleHighlight: 'feito para o seu negócio.',
      subtitle:
        'Receba agendamentos 24h por dia sem pagar comissão por cliente. Comece em 2 minutos no AlanSM Booking ou encomende um sistema de reservas 100% personalizado para a sua marca.',
      primaryCta: 'Começar 7 dias grátis',
      secondaryCta: 'Quero um sistema personalizado',
      signinPrefix: 'Já tem uma conta?',
      signinAction: 'Entrar no painel',
      trust: ['0% de comissão', 'Sem cartão de crédito', 'Cliente agenda sem login', 'Link próprio para WhatsApp e Instagram'],
      previewTabs: { dashboard: 'Painel administrativo', schedule: 'Agenda semanal' },
      previewUrl: 'alansmsolutions.com/bookei/'
    },
    features: {
      eyebrow: 'TUDO PARA ORGANIZAR SUA AGENDA',
      title: 'Painel simples para você. Agendamento rápido para o cliente.',
      subtitle: 'Sem telas confusas — apenas o que realmente lota sua agenda e economiza seu tempo no WhatsApp.',
      items: [
        {
          title: 'Agendamento online 24h sem senha',
          desc: 'Compartilhe seu link no Instagram, WhatsApp ou Google — o cliente escolhe serviço, profissional e horário em segundos.'
        },
        {
          title: 'Serviços, preços e duração automática',
          desc: 'O sistema calcula automaticamente os horários livres conforme o tempo de cada serviço e evita conflitos.'
        },
        {
          title: 'Equipe e agendas individuais',
          desc: 'Cada profissional tem seus horários próprios, atendimentos separados e acesso controlado por permissão.'
        },
        {
          title: 'Intervalos, feriados e bloqueios',
          desc: 'Configure pausa de almoço, férias, feriados e bloqueios pontuais em poucos cliques.'
        },
        {
          title: 'Página pública com a sua identidade',
          desc: 'Personalize logotipo, cores, apresentação, localização e endereço próprio — sua marca em destaque.'
        },
        {
          title: 'Base privada de clientes',
          desc: 'Os dados e o histórico dos seus clientes ficam sob o seu controle, sem depender de marketplaces.'
        }
      ]
    },
    pricing: {
      eyebrow: 'DUAS OPÇÕES DIRETAS',
      title: 'Comece hoje no sistema pronto ou peça sob medida',
      subtitle: 'Sem taxas escondidas e sem perder comissão a cada agendamento.',
      saas: {
        badge: 'OFERTA DE LANÇAMENTO · 10 PRIMEIROS CLIENTES',
        name: 'AlanSM Booking',
        price: 'R$ 20',
        period: '/ mês',
        subnote: '7 dias grátis para testar · Depois renovação simples via Pix (chave CPF 34776327880)',
        bullets: [
          '7 dias de teste gratuito sem cartão de crédito',
          'Agendamentos ilimitados — 0% de comissão',
          'Página pública personalizada com logo e cores',
          'Agenda semanal, pausas, feriados e bloqueios',
          'Gestão de serviços, profissionais, equipe e clientes',
          'Sem cobrança automática surpresa'
        ],
        cta: 'Ativar 7 dias grátis agora',
        signin: 'Já tem conta? Entrar no painel →'
      },
      custom: {
        badge: 'PARA CLÍNICAS, REDES E OPERAÇÕES EXIGENTES',
        name: 'Sistema de Agendamento Personalizado',
        price: 'Sob orçamento',
        period: '',
        subnote: 'Projetamos e desenvolvemos um sistema exclusivo adaptado exatamente ao fluxo da sua empresa',
        bullets: [
          'Domínio próprio (ex.: agenda.suaempresa.com.br) e design exclusivo',
          'Múltiplas unidades, salas ou regras especiais de agenda',
          'Sinal/pagamento online e lembretes automatizados no WhatsApp',
          'Integrações com CRM, planilhas e sistemas internos',
          'Implantação completa, migração e suporte dedicado'
        ],
        cta: 'Solicitar orçamento personalizado',
        packageName: 'Sistema de Agendamento Personalizado (BR)'
      }
    },
    segments: {
      eyebrow: 'IDEAL PARA',
      title: 'Feito para negócios que trabalham com hora marcada',
      items: [
        { name: 'Barbearias', desc: 'Chega de parar o corte para responder WhatsApp. O cliente agenda direto pelo link.' },
        { name: 'Salões de beleza e estética', desc: 'Controle perfeito de procedimentos longos, vários profissionais e encaixes.' },
        { name: 'Clínicas e consultórios', desc: 'Agenda clara para odontologia, estética avançada, psicologia e fisioterapia.' },
        { name: 'Estúdios de tatuagem', desc: 'Organize sessões, bloqueios de agenda e link elegante na bio do Instagram.' },
        { name: 'Personal trainers e estúdios', desc: 'Horários de aulas e avaliações sem confusão de mensagens.' },
        { name: 'Consultores e autônomos', desc: 'Agendamento direto 1:1 com controle total da sua disponibilidade semanal.' }
      ]
    },
    portfolio: {
      eyebrow: 'PROJETOS REALIZADOS',
      title: 'Trabalhos entregues organizados por categoria',
      subtitle: 'Sites reais, sistemas de agendamento e plataformas publicadas para clientes no Brasil e na Polônia.',
      visitLabel: 'Visitar projeto ao vivo',
      categories: [
        { id: 'all', label: 'Todos' },
        { id: 'beauty', label: 'Beleza & Salões' },
        { id: 'therapy', label: 'Terapia & Coaching' },
        { id: 'tourism', label: 'Turismo' },
        { id: 'saas', label: 'Plataformas SaaS' }
      ],
      projects: [
        {
          id: 'alansm-booking-br',
          category: 'saas',
          name: 'AlanSM Booking (BR & PL)',
          role: 'Sistema SaaS de Agendamento Online',
          desc: 'Plataforma multiempresa com agenda semanal, página pública personalizada e liberação via Pix e BLIK.',
          url: 'https://alansmsolutions.com/bookei/',
          image: '/images/alansm-booking-weekly-schedule.png',
          imageFit: 'cover'
        },
        {
          id: 'salao-michelly',
          category: 'beauty',
          name: 'Salão da Michelly',
          role: 'Salão de Beleza & Reservas',
          desc: 'Site personalizado de salão com vitrine de serviços e experiência direta de agendamento.',
          url: 'https://www.salaodamichelly.alansmsolutions.com/',
          image: 'https://raw.githubusercontent.com/alansmorais/salaomichelly/refs/heads/main/Michelly%20Salon/images/Michelly_Rose-Gold_Salon_Logo.png',
          imageFit: 'contain'
        },
        {
          id: 'jessica-franco',
          category: 'beauty',
          name: 'Jessica Franco',
          role: 'Nail Designer & Estúdio',
          desc: 'Portal elegante para nail designer com portfólio de trabalhos e reserva rápida de horários.',
          url: 'https://jessicafranco.alansmsolutions.com/',
          image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&auto=format&fit=crop',
          imageFit: 'cover'
        },
        {
          id: 'joanna-filek',
          category: 'therapy',
          name: 'Joanna Filek',
          role: 'Psicoterapia · Cracóvia',
          desc: 'Plataforma profissional de psicoterapia com informações claras e agendamento de consultas.',
          url: 'https://joannafilek.com/',
          image: 'https://joannafilek.com/images/joanna.png',
          imageFit: 'cover'
        },
        {
          id: 'daniela-torp',
          category: 'therapy',
          name: 'Daniela Torp',
          role: 'Intimacy Coach · Agenda Privada',
          desc: 'Site autoral com calendário privado de sessões individuais e atendimento internacional.',
          url: 'https://she.alansmsolutions.com/',
          image: 'https://she.alansmsolutions.com/images/daniela.jpg',
          imageFit: 'cover'
        },
        {
          id: 'litoral-em-movimento',
          category: 'tourism',
          name: 'Litoral em Movimento',
          role: 'Turismo & Experiências',
          desc: 'Portal de passeios e experiências turísticas no Litoral Norte de São Paulo.',
          url: 'https://www.litoralemmovimento.alansmsolutions.com/',
          image: 'https://www.litoralemmovimento.alansmsolutions.com/images/logo.jpg',
          imageFit: 'contain'
        }
      ]
    },
    faq: {
      eyebrow: 'PERGUNTAS FREQUENTES',
      title: 'Tire suas dúvidas antes de começar',
      items: [
        {
          q: 'Como funciona o teste grátis de 7 dias?',
          a: 'Você cria sua conta em 2 minutos sem cartão de crédito e usa todos os recursos — painel, serviços, profissionais e página pública — gratuitamente por 7 dias.'
        },
        {
          q: 'Como faço para continuar após os 7 dias?',
          a: 'Dentro do painel (menu Plano e Pix) há o QR Code e a chave Pix CPF 34776327880 no valor promocional de R$ 20,00 por 30 dias. Seus dados nunca são apagados.'
        },
        {
          q: 'Meus clientes precisam criar conta ou baixar aplicativo?',
          a: 'Não! Eles abrem seu link direto no navegador do celular, escolhem o serviço e o horário e confirmam na hora.'
        },
        {
          q: 'Vocês cobram comissão por agendamento?',
          a: 'Nunca. 0% de comissão sobre seus atendimentos, e seus clientes não veem concorrentes na sua página.'
        },
        {
          q: 'Quando vale a pena pedir um sistema personalizado?',
          a: 'Quando sua empresa precisa de domínio próprio, regras exclusivas (múltiplas unidades/salas, pagamento antecipado) ou integrações sob medida.'
        }
      ]
    },
    finalCta: {
      title: 'Assuma o controle da sua agenda hoje mesmo',
      subtitle: 'Teste o AlanSM Booking grátis por 7 dias ou fale conosco para criar um sistema de agendamentos sob medida.',
      primaryCta: 'Começar 7 dias grátis',
      secondaryCta: 'Falar sobre sistema personalizado'
    },
    footer: {
      tagline: 'Sistemas próprios de agendamento online e plataformas de reservas sob medida sem comissão.',
      locations: 'São Sebastião, Brasil · Cracóvia, Polônia',
      privacy: 'Política de privacidade',
      terms: 'Termos de uso',
      contact: 'Contato',
      polandApp: '🇵🇱 Versão Polônia (/rezerwacje/)',
      brazilApp: '🇧🇷 Versão Brasil (/bookei/)'
    }
  },
  en: {
    seoTitle: 'AlanSM Booking | Online Appointment & Personalized Booking Systems — 0% Commission',
    seoDesc:
      'Independent online booking system for barbershops, salons, clinics, and studios. Start with a 7-day free trial (0% commission) or commission a custom booking platform.',
    nav: {
      features: 'Features',
      pricing: 'Pricing',
      custom: 'Custom Systems',
      portfolio: 'Portfolio',
      faq: 'FAQ',
      signin: 'Sign in',
      cta: '7-day free trial'
    },
    hero: {
      badge: '0% commission · 7 days free · Launch offer: 20 PLN / R$ 20 per month',
      titleLine1: 'Online appointment &',
      titleHighlight: 'personalized booking systems.',
      subtitle:
        'Accept client bookings 24/7 with zero marketplace commissions. Launch in 2 minutes with AlanSM Booking or commission a bespoke booking platform tailored to your business.',
      primaryCta: 'Start 7-day free trial',
      secondaryCta: 'Request custom booking system',
      signinPrefix: 'Already have an account?',
      signinAction: 'Sign in to dashboard',
      trust: ['0% booking commission', 'No credit card required', 'No client login needed', 'Branded public booking link'],
      previewTabs: { dashboard: 'Admin dashboard', schedule: 'Weekly schedule' },
      previewUrl: 'alansmsolutions.com/rezerwacje/'
    },
    features: {
      eyebrow: 'BUILT FOR APPOINTMENT BUSINESSES',
      title: 'Clean scheduling for your team. Effortless booking for clients.',
      subtitle: 'No bloated menus — just the exact tools that fill your calendar and save hours every week.',
      items: [
        {
          title: '24/7 self-service booking',
          desc: 'Share one link on Instagram, WhatsApp, or Google Maps so clients pick a service, specialist, and slot in seconds.'
        },
        {
          title: 'Services, pricing & duration logic',
          desc: 'Availability is computed automatically from service durations — preventing double bookings.'
        },
        {
          title: 'Team & individual schedules',
          desc: 'Manage each specialist’s working hours, bookings, and role-based permissions in one dashboard.'
        },
        {
          title: 'Breaks, holidays & time blocks',
          desc: 'Set lunch breaks, public holidays, vacations, and one-off schedule blocks effortlessly.'
        },
        {
          title: 'Branded public booking page',
          desc: 'Customize your logo, colors, bio, location, and public URL so your brand always comes first.'
        },
        {
          title: 'Private client database',
          desc: 'You own 100% of your client relationships and appointment history — no marketplace lock-in.'
        }
      ]
    },
    pricing: {
      eyebrow: 'TWO CLEAR OPTIONS',
      title: 'Start instantly or build a custom booking system',
      subtitle: 'Transparent pricing with zero commissions on your revenue.',
      saas: {
        badge: 'LAUNCH OFFER · FIRST 10 CLIENTS PER MARKET',
        name: 'AlanSM Booking',
        price: '20 PLN / R$ 20',
        period: '/ month',
        subnote: '7-day free trial · Simple monthly renewal via BLIK (Poland) or Pix (Brazil)',
        bullets: [
          '7-day free trial with no credit card required',
          'Unlimited appointments — 0% commission',
          'Branded public booking page with custom slug',
          'Weekly calendar, breaks, holidays & blocks',
          'Team roles, services catalog & client records',
          'No surprise automatic card charges'
        ],
        cta: 'Start 7-day free trial',
        signin: 'Already registered? Sign in →'
      },
      custom: {
        badge: 'FOR CLINICS, MULTI-BRANCH & PREMIUM BRANDS',
        name: 'Personalized Booking System',
        price: 'Custom Quote',
        period: '',
        subnote: 'We design and engineer a tailored booking platform around your exact workflow',
        bullets: [
          'Custom domain & bespoke brand interface',
          'Multi-location, rooms, or complex availability rules',
          'Deposits, online payments & WhatsApp/SMS reminders',
          'CRM, analytics & custom API integrations',
          'Hands-on onboarding, migration & support'
        ],
        cta: 'Request a custom quote',
        packageName: 'Personalized Booking System (EN)'
      }
    },
    segments: {
      eyebrow: 'WHO IT IS FOR',
      title: 'Designed for service businesses that run on appointments',
      items: [
        { name: 'Barbershops', desc: 'Stop interrupting haircuts to answer messages — clients book straight from your link.' },
        { name: 'Hair & Beauty Salons', desc: 'Handle multi-step treatments, durations, and multiple stylists cleanly.' },
        { name: 'Clinics & Practices', desc: 'Reliable scheduling for aesthetics, dental, physio, and wellness clinics.' },
        { name: 'Tattoo & Piercing Studios', desc: 'Manage sessions, blocked days, and a sleek booking link in your bio.' },
        { name: 'Trainers & Fitness Studios', desc: 'Book 1-on-1 sessions and assessments without DM chaos.' },
        { name: 'Consultants & Specialists', desc: 'Simple direct appointment booking with full control over weekly hours.' }
      ]
    },
    portfolio: {
      eyebrow: 'SELECTED WORK',
      title: 'Projects built — organized by category',
      subtitle: 'Real live websites, custom booking portals, and SaaS platforms shipped for clients in Poland & Brazil.',
      visitLabel: 'Visit live project',
      categories: [
        { id: 'all', label: 'All' },
        { id: 'beauty', label: 'Beauty & Salons' },
        { id: 'therapy', label: 'Therapy & Coaching' },
        { id: 'tourism', label: 'Tourism' },
        { id: 'saas', label: 'SaaS Platforms' }
      ],
      projects: [
        {
          id: 'alansm-booking-en',
          category: 'saas',
          name: 'AlanSM Booking (PL & BR)',
          role: 'Multi-tenant Online Booking SaaS',
          desc: 'Full appointment SaaS with weekly schedule, branded public booking pages, and BLIK / Pix billing.',
          url: 'https://alansmsolutions.com/rezerwacje/',
          image: '/images/alansm-booking-weekly-schedule.png',
          imageFit: 'cover'
        },
        {
          id: 'joanna-filek',
          category: 'therapy',
          name: 'Joanna Filek',
          role: 'Psychotherapy · Kraków',
          desc: 'Clinical practice website with clear appointment booking flow for therapy clients.',
          url: 'https://joannafilek.com/',
          image: 'https://joannafilek.com/images/joanna.png',
          imageFit: 'cover'
        },
        {
          id: 'daniela-torp',
          category: 'therapy',
          name: 'Daniela Torp',
          role: 'Intimacy Coach · Private Calendar',
          desc: 'Bespoke coaching brand portal with private 1-on-1 session scheduling.',
          url: 'https://she.alansmsolutions.com/',
          image: 'https://she.alansmsolutions.com/images/daniela.jpg',
          imageFit: 'cover'
        },
        {
          id: 'salao-michelly',
          category: 'beauty',
          name: 'Salão da Michelly',
          role: 'Beauty Salon & Booking',
          desc: 'Custom salon web presence with service showcase and direct client booking.',
          url: 'https://www.salaodamichelly.alansmsolutions.com/',
          image: 'https://raw.githubusercontent.com/alansmorais/salaomichelly/refs/heads/main/Michelly%20Salon/images/Michelly_Rose-Gold_Salon_Logo.png',
          imageFit: 'contain'
        },
        {
          id: 'jessica-franco',
          category: 'beauty',
          name: 'Jessica Franco',
          role: 'Nail Designer & Studio',
          desc: 'Modern nail studio showcase and direct booking portal built for mobile visitors.',
          url: 'https://jessicafranco.alansmsolutions.com/',
          image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&auto=format&fit=crop',
          imageFit: 'cover'
        },
        {
          id: 'litoral-em-movimento',
          category: 'tourism',
          name: 'Litoral em Movimento',
          role: 'Tourism & Experiences',
          desc: 'Regional tourism & local activity portal on the northern coast of São Paulo.',
          url: 'https://www.litoralemmovimento.alansmsolutions.com/',
          image: 'https://www.litoralemmovimento.alansmsolutions.com/images/logo.jpg',
          imageFit: 'contain'
        }
      ]
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Quick answers before you start',
      items: [
        {
          q: 'How does the 7-day free trial work?',
          a: 'Create your workspace in 2 minutes without a credit card. Test the full dashboard, schedules, and public booking page for 7 days.'
        },
        {
          q: 'How do I renew after the 7 days?',
          a: 'Renew for 30 days directly inside your dashboard via BLIK (20 PLN in Poland) or Pix (R$ 20 in Brazil). Your data is never deleted.'
        },
        {
          q: 'Do my clients need an account to book?',
          a: 'No. They open your booking link in any mobile browser and confirm an appointment in seconds.'
        },
        {
          q: 'Do you take any commission per booking?',
          a: 'Never. 0% commission, and we never show competitors on your booking page.'
        },
        {
          q: 'When should I choose a personalized booking system?',
          a: 'When you need a custom domain, multi-branch/room logic, prepayment flows, or custom CRM and WhatsApp integrations.'
        }
      ]
    },
    finalCta: {
      title: 'Take full ownership of your booking calendar',
      subtitle: 'Try AlanSM Booking free for 7 days or talk to us about a personalized booking system.',
      primaryCta: 'Start 7-day free trial',
      secondaryCta: 'Discuss a custom system'
    },
    footer: {
      tagline: 'Independent online appointment platforms and personalized booking systems with 0% commission.',
      locations: 'Kraków, Poland · São Sebastião, Brazil',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      contact: 'Contact',
      polandApp: '🇵🇱 Poland App (/rezerwacje/)',
      brazilApp: '🇧🇷 Brazil App (/bookei/)'
    }
  },
  es: {
    seoTitle: 'AlanSM Booking | Sistemas de Reservas Online y Agendas a Medida — 0% Comisión',
    seoDesc:
      'Sistema de reservas online para barberías, salones, clínicas y estudios. Prueba gratis de 7 días sin comisiones y sistemas de citas personalizados a medida.',
    nav: {
      features: 'Funciones',
      pricing: 'Precios',
      custom: 'A medida',
      portfolio: 'Proyectos',
      faq: 'Preguntas',
      signin: 'Iniciar sesión',
      cta: '7 días gratis'
    },
    hero: {
      badge: '0% comisión · 7 días gratis · Oferta de lanzamiento 20 PLN / R$ 20 al mes',
      titleLine1: 'Sistemas de citas online',
      titleHighlight: 'y reservas a medida.',
      subtitle:
        'Recibe reservas 24/7 sin pagar comisiones por cliente. Empieza en 2 minutos con AlanSM Booking o solicita un sistema de reservas personalizado para tu marca.',
      primaryCta: 'Empezar 7 días gratis',
      secondaryCta: 'Solicitar sistema a medida',
      signinPrefix: '¿Ya tienes cuenta?',
      signinAction: 'Entrar al panel',
      trust: ['0% de comisión', 'Sin tarjeta de crédito', 'Reserva sin crear cuenta', 'Enlace propio para tus clientes'],
      previewTabs: { dashboard: 'Panel de control', schedule: 'Agenda semanal' },
      previewUrl: 'alansmsolutions.com/bookei/'
    },
    features: {
      eyebrow: 'ENFOCADO EN CITAS Y RESERVAS',
      title: 'Agenda clara para tu equipo. Reserva fácil para tus clientes.',
      subtitle: 'Solo las herramientas esenciales para llenar tu calendario y ahorrar horas cada semana.',
      items: [
        {
          title: 'Reservas online 24/7 sin registro',
          desc: 'Comparte tu enlace en Instagram o WhatsApp y deja que el cliente elija servicio, profesional y hora al instante.'
        },
        {
          title: 'Servicios, precios y duración automática',
          desc: 'La disponibilidad se calcula automáticamente según cada servicio, evitando solapamientos.'
        },
        {
          title: 'Equipo y horarios individuales',
          desc: 'Cada profesional tiene su horario propio y acceso controlado por roles.'
        },
        {
          title: 'Pausas, festivos y bloqueos',
          desc: 'Configura descansos, vacaciones, días cerrados y bloqueos puntuales en segundos.'
        },
        {
          title: 'Página pública con tu marca',
          desc: 'Personaliza logo, colores, descripción y enlace propio sin mostrar a tu competencia.'
        },
        {
          title: 'Base de clientes privada',
          desc: 'Tus clientes y su historial son 100% tuyos, sin intermediarios.'
        }
      ]
    },
    pricing: {
      eyebrow: 'DOS OPCIONES CLARAS',
      title: 'Empieza hoy o encarga un sistema personalizado',
      subtitle: 'Precios transparentes y 0% de comisión sobre tus reservas.',
      saas: {
        badge: 'OFERTA DE LANZAMIENTO · 10 PRIMEROS CLIENTES',
        name: 'AlanSM Booking',
        price: '20 PLN / R$ 20',
        period: '/ mes',
        subnote: '7 días gratis · Renovación sencilla vía BLIK (Polonia) o Pix (Brasil)',
        bullets: [
          '7 días de prueba gratis sin tarjeta',
          'Reservas ilimitadas — 0% de comisión',
          'Página pública personalizada con tu logo',
          'Agenda semanal, pausas, festivos y bloqueos',
          'Gestión de equipo, servicios y clientes',
          'Sin cargos automáticos sorpresa'
        ],
        cta: 'Activar 7 días gratis',
        signin: '¿Ya tienes cuenta? Iniciar sesión →'
      },
      custom: {
        badge: 'PARA CLÍNICAS Y MARCAS EXIGENTES',
        name: 'Sistema de Reservas Personalizado',
        price: 'Presupuesto a medida',
        period: '',
        subnote: 'Diseñamos y desarrollamos un sistema adaptado exactamente al flujo de tu empresa',
        bullets: [
          'Dominio propio y diseño exclusivo',
          'Múltiples sucursales, salas o reglas avanzadas',
          'Pagos anticipados y recordatorios por WhatsApp',
          'Integraciones con CRM y sistemas internos',
          'Implementación completa y soporte dedicado'
        ],
        cta: 'Solicitar presupuesto',
        packageName: 'Sistema de Reservas Personalizado (ES)'
      }
    },
    segments: {
      eyebrow: 'PARA QUIÉN ES',
      title: 'Ideal para negocios que trabajan con cita previa',
      items: [
        { name: 'Barberías', desc: 'Deja de pausar cortes para contestar mensajes; tus clientes reservan solos.' },
        { name: 'Salones de belleza', desc: 'Control total de tratamientos largos y varios estilistas.' },
        { name: 'Clínicas y consultas', desc: 'Agenda clara para estética, odontología y fisioterapia.' },
        { name: 'Estudios de tatuaje', desc: 'Gestiona sesiones y bloqueos desde tu enlace en bio.' },
        { name: 'Entrenadores personales', desc: 'Organiza clases y sesiones 1:1 sin caos en WhatsApp.' },
        { name: 'Consultores', desc: 'Reserva directa con control total de tus horas disponibles.' }
      ]
    },
    portfolio: {
      eyebrow: 'PROYECTOS REALIZADOS',
      title: 'Trabajos entregados organizados por categoría',
      subtitle: 'Webs reales, portales de citas y plataformas SaaS publicadas para clientes en Polonia y Brasil.',
      visitLabel: 'Ver proyecto en vivo',
      categories: [
        { id: 'all', label: 'Todos' },
        { id: 'beauty', label: 'Belleza y Salones' },
        { id: 'therapy', label: 'Terapia y Coaching' },
        { id: 'tourism', label: 'Turismo' },
        { id: 'saas', label: 'Plataformas SaaS' }
      ],
      projects: [
        {
          id: 'alansm-booking-es',
          category: 'saas',
          name: 'AlanSM Booking (PL & BR)',
          role: 'Plataforma SaaS de Citas Online',
          desc: 'Sistema multiempresa con agenda semanal, página pública personalizada y pagos BLIK / Pix.',
          url: 'https://alansmsolutions.com/bookei/',
          image: '/images/alansm-booking-weekly-schedule.png',
          imageFit: 'cover'
        },
        {
          id: 'joanna-filek',
          category: 'therapy',
          name: 'Joanna Filek',
          role: 'Psicoterapia · Cracovia',
          desc: 'Sitio web clínico con reservas claras para sesiones presenciales y online.',
          url: 'https://joannafilek.com/',
          image: 'https://joannafilek.com/images/joanna.png',
          imageFit: 'cover'
        },
        {
          id: 'daniela-torp',
          category: 'therapy',
          name: 'Daniela Torp',
          role: 'Intimacy Coach · Agenda Privada',
          desc: 'Portal de coaching con calendario privado de sesiones 1 a 1.',
          url: 'https://she.alansmsolutions.com/',
          image: 'https://she.alansmsolutions.com/images/daniela.jpg',
          imageFit: 'cover'
        },
        {
          id: 'salao-michelly',
          category: 'beauty',
          name: 'Salão da Michelly',
          role: 'Salón de Belleza y Reservas',
          desc: 'Web personalizada con catálogo de servicios y reserva directa de turnos.',
          url: 'https://www.salaodamichelly.alansmsolutions.com/',
          image: 'https://raw.githubusercontent.com/alansmorais/salaomichelly/refs/heads/main/Michelly%20Salon/images/Michelly_Rose-Gold_Salon_Logo.png',
          imageFit: 'contain'
        },
        {
          id: 'jessica-franco',
          category: 'beauty',
          name: 'Jessica Franco',
          role: 'Nail Designer & Estudio',
          desc: 'Portafolio moderno y portal de citas optimizado para móvil.',
          url: 'https://jessicafranco.alansmsolutions.com/',
          image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=600&auto=format&fit=crop',
          imageFit: 'cover'
        },
        {
          id: 'litoral-em-movimento',
          category: 'tourism',
          name: 'Litoral em Movimento',
          role: 'Turismo y Experiencias',
          desc: 'Portal de turismo local y excursiones en la costa de São Paulo.',
          url: 'https://www.litoralemmovimento.alansmsolutions.com/',
          image: 'https://www.litoralemmovimento.alansmsolutions.com/images/logo.jpg',
          imageFit: 'contain'
        }
      ]
    },
    faq: {
      eyebrow: 'PREGUNTAS FRECUENTES',
      title: 'Respuestas rápidas antes de empezar',
      items: [
        {
          q: '¿Cómo funciona la prueba gratuita de 7 días?',
          a: 'Creas tu cuenta en 2 minutos sin tarjeta y pruebas el panel completo y tu página pública durante 7 días.'
        },
        {
          q: '¿Cómo renuevo después de los 7 días?',
          a: 'Directamente desde el panel por 30 días (BLIK en Polonia o Pix en Brasil). Nunca borramos tus datos.'
        },
        {
          q: '¿Mis clientes deben crear cuenta para reservar?',
          a: 'No. Abren tu enlace desde el móvil y confirman su cita en segundos.'
        },
        {
          q: '¿Cobran comisión por reserva?',
          a: 'Nunca. 0% de comisión y sin competencia en tu página.'
        },
        {
          q: '¿Cuándo conviene un sistema personalizado?',
          a: 'Cuando necesitas dominio propio, varias sucursales, pagos anticipados o integraciones a medida.'
        }
      ]
    },
    finalCta: {
      title: 'Toma el control total de tu agenda hoy',
      subtitle: 'Prueba AlanSM Booking gratis durante 7 días o consúltanos por un sistema personalizado.',
      primaryCta: 'Empezar 7 días gratis',
      secondaryCta: 'Hablar sobre sistema a medida'
    },
    footer: {
      tagline: 'Sistemas propios de citas online y plataformas de reservas a medida sin comisiones.',
      locations: 'Cracovia, Polonia · São Sebastião, Brasil',
      privacy: 'Privacidad',
      terms: 'Términos',
      contact: 'Contacto',
      polandApp: '🇵🇱 App Polonia (/rezerwacje/)',
      brazilApp: '🇧🇷 App Brasil (/bookei/)'
    }
  }
};
