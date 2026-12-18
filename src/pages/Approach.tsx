import { useTranslation } from 'react-i18next'
import { PagePlaceholder } from '../components/PagePlaceholder'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function Approach() {
  const { t } = useTranslation()
  useDocumentTitle(t('nav.approach'))
  return (
    <PagePlaceholder
      eyebrow={t('pages.approach.eyebrow')}
      heading={t('pages.approach.heading')}
      body={t('pages.approach.body')}
    />
  )
}
