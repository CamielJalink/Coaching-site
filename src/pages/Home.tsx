import { useTranslation } from 'react-i18next'
import { PagePlaceholder } from '../components/PagePlaceholder'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function Home() {
  const { t } = useTranslation()
  useDocumentTitle()
  return (
    <PagePlaceholder
      eyebrow={t('pages.home.eyebrow')}
      heading={t('pages.home.heading')}
      body={t('pages.home.body')}
    />
  )
}
