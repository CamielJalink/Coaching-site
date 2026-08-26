import { useTranslation } from 'react-i18next'
import { PagePlaceholder } from '../components/PagePlaceholder'

export function Home() {
  const { t } = useTranslation()
  return (
    <PagePlaceholder
      eyebrow={t('pages.home.eyebrow')}
      heading={t('pages.home.heading')}
      body={t('pages.home.body')}
    />
  )
}
