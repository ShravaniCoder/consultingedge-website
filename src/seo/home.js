import { company, SITE_URL } from '@/data/company'
import { organization, orgId } from './organization'

export default {
  path: '/',
  title: 'ConsultingEdge | Tax, audit and compliance firm in Mumbai',
  description: 'ConsultingEdge advises businesses on direct and indirect tax, GST, audit, compliance, cross-border transactions and litigation support. Based in Mumbai since 2012.',
  jsonLd: [organization, { '@context': 'https://schema.org', '@type': 'WebSite', name: company.name, url: `${SITE_URL}/`, publisher: { '@id': orgId } }],
}
