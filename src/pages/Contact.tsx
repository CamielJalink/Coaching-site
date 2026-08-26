import { useTranslation } from 'react-i18next'
import { PagePlaceholder } from '../components/PagePlaceholder'

export function Contact() {
  const { t } = useTranslation()
  return (
    <PagePlaceholder
      eyebrow={t('pages.contact.eyebrow')}
      heading={t('pages.contact.heading')}
      body={t('pages.contact.body')}
    />
  )
}
