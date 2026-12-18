import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function NotFound() {
  const { t } = useTranslation()
  useDocumentTitle(t('pages.notFound.title'))
  return (
    <div className="page-placeholder">
      <p className="eyebrow">404</p>
      <h1>{t('pages.notFound.heading')}</h1>
      <p>{t('pages.notFound.body')}</p>
      <Link to="/">{t('pages.notFound.link')}</Link>
    </div>
  )
}
