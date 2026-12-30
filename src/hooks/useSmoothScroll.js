import { useEffect } from 'react'
import { smooth } from '@/utils/scroll'

/**
 * Eases mouse-wheel scrolling and in-page links across the site. Touch screens keep their own
 * native scrolling, and visitors who prefer reduced motion get none of it.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let active = true
    let lenis
    import('lenis').then(({ default: Lenis }) => {
      if (!active) return
      lenis = new Lenis({ autoRaf: true, lerp: 0.11, anchors: true })
      smooth.lenis = lenis
    })
    return () => {
      active = false
      lenis?.destroy()
      smooth.lenis = null
    }
  }, [])
}
