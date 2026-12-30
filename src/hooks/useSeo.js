import { useEffect } from 'react'
import { getSeo } from '@/seo'
import { applyHead } from '@/utils/seo'

/** Keeps the document head in step with client-side navigation. */
export function useSeo(pathname) {
  useEffect(() => applyHead(getSeo(pathname)), [pathname])
}
