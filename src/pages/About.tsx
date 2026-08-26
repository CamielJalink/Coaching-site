import { useTranslation } from 'react-i18next'
import { PagePlaceholder } from '../components/PagePlaceholder'

export function About() {
  const { t } = useTranslation()
  return (
    <PagePlaceholder
      eyebrow={t('pages.about.eyebrow')}
      heading={t('pages.about.heading')}
      body={t('pages.about.body')}
    />
  )
}
