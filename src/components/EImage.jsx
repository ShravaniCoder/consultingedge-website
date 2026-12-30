import { motion } from 'framer-motion'
import { photo } from '@/utils/images'

/* The E of the logo: a stem and three bars. `r` is how far the bars have slid out, in percent. */
const shape = (r) => `polygon(0% 0%, ${r}% 0%, ${r}% 19.4%, 28% 19.4%, 28% 40%, ${28 + (r - 28) * 0.88}% 40%, ${28 + (r - 28) * 0.88}% 59.4%, 28% 59.4%, 28% 80.6%, ${r}% 80.6%, ${r}% 100%, 0% 100%)`

/** A photograph cut to the E of the logo, whose bars slide out as it scrolls into view. */
export default function EImage({ name, alt = '', sizes, className = '' }) {
  return (
    <motion.div className={`relative ${className}`} initial="shut" whileInView="open" viewport={{ once: true, amount: 0.3 }}>
      <motion.img
        {...photo(name, sizes)}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 size-full object-cover"
        variants={{ shut: { clipPath: shape(28) }, open: { clipPath: shape(100), transition: { duration: 1.1, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] } } }}
      />
    </motion.div>
  )
}
