import { company, SITE_URL } from '@/data/company'

export const orgId = `${SITE_URL}/#organization`

/** The firm itself, as search engines see it. */
export const organization = {
  '@context': 'https://schema.org',
  '@type': 'AccountingService',
  '@id': orgId,
  name: company.name,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo-512.png`,
  image: `${SITE_URL}/og-image.jpg`,
  foundingDate: String(company.founded),
  telephone: '+91-8850669519',
  email: company.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: company.address.street,
    addressLocality: company.address.city,
    addressRegion: company.address.region,
    postalCode: company.address.postalCode,
    addressCountry: company.address.country,
  },
  areaServed: { '@type': 'Country', name: 'India' },
  sameAs: company.social.filter((s) => s.id !== 'linkedin').map((s) => s.href),
}

/** Breadcrumb trail, always starting at Home. */
export const crumbs = (...items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...items].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE_URL + path })),
})
