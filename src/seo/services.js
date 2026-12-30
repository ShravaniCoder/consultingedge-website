import { SITE_URL } from '@/data/company'
import { services, servicePath } from '@/data/services'
import { crumbs } from './organization'

export default {
  path: '/services/',
  title: 'Tax, audit, legal and cross-border services | ConsultingEdge',
  description: 'Sixteen services across tax, audit and accounts, cross-border transactions, and legal and business support, from GST compliance to due diligence.',
  jsonLd: [
    crumbs(['Services', '/services/']),
    { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.title, url: SITE_URL + servicePath(s.slug) })) },
  ],
}
