import { SITE_URL } from '@/data/company'
import { crumbs, organization } from './organization'

export default {
  path: '/contact/',
  title: 'Contact our Mumbai office | ConsultingEdge',
  description: 'Call, email or write to ConsultingEdge about tax, audit, compliance or litigation support. Our office is in Mulund West, Mumbai.',
  jsonLd: [crumbs(['Contact', '/contact/']), { '@context': 'https://schema.org', '@type': 'ContactPage', url: `${SITE_URL}/contact/`, about: organization }],
}
