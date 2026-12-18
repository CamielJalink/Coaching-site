import { useTranslation } from 'react-i18next'
import { PagePlaceholder } from '../components/PagePlaceholder'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function Contact() {
  const { t } = useTranslation()
  useDocumentTitle(t('nav.contact'))
  return (
    <PagePlaceholder
      eyebrow={t('pages.contact.eyebrow')}
      heading={t('pages.contact.heading')}
      body={t('pages.contact.body')}
    />
  )
}
