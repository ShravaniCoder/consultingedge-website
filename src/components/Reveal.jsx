import { motion } from 'framer-motion'

/** Quiet entrance for a block, used once per group rather than on every element. */
export default function Reveal({ children, delay = 0, className }) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}
