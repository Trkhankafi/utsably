'use client';

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

type Locale = 'en' | 'bn';
type LanguageContextValue = { locale: Locale; setLocale: (locale: Locale) => void; t: (en: string, bn: string) => string };

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en');
  const value = useMemo(() => ({ locale, setLocale, t: (en: string, bn: string) => locale === 'bn' ? bn : en }), [locale]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider');
  return context;
}
