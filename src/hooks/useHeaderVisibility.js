import { useEffect, useState } from 'react'

/** Hides the header while reading down and returns it on the way up; `atTop` lets it sit over a hero. */
export function useHeaderVisibility() {
  const [state, setState] = useState({ visible: true, atTop: true })
  useEffect(() => {
    let last = window.scrollY
    const update = (visible, atTop) => setState((s) => (s.visible === visible && s.atTop === atTop ? s : { visible, atTop }))
    const onScroll = () => {
      const y = window.scrollY
      if (y >= 40 && Math.abs(y - last) < 8) return
      update(y < last || y < 160, y < 40)
      last = y
    }
    if (last >= 40) update(true, false)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return state
}
