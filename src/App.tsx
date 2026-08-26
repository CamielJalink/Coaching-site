import { useTranslation } from 'react-i18next'
import { LanguageToggle } from './components/LanguageToggle'

function App() {
  const { t } = useTranslation()

  return (
    <>
      {/*
        Skip link: WCAG 2.4.1 (Bypass Blocks). It's the first focusable
        element in the DOM, visually hidden by default, and revealed on
        focus (see .skip-link in index.css) — so a keyboard or screen
        reader user can jump straight past the header nav to the content
        instead of tabbing through every nav item on every single page.
      */}
      <a href="#main-content" className="skip-link">
        {t('nav.skipToContent')}
      </a>

      <header>
        <LanguageToggle />
      </header>

      {/*
        A single <main> per page, with the skip link's target id. This is
        the landmark screen reader users jump to via rotor/landmark
        navigation — every page needs exactly one.
      */}
      <main id="main-content">
        <h1>{t('placeholder.heading')}</h1>
        <p>{t('placeholder.body')}</p>
      </main>
    </>
  )
}

export default App
