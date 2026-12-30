/** Set by useSmoothScroll, so an instant jump can cancel any scrolling still in progress. */
export const smooth = { lenis: null }

export function jumpTo(top) {
  window.scrollTo({ top, behavior: 'instant' })
  smooth.lenis?.reset()
}
