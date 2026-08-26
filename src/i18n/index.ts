import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import en from './locales/en.json'
import nl from './locales/nl.json'
import sv from './locales/sv.json'

export const supportedLanguages = ['en', 'nl', 'sv'] as const
export type SupportedLanguage = (typeof supportedLanguages)[number]

i18n
  // LanguageDetector checks localStorage, then navigator.language, then
  // falls back — so a returning visitor keeps their chosen language, and
  // a first-time visitor gets a sensible guess instead of always English.
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      nl: { translation: nl },
      sv: { translation: sv },
    },
    supportedLngs: supportedLanguages,
    fallbackLng: 'en',
    interpolation: {
      // React already escapes output, so i18next doesn't need to.
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  })

// WCAG 3.1.1 (Language of Page) requires the html lang attribute to match
// the actual displayed language, not just the initial one — screen readers
// use it to pick the right pronunciation and voice. Vite's index.html can
// only set a static default, so this keeps it in sync on every switch.
const syncHtmlLang = (lng: string) => {
  document.documentElement.lang = lng
}
syncHtmlLang(i18n.resolvedLanguage ?? 'en')
i18n.on('languageChanged', syncHtmlLang)

export default i18n
