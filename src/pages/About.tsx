import { useTranslation } from 'react-i18next'
import { PagePlaceholder } from '../components/PagePlaceholder'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function About() {
  const { t } = useTranslation()
  useDocumentTitle(t('nav.about'))
  return (
    <PagePlaceholder
      eyebrow={t('pages.about.eyebrow')}
      heading={t('pages.about.heading')}
      body={t('pages.about.body')}
    />
  )
}
