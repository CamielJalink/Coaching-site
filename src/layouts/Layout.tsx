import { NavLink, Outlet } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { LanguageToggle } from '../components/LanguageToggle'

/**
 * The shell every page renders inside. Kept separate from individual
 * pages so the skip link, landmarks, and nav only exist once — adding
 * a fifth page later means adding a route, not re-wiring accessibility
 * basics again.
 */
export function Layout() {
  const { t } = useTranslation()

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t('nav.skipToContent')}
      </a>

      <header>
        <div className="header-inner">
          {/* NavLink (rather than Link) adds aria-current="page" to the
              active link automatically — the same ARIA pattern used in
              LanguageToggle, applied by React Router itself here. */}
          <nav aria-label={t('nav.mainLabel')} className="main-nav">
            <ul>
              <li>
                <NavLink to="/">{t('nav.home')}</NavLink>
              </li>
              <li>
                <NavLink to="/about">{t('nav.about')}</NavLink>
              </li>
              <li>
                <NavLink to="/approach">{t('nav.approach')}</NavLink>
              </li>
              <li>
                <NavLink to="/contact">{t('nav.contact')}</NavLink>
              </li>
            </ul>
          </nav>
          <LanguageToggle />
        </div>
      </header>

      <main id="main-content">
        <Outlet />
      </main>

      <footer className="site-footer">
        <p>{t('footer.placeholder')}</p>
      </footer>
    </>
  )
}
