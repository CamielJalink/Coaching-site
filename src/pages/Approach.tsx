import { useTranslation } from 'react-i18next'
import { PagePlaceholder } from '../components/PagePlaceholder'

export function Approach() {
  const { t } = useTranslation()
  return (
    <PagePlaceholder
      eyebrow={t('pages.approach.eyebrow')}
      heading={t('pages.approach.heading')}
      body={t('pages.approach.body')}
    />
  )
}
