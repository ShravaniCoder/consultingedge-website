import { SITE_URL } from '@/data/company'
import { partners } from '@/data/people'
import { crumbs, orgId } from './organization'

export default {
  path: '/about-us/',
  title: 'About us and our partners | ConsultingEdge',
  description: 'Established in 2012, ConsultingEdge is a Mumbai consulting firm led by partners with deep experience in GST, direct tax, audit and attestation.',
  jsonLd: [
    crumbs(['About', '/about-us/']),
    { '@context': 'https://schema.org', '@type': 'AboutPage', url: `${SITE_URL}/about-us/`, about: { '@id': orgId }, mentions: partners.map((p) => ({ '@type': 'Person', name: p.name, jobTitle: p.role, worksFor: { '@id': orgId } })) },
  ],
}
