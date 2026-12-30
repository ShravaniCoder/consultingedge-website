import { motion } from 'framer-motion'
import { photo } from '@/utils/images'

const ease = [0.2, 0.8, 0.2, 1]

/** The site's one photo shape: a crisp rectangle. `accent` draws a red line along its lower edge. */
export default function FrameImage({ name, alt, accent = false, sizes, priority = false, position, className = '' }) {
  const img = { ...photo(name, sizes), alt, className: 'absolute inset-0 size-full object-cover', style: { objectPosition: position } }
  return (
    // The frame watches for the viewport, not the line: browsers never report a zero-width line as visible.
    <motion.div initial="shut" whileInView="open" viewport={{ once: true, amount: 0.15 }} className={`frame ${priority ? 'settle' : ''} ${className}`}>
      {priority ? (
        <img {...img} fetchPriority="high" />
      ) : (
        <motion.img {...img} loading="lazy" variants={{ shut: { scale: 1.2 }, open: { scale: 1, transition: { duration: 1.6, ease } } }} />
      )}
      {accent && <motion.span aria-hidden="true" className="absolute bottom-0 left-0 h-1.5 w-1/4 origin-left bg-brand" variants={{ shut: { scaleX: 0 }, open: { scaleX: 1, transition: { duration: 1.2, delay: 0.5, ease } } }} />}
    </motion.div>
  )
}
