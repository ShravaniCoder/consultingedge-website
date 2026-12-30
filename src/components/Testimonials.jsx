import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { testimonials } from '@/data/people'

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const tabs = useRef([])

  const onKeyDown = (event) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = (active + step + testimonials.length) % testimonials.length
    setActive(next)
    tabs.current[next].focus()
  }

  return (
    <div className="flex flex-col-reverse gap-12 lg:flex-col lg:gap-16">
      <div className="grid items-end">
        {testimonials.map((t, i) => (
          <blockquote
            key={t.name}
            role="tabpanel"
            id={`quote-${i}`}
            aria-labelledby={`quote-tab-${i}`}
            className={`col-start-1 row-start-1 self-start transition-[opacity,transform,visibility] duration-700 ease-arc ${i === active ? '' : 'invisible translate-y-6 opacity-0'}`}
          >
            <p className={`max-w-6xl tracking-[-0.02em] text-ink ${t.quote.length > 500 ? 'text-xl leading-normal lg:text-[1.75rem] lg:leading-[1.4]' : 'text-xl leading-normal sm:text-2xl lg:text-[2.3rem] lg:leading-[1.28]'}`}>“{t.quote}”</p>
          </blockquote>
        ))}
      </div>
      <div role="tablist" aria-label="Client testimonials" onKeyDown={onKeyDown} className="grid sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4">
        {testimonials.map((t, i) => (
          <button
            key={t.name}
            ref={(el) => { tabs.current[i] = el }}
            role="tab"
            id={`quote-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`quote-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`relative flex flex-col border-t border-ink/20 py-4 text-left transition-colors ${i === active ? 'text-brand' : 'text-ink hover:text-brand'}`}
          >
            {i === active && <motion.span layoutId="quote-marker" className="absolute inset-x-0 -top-px h-0.5 bg-brand" transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }} />}
            <span className="block text-lg font-semibold">{t.name}</span>
            <span className="block text-base leading-snug text-steel">{t.role}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
