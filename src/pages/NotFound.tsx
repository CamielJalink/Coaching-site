import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

export function NotFound() {
  const { t } = useTranslation()
  return (
    <div className="page-placeholder">
      <p className="eyebrow">404</p>
      <h1>{t('pages.notFound.heading')}</h1>
      <p>{t('pages.notFound.body')}</p>
      <Link to="/">{t('pages.notFound.link')}</Link>
    </div>
  )
}
