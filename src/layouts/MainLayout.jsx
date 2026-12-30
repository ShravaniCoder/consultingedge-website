import { Suspense } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Header from './Header'
import Footer from './Footer'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import { jumpTo } from '@/utils/scroll'
import PageTransition from '@/components/PageTransition'

export default function MainLayout() {
  const location = useLocation()
  const outlet = useOutlet()
  useSmoothScroll()
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="fixed top-2 left-2 z-[70] -translate-y-20 bg-ink px-5 py-3 font-semibold text-white focus:translate-y-0">Skip to content</a>
      <Header />
      <AnimatePresence mode="wait" initial={false} onExitComplete={() => jumpTo(0)}>
        <Suspense key={location.pathname} fallback={<div className="min-h-screen" />}>
          <PageTransition location={location}>{outlet}</PageTransition>
        </Suspense>
      </AnimatePresence>
      <Footer />
    </MotionConfig>
  )
}
