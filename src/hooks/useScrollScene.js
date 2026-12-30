import { useEffect } from 'react'

let loading
const loadGsap = () =>
  (loading ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
    gsap.registerPlugin(ScrollTrigger)
    return gsap
  }))

const whenIdle = (fn) => {
  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(fn, { timeout: 1500 })
    return () => window.cancelIdleCallback(id)
  }
  const id = setTimeout(fn, 200)
  return () => clearTimeout(id)
}

/**
 * Runs a GSAP scroll scene inside `ref`. GSAP loads once the page is idle, so it never
 * delays first paint, and it is skipped entirely when the visitor prefers reduced motion.
 */
export function useScrollScene(ref, scene) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let context
    let active = true
    const cancel = whenIdle(async () => {
      const gsap = await loadGsap()
      if (active) context = gsap.context(() => scene(gsap, ref.current), ref)
    })
    return () => {
      active = false
      cancel()
      context?.revert()
    }
  }, [])
}
