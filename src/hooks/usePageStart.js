import { useLayoutEffect } from 'react'
import { jumpTo } from '@/utils/scroll'

let loaded = false

/** Opens every page at its start, or at the section named in the address. */
export function usePageStart({ hash, key }) {
  useLayoutEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) jumpTo(target.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(target).scrollMarginTop) || 0))
    // The browser already starts a fresh load at the top; leave it alone if the visitor has begun to scroll.
    else if (loaded) jumpTo(0)
    loaded = true
  }, [hash, key])
}
