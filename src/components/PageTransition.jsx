import { motion } from 'framer-motion'
import { useCalm } from '@/hooks/useCalm'
import LogoMark from './LogoMark'
import { useSeo } from '@/hooks/useSeo'
import { usePageStart } from '@/hooks/usePageStart'

const ease = [0.65, 0, 0.2, 1]
const snap = { originX: { duration: 0 } }

/**
 * Wraps a page. Three bars, the E of the logo, slide across the old page and away from the new
 * one, with the logo between them. Location comes in as a prop so an exiting page keeps its own.
 */
export default function PageTransition({ location, children }) {
  const reduced = useCalm()
  useSeo(location.pathname)
  usePageStart(location)
  return (
    <motion.main id="main" tabIndex={-1} className="outline-none" initial="closed" animate="open" exit="closed">
      {children}
      {!reduced && (
        <div aria-hidden="true" data-curtain className="pointer-events-none fixed inset-0 z-[60]">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute inset-x-0 h-[calc(100%/3+1px)] bg-silver"
              style={{ top: `${(i * 100) / 3}%` }}
              variants={{
                open: { scaleX: 0, originX: 1, transition: { duration: 0.55, delay: 0.12 + i * 0.07, ease, ...snap } },
                closed: { scaleX: 1, originX: 0, transition: { duration: 0.4, delay: i * 0.06, ease, ...snap } },
              }}
            />
          ))}
          <motion.div className="absolute inset-0 grid place-items-center" variants={{ open: { opacity: 0, transition: { duration: 0.2 } }, closed: { opacity: 1, transition: { duration: 0.2, delay: 0.25 } } }}>
            <LogoMark className="h-20 w-auto lg:h-28" />
          </motion.div>
        </div>
      )}
    </motion.main>
  )
}
