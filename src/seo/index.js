import { SITE_URL } from '@/data/company'
import { services } from '@/data/services'
import home from './home'
import about from './about'
import servicesPage from './services'
import serviceDetail from './serviceDetail'
import publications from './publications'
import contact from './contact'
import notFound from './notFound'

const pages = new Map([home, about, servicesPage, publications, contact, ...services.map(serviceDetail)].map((page) => [page.path, page]))
const image = `${SITE_URL}/og-image.jpg`

/** Every public address. The build prerenders these and lists them in sitemap.xml. */
export const allPaths = [...pages.keys()]

export const notFoundSeo = { image, ...notFound }

export function getSeo(pathname) {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`
  const page = pages.get(path)
  return page ? { image, url: SITE_URL + path, ...page } : notFoundSeo
}
