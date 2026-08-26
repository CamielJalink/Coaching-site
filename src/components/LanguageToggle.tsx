import { useTranslation } from 'react-i18next'
import { supportedLanguages, type SupportedLanguage } from '../i18n'

/**
 * A row of language buttons rather than a <select>.
 *
 * Why buttons instead of a dropdown:
 * - All three options are visible and reachable with a single Tab stop each
 *   (a <select> needs arrow-key interaction most screen reader users know,
 *   but plain buttons are the lowest-friction option for everyone).
 * - We can mark the active language with aria-current="true", which is the
 *   correct ARIA semantic for "current item in a set of choices" — not
 *   aria-selected (that's for selection widgets like tabs/listboxes) and
 *   not aria-pressed (that's for toggle buttons that aren't mutually
 *   exclusive).
 */
export function LanguageToggle() {
  const { t, i18n } = useTranslation()
  const activeLanguage = i18n.resolvedLanguage as SupportedLanguage

  return (
    <nav aria-label={t('language.label')}>
      <ul className="language-toggle">
        {supportedLanguages.map((code) => {
          const isActive = code === activeLanguage
          const languageName = t(`language.names.${code}`)

          return (
            <li key={code}>
              <button
                type="button"
                aria-current={isActive ? 'true' : undefined}
                // lang on the button itself tells assistive tech to
                // pronounce this specific label in its own language,
                // even while the rest of the page is in another one.
                lang={code}
                aria-label={t('language.switchTo', { language: languageName })}
                onClick={() => i18n.changeLanguage(code)}
              >
                {code.toUpperCase()}
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
