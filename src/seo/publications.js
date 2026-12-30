import { SITE_URL } from '@/data/company'
import { publications } from '@/data/publications'
import { crumbs, orgId } from './organization'

export default {
  path: '/publications/',
  title: 'Publications on GST, direct tax and budgets | ConsultingEdge',
  description: 'Read and download ConsultingEdge notes on GST Council meetings, CBDT circulars, Budget 2020-21, MSME policy and key tax rulings.',
  jsonLd: [
    crumbs(['Publications', '/publications/']),
    { '@context': 'https://schema.org', '@type': 'CollectionPage', url: `${SITE_URL}/publications/`, hasPart: publications.map((p) => ({ '@type': 'DigitalDocument', name: p.title, url: SITE_URL + p.href, encodingFormat: 'application/pdf', publisher: { '@id': orgId } })) },
  ],
}
