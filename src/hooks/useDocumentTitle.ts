import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

/**
 * Sets the browser tab title for the current page — WCAG 2.4.2 (Page Titled).
 *
 * The page name comes first and the site name last, so the part that
 * differs between tabs is what screen readers announce (and tabs show)
 * first. Leave pageTitle out to show only the site name (used on Home).
 *
 * Because siteTitle and pageTitle are translated strings, the effect
 * re-runs on a language switch and the title follows the new language.
 */
export function useDocumentTitle(pageTitle?: string) {
  const { t } = useTranslation()
  const siteTitle = t('meta.title')

  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} | ${siteTitle}` : siteTitle
  }, [pageTitle, siteTitle])
}
