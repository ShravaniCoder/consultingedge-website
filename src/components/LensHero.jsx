import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useCalm } from '@/hooks/useCalm'
import Headline from './Headline'
import Button from './Button'
import LogoMark from './LogoMark'
import { photo } from '@/utils/images'

/* A function rather than keyframes: Framer hands keyframes to the browser's scroll timeline, which misreads this sticky section. */
const ramp = (start, end, from, to) => (v) => from + (to - from) * Math.min(1, Math.max(0, (v - start) / (end - start)))

/** Home opening: the photograph sits inside the C of the logo, and that circle widens to fill the screen as you scroll. */
export default function LensHero() {
  const root = useRef(null)
  const reduced = useCalm()
  const { scrollYProgress } = useScroll({ target: root, offset: ['start start', 'end end'] })
  const open = useTransform(scrollYProgress, ramp(0, 0.62, 0, 1))
  const titleOpacity = useTransform(scrollYProgress, ramp(0, 0.28, 1, 0))
  const titleY = useTransform(scrollYProgress, ramp(0, 0.3, 0, -70))
  const introOpacity = useTransform(scrollYProgress, ramp(0.52, 0.72, 0, 1))
  const introY = useTransform(scrollYProgress, ramp(0.52, 0.78, 60, 0))
  const shade = useTransform(scrollYProgress, ramp(0.3, 0.7, 0, 0.72))

  return (
    <section ref={root} className="relative h-[230svh] motion-reduce:h-auto">
      <div className="lens-stage sticky top-0 h-svh overflow-hidden motion-reduce:relative">
        <LogoMark animate className="lens-mark" />
        <motion.div className="lens absolute inset-0" style={{ '--p': reduced ? 0 : open }}>
          <img {...photo('towers', '(min-width: 1024px) 100vw, 220vw')} alt="Glass office towers rising into a pale sky" fetchPriority="high" className="h-[150%] w-full object-cover object-[45%_50%] lg:h-full lg:object-[42%_50%]" />
          <motion.div className="absolute inset-0 bg-ink" style={{ opacity: reduced ? 0 : shade }} />
        </motion.div>
        <motion.div style={reduced ? undefined : { opacity: titleOpacity, y: titleY }} className="wrap relative flex h-full flex-col pt-28 lg:justify-center lg:pt-20">
          <Headline lines={['Tax, audit and', 'compliance advice', 'for businesses', 'in India']} className="!text-[clamp(1.95rem,10vw,3.2rem)] lg:!text-[clamp(2.7rem,4.7vw,5.2rem)]" />
          <div className="mt-8 flex flex-wrap gap-3 lg:mt-12">
            <Button to="/contact/">Contact us</Button>
            <Button to="/services/" variant="line" icon={null}>See our services</Button>
          </div>
        </motion.div>
        <motion.div style={reduced ? undefined : { opacity: introOpacity, y: introY }} className="pointer-events-none absolute inset-0 flex items-center text-white motion-reduce:bg-ink motion-reduce:static motion-reduce:py-20">
          <p className="wrap text-[clamp(1.75rem,4.2vw,4.2rem)] leading-[1.1] tracking-[-0.035em]">
            <span className="block max-w-[21em]">ConsultingEdge is a Mumbai firm of accountants and lawyers. We handle advisory, compliance, audit, training and litigation support, so you can run the business.</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
