export type CompetitorKey = 'cliniko' | 'jane' | 'fresha';

export interface ComparisonRow {
  feature: string;
  bookei: string;
  competitor: string;
}

export interface CompetitorFaq {
  q: string;
  a: string;
}

export interface CompetitorPageConfig {
  key: CompetitorKey;
  slug: string;
  path: string;
  canonical: string;
  competitorName: string;
  navLabel: string;
  title: string;
  desc: string;
  keywords: string;
  badge: string;
  h1: string;
  h1Highlight: string;
  subtitle: string;
  savingsCallout: string;
  rows: ComparisonRow[];
  chooseBookei: string[];
  stayWithCompetitor: string[];
  faqs: CompetitorFaq[];
}

const SITE_URL = 'https://bookei.app.br';

export const COMPETITOR_PAGES: Record<CompetitorKey, CompetitorPageConfig> = {
  cliniko: {
    key: 'cliniko',
    slug: 'cliniko-alternative',
    path: '/en/cliniko-alternative/',
    canonical: `${SITE_URL}/en/cliniko-alternative/`,
    competitorName: 'Cliniko',
    navLabel: 'Bookei vs Cliniko',
    title: 'Cliniko Alternative for Clinics | Flat $79/mo, 0% Commission — Bookei',
    desc: 'Looking for a simpler, flat-rate Cliniko alternative? Bookei covers up to 5 practitioners at $27/mo or up to 15 at $79/mo with intake forms, consent, private session notes, reminders, and waitlist.',
    keywords:
      'Cliniko alternative, Cliniko pricing comparison, flat rate physiotherapy booking software, osteo clinic scheduling, chiro online booking, clinic waitlist, intake forms',
    badge: 'Bookei vs Cliniko · Flat clinic pricing',
    h1: 'A lighter, flat-rate',
    h1Highlight: 'Cliniko alternative',
    subtitle:
      'Built for physio, osteo, chiro, and wellness clinics (3–15 practitioners) that want fast online booking, intake & consent, session notes, reminders, and waitlist — without per-practitioner seat fees.',
    savingsCallout:
      'For a 10-practitioner clinic, flat pricing at $79/mo replaces per-seat tiers that grow every time you hire a new therapist or contractor.',
    rows: [
      {
        feature: 'Pricing model',
        bookei: 'Flat rate: Studio $27/mo (up to 5 pros) · Clinic $79/mo (up to 15 pros)',
        competitor: 'Tiered pricing based on practitioner count',
      },
      {
        feature: 'Booking commission',
        bookei: '0% commission always',
        competitor: '0% commission',
      },
      {
        feature: 'Pre-visit intake & consent',
        bookei: 'Included (up to 5 custom questions + timestamped consent)',
        competitor: 'Included (full clinical forms)',
      },
      {
        feature: 'Session notes',
        bookei: 'Included (concise, private practitioner notes)',
        competitor: 'Full clinical treatment notes & body charts',
      },
      {
        feature: 'Reminders & self-cancel cutoff',
        bookei: 'Included (1–48h reminders + signed cancel links with 0–168h cutoff)',
        competitor: 'Included (SMS credits billed separately)',
      },
      {
        feature: 'Automatic cancellation waitlist',
        bookei: 'Included (alerts next 3 waiting patients on cancellation)',
        competitor: 'Available via workflow/add-on',
      },
      {
        feature: 'Setup time',
        bookei: 'Under 10 minutes',
        competitor: 'Hours to days of configuration',
      },
      {
        feature: 'Billing currencies',
        bookei: '9 currencies (GBP, USD, EUR, AUD, CAD, AED, NOK, PLN, BRL)',
        competitor: 'Multiple currencies',
      },
    ],
    chooseBookei: [
      'You run a 3–15 practitioner clinic and want one predictable flat monthly bill.',
      'You want fast online booking, pre-visit intake, consent, session notes, reminders, and waitlist in under 10 minutes.',
      'You frequently add part-time contractors and dislike paying extra per seat.',
      'You prefer zero SMS markup surprises and direct founder support.',
    ],
    stayWithCompetitor: [
      'You need a full regulated EHR with body charts, letter templates, and complex clinical archiving.',
      'You require built-in Medicare, Xero, or country-specific insurance claims integration out of the box.',
      'Your clinic already runs on deep multi-year clinical records and custom Cliniko integrations.',
    ],
    faqs: [
      {
        q: 'How does Bookei pricing compare to Cliniko for a growing clinic?',
        a: 'Bookei charges a flat monthly rate — Studio is $27/mo for up to 5 practitioners and Clinic is $79/mo for up to 15 practitioners, with 0% booking commission. You never pay extra just because you add a part-time practitioner.',
      },
      {
        q: 'Is Bookei a full replacement for Cliniko’s medical EHR?',
        a: 'No. Cliniko is a full practice-management and EHR suite with invoicing and body charts. Bookei is intentionally focused on fast daily booking, pre-visit intake & consent, concise private session notes, reminders, self-cancel cutoffs, and automatic waitlists.',
      },
      {
        q: 'Can I migrate my services and team from Cliniko?',
        a: 'Yes. For Studio and Clinic trials you can add your services, practitioners, and hours in under 10 minutes. For Multi-Clinic rollouts, we offer hands-on migration support.',
      },
    ],
  },
  jane: {
    key: 'jane',
    slug: 'jane-app-alternative',
    path: '/en/jane-app-alternative/',
    canonical: `${SITE_URL}/en/jane-app-alternative/`,
    competitorName: 'Jane App',
    navLabel: 'Bookei vs Jane App',
    title: 'Jane App Alternative for Clinics | Flat $79/mo, 0% Commission — Bookei',
    desc: 'Searching for a simpler Jane App alternative without per-practitioner multipliers? Bookei offers flat pricing ($27 Studio / $79 Clinic) with intake forms, consent, session notes, reminders, and waitlist.',
    keywords:
      'Jane App alternative, JaneApp alternative for physiotherapy, simpler Jane alternative, flat rate clinic scheduling, osteopathy booking software, chiro scheduling app',
    badge: 'Bookei vs Jane App · Simpler daily booking',
    h1: 'A faster, flat-rate',
    h1Highlight: 'Jane App alternative',
    subtitle:
      'Designed for independent physio, osteo, chiro, and wellness clinics that want clean online booking, intake & consent, private session notes, and waitlist automation — without heavy EHR setup or per-seat add-ons.',
    savingsCallout:
      'Replace growing base-plus-practitioner bills with one predictable rate: $27/mo (up to 5 pros) or $79/mo (up to 15 pros), billed in 9 currencies.',
    rows: [
      {
        feature: 'Pricing model',
        bookei: 'Flat rate: Studio $27/mo (up to 5 pros) · Clinic $79/mo (up to 15 pros)',
        competitor: 'Base monthly fee + per-practitioner license add-ons',
      },
      {
        feature: 'Booking commission',
        bookei: '0% commission always',
        competitor: '0% commission',
      },
      {
        feature: 'Pre-visit intake & consent',
        bookei: 'Included (custom questions + timestamped consent)',
        competitor: 'Included (extensive charting library)',
      },
      {
        feature: 'Session notes',
        bookei: 'Included (private practitioner follow-up notes)',
        competitor: 'Full clinical charting & insurance SOAP templates',
      },
      {
        feature: 'Self-cancel cutoffs & waitlist',
        bookei: 'Included (signed cancel links + automatic waitlist alerts)',
        competitor: 'Included',
      },
      {
        feature: 'Time to go live',
        bookei: 'Under 10 minutes',
        competitor: 'Days of onboarding and configuration',
      },
      {
        feature: 'Global currency billing',
        bookei: '9 currencies (USD, GBP, EUR, AUD, CAD, AED, NOK, PLN, BRL)',
        competitor: 'Focused mainly on North America & UK',
      },
    ],
    chooseBookei: [
      'Your clinic operates outside North American insurance billing and wants a lightweight, modern booking system.',
      'You want flat monthly pricing instead of paying more every time a practitioner joins your team.',
      'You want patients to complete intake questions, consent, and self-cancel online with zero app download.',
      'You want to go live today in under 10 minutes without booking onboarding calls.',
    ],
    stayWithCompetitor: [
      'Your clinic relies heavily on direct US/Canadian insurance claims submission and integrated telehealth.',
      'You require full multi-discipline EHR charting templates and signed medical documentation workflows.',
      'You need integrated terminal payments inside the same EHR ledger.',
    ],
    faqs: [
      {
        q: 'Why switch from Jane App to Bookei?',
        a: 'Many clinics love Jane’s design but do not need full North American insurance billing or complex charting — and end up paying much more per practitioner than necessary. Bookei keeps the scheduling, intake, consent, reminders, notes, and waitlist fast and flat-priced.',
      },
      {
        q: 'Do my patients need to create an account or download an app?',
        a: 'No. Patients open your clinic’s branded booking link on any phone or desktop, answer your pre-visit intake questions, accept consent, and confirm in seconds.',
      },
      {
        q: 'How much does Bookei cost for 8–15 practitioners?',
        a: 'The Clinic plan is a flat $79/mo for up to 15 practitioners (or equivalent in GBP, EUR, AUD, CAD, AED, NOK, PLN, or BRL) with 0% booking commission.',
      },
    ],
  },
  fresha: {
    key: 'fresha',
    slug: 'fresha-alternative',
    path: '/en/fresha-alternative/',
    canonical: `${SITE_URL}/en/fresha-alternative/`,
    competitorName: 'Fresha',
    navLabel: 'Bookei vs Fresha',
    title: 'Fresha Alternative for Clinics | 0% Commission, No Marketplace — Bookei',
    desc: 'Tired of Fresha marketplace fees and competing listings next to your clinic? Bookei gives you a standalone booking link, 0% commission always, intake & consent forms, session notes, and waitlist.',
    keywords:
      'Fresha alternative for clinics, Fresha alternative 0% commission, no marketplace booking software, physiotherapy booking without commission, wellness clinic scheduling',
    badge: 'Bookei vs Fresha · 0% commission always',
    h1: 'A 0% commission',
    h1Highlight: 'Fresha alternative for clinics',
    subtitle:
      'Own your patient relationship with a standalone booking link that never shows competing clinics, never takes a marketplace cut, and includes clinic-ready intake & consent forms and private session notes.',
    savingsCallout:
      'A single new-client commission fee on a marketplace often costs more than an entire month of Bookei Studio ($27/mo). Keep 100% of every booking.',
    rows: [
      {
        feature: 'New-client commission',
        bookei: '0% commission always — direct or Google Maps traffic',
        competitor: 'Marketplace fee on new clients acquired via Fresha',
      },
      {
        feature: 'Competitor ads on your link',
        bookei: 'Never — your clinic’s standalone branded page',
        competitor: 'Marketplace directory promotes nearby competitors',
      },
      {
        feature: 'Pricing model',
        bookei: 'Flat rate: Studio $27/mo (up to 5 pros) · Clinic $79/mo (up to 15 pros)',
        competitor: 'Per-seat / subscription & paid add-ons + marketplace fees',
      },
      {
        feature: 'Pre-visit intake & consent',
        bookei: 'Included on every clinic plan (timestamped consent)',
        competitor: 'Basic forms / paid add-ons depending on tier',
      },
      {
        feature: 'Private session notes',
        bookei: 'Included per appointment (team-only visibility)',
        competitor: 'Limited clinical workflow focus',
      },
      {
        feature: 'Automatic cancellation waitlist',
        bookei: 'Included (alerts next 3 waiting patients automatically)',
        competitor: 'Limited / tier-dependent',
      },
      {
        feature: 'Self-cancel cutoff links',
        bookei: 'Included (signed links with 0–168h notice rules)',
        competitor: 'Included',
      },
    ],
    chooseBookei: [
      'You already get patients from Google Maps, Instagram, referrals, or GPs and refuse to pay marketplace commissions.',
      'You want a clean, private booking page with zero competing clinics listed alongside yours.',
      'You run a physio, osteo, chiro, or wellness clinic that needs pre-visit intake, consent, and private session notes.',
      'You want one predictable monthly fee instead of add-ons and transaction surprises.',
    ],
    stayWithCompetitor: [
      'You rely on a consumer beauty marketplace to discover walk-in salon or spa customers.',
      'You mainly run a high-turnover hair or nail salon looking for built-in consumer app discovery.',
      'You need integrated POS hardware inside the same checkout platform.',
    ],
    faqs: [
      {
        q: 'Does Bookei ever charge commission on new patients?',
        a: 'Never. Whether a patient comes from Google Maps, your website, a GP referral, or Instagram, Bookei charges 0% commission — only your flat monthly plan.',
      },
      {
        q: 'Will Bookei show other clinics to my patients?',
        a: 'No. Bookei is not a consumer marketplace. Your booking link only displays your clinic, your services, your practitioners, and your intake form.',
      },
      {
        q: 'Can I set cancellation cutoffs and fill freed slots automatically?',
        a: 'Yes. Every booking includes a signed self-service cancel link respecting your cutoff window (0–168 hours). When a slot opens up, Bookei automatically alerts up to 3 patients on your waitlist.',
      },
    ],
  },
};

export const COMPETITOR_KEYS: CompetitorKey[] = ['cliniko', 'jane', 'fresha'];

export function getCompetitorFromPath(pathname: string): CompetitorKey | null {
  const clean = String(pathname || '').toLowerCase();
  if (/^\/en\/cliniko-alternative\/?$/.test(clean)) return 'cliniko';
  if (/^\/en\/jane-app-alternative\/?$/.test(clean)) return 'jane';
  if (/^\/en\/fresha-alternative\/?$/.test(clean)) return 'fresha';
  return null;
}
