import { createContext, useContext, useState, type ReactNode } from 'react';
import { translations, type Lang, type TranslationDict } from './translations';

interface I18nContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: TranslationDict;
  toggleLang: () => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en');
  const t = translations[lang] as TranslationDict;
  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'am' : 'en'));

  return (
    <I18nContext.Provider value={{ lang, setLang, t, toggleLang }}>
      <span lang={lang} className={lang === 'am' ? 'font-amharic' : ''}>
        {children}
      </span>
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
