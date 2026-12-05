import React, { useState, useEffect } from 'react';
import { Language, Theme } from './types';
import { BookingLanding } from './components/BookingLanding';
import { ContactModal } from './components/ContactModal';
import { LegalModals } from './components/LegalModals';
import { FloatingContact } from './components/FloatingContact';
import { BOOKING_SITE_COPY } from './data/bookingSiteCopy';

const getInitialLanguage = (): Language => {
  if (typeof window !== 'undefined') {
    const path = window.location.pathname.toLowerCase();
    if (path.startsWith('/br') || path.startsWith('/pt')) return 'br';
    if (path.startsWith('/en')) return 'en';
    if (path.startsWith('/es')) return 'es';
    if (path.startsWith('/pl')) return 'pl';

    const params = new URLSearchParams(window.location.search);
    const langParam = params.get('lang') as Language;
    if (langParam && ['pl', 'en', 'br', 'es'].includes(langParam)) {
      return langParam;
    }
    try {
      const saved = localStorage.getItem('user_lang') as Language;
      if (saved && ['pl', 'en', 'br', 'es'].includes(saved)) {
        return saved;
      }
    } catch {}
  }
  return 'pl';
};

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>(getInitialLanguage);
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const savedTheme = localStorage.getItem('user_theme') as Theme;
      return savedTheme && ['dark', 'light'].includes(savedTheme) ? savedTheme : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<{ packageName: string; price: string } | null>(null);
  const [legalModalType, setLegalModalType] = useState<'terms' | 'privacy' | null>(null);

  useEffect(() => {
    const copy = BOOKING_SITE_COPY[currentLang] || BOOKING_SITE_COPY.pl;
    document.title = copy.seoTitle;
    document.documentElement.lang = currentLang === 'br' ? 'pt-BR' : currentLang;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', copy.seoDesc);
    try {
      localStorage.setItem('user_lang', currentLang);
    } catch {}
  }, [currentLang]);

  useEffect(() => {
    try {
      localStorage.setItem('user_theme', theme);
    } catch {}
  }, [theme]);

  const handleOpenContact = (pkg?: string, price?: string) => {
    setSelectedPackage(pkg ? { packageName: pkg, price: price || '' } : null);
    setContactModalOpen(true);
  };

  return (
    <>
      <BookingLanding
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        theme={theme}
        onToggleTheme={() => setTheme(t => (t === 'dark' ? 'light' : 'dark'))}
        onOpenContact={handleOpenContact}
        onOpenLegal={type => setLegalModalType(type)}
      />

      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        initialPackage={selectedPackage}
        currentLang={currentLang}
        theme={theme}
      />

      <LegalModals
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
        currentLang={currentLang}
        theme={theme}
      />

      <FloatingContact
        theme={theme}
        currentLang={currentLang}
        onOpenContact={handleOpenContact}
        zohoEnabled={false}
      />
    </>
  );
}
