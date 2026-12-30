import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import ArrowRight from 'lucide-react/icons/arrow-right'
import FrameImage from './FrameImage'
import { practices, servicesIn, servicePath } from '@/data/services'
import { photo } from '@/utils/images'

/** Practices scroll past a fixed photograph, which changes to match each one. */
export default function PracticeStage() {
  const [active, setActive] = useState(0)
  // Images behind a closed clip never count as visible, so load them once the section is near.
  const [near, setNear] = useState(false)
  return (
    <motion.div className="grid lg:grid-cols-12 lg:gap-x-10" onViewportEnter={() => setNear(true)} viewport={{ once: true, margin: '600px 0px' }}>
      <div className="hidden lg:col-span-5 lg:block">
        <div className="frame sticky top-24 h-[calc(100svh-7.5rem)] max-h-[46rem] bg-ink" aria-hidden="true">
          {practices.map((p, i) => (
            <img
              key={p.id}
              {...photo(p.image, '40vw')}
              alt=""
              loading={near ? 'eager' : 'lazy'}
              className="absolute inset-0 size-full object-cover transition-[clip-path] duration-[1100ms] ease-arc"
              style={{ clipPath: `inset(${i <= active ? 0 : 100}% 0 0 0)` }}
            />
          ))}
          <div className="h-item absolute bottom-0 left-0 bg-ivory pt-4 pr-7 pb-1 font-semibold text-ink">{practices[active].title}</div>
        </div>
      </div>
      <ol className="lg:col-span-6 lg:col-start-7">
        {practices.map((p, i) => (
          <motion.li
            key={p.id}
            onViewportEnter={() => setActive(i)}
            viewport={{ margin: '-50% 0px -50% 0px' }}
            className="flex flex-col justify-center pb-16 last:pb-0 lg:min-h-[78svh] lg:py-12 lg:last:pb-12"
          >
            <FrameImage name={p.image} alt={p.alt} sizes="100vw" className="mb-7 aspect-[4/3] lg:hidden" />
            <h3 className="text-[clamp(2rem,3.6vw,3.5rem)] leading-none tracking-[-0.03em]">{p.title}</h3>
            <p className="lead mt-4 max-w-lg text-steel">{p.text}</p>
            <ul className="mt-8 border-t border-line">
              {servicesIn(p.id).map((s) => (
                <li key={s.slug} className="border-b border-line">
                  <Link to={servicePath(s.slug)} className="group flex min-h-14 items-center justify-between gap-4 py-2 text-lg font-medium text-ink transition-[padding,color] duration-500 ease-arc hover:pl-3 hover:text-brand">
                    {s.title}
                    <ArrowRight size={19} aria-hidden="true" className="shrink-0 text-brand" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.li>
        ))}
      </ol>
    </motion.div>
  )
}
