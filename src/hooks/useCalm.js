import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

/** True when the visitor prefers reduced motion. Starts false so the first render matches the prerendered HTML. */
export function useCalm() {
  const reduced = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return mounted && Boolean(reduced)
}
