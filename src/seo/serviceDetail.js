import { company, SITE_URL } from '@/data/company'
import { practices, servicePath } from '@/data/services'
import { crumbs, orgId } from './organization'

/** Builds the SEO for each of the service pages from its entry in data/services.js. */
export default function serviceDetail(service) {
  const path = servicePath(service.slug)
  const practice = practices.find((p) => p.id === service.practice)
  return {
    path,
    title: `${service.title} in Mumbai | ConsultingEdge`,
    description: `${service.short} ${practice.title} services from ConsultingEdge, a Mumbai firm established in 2012.`,
    image: `${SITE_URL}/images/${service.image}-1080.webp`,
    jsonLd: [
      crumbs(['Services', '/services/'], [service.title, path]),
      { '@context': 'https://schema.org', '@type': 'Service', name: service.title, description: service.body, url: SITE_URL + path, provider: { '@id': orgId, '@type': 'AccountingService', name: company.name, url: `${SITE_URL}/` }, areaServed: 'India' },
    ],
  }
}
