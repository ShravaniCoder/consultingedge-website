import { useState } from 'react'
import { motion } from 'framer-motion'

const ease = [0.2, 0.8, 0.2, 1]

/**
 * The partners side by side. On wide screens one panel is open, showing the profile beside the
 * portrait; pointing at, tapping or tabbing to another opens that one. Narrower screens show
 * every profile in full. Sizes: --u is one closed panel, and an open one is 2.2 of them.
 */
export default function PartnerPanels({ partners }) {
  const [open, setOpen] = useState(0)
  const columns = partners.map((_, i) => (i === open ? '2.2fr' : '1fr')).join(' ')
  return (
    <div className="@container">
      {/* The row, not each panel, watches for the viewport: browsers report a fully clipped panel as off screen. */}
      <motion.ul initial="shut" whileInView="open" viewport={{ once: true, amount: 0.1 }} className="grid gap-8 sm:gap-6 lg:gap-2 lg:transition-[grid-template-columns] lg:duration-700 lg:ease-arc lg:[grid-template-columns:var(--columns)]" style={{ '--columns': columns, '--u': 'calc((100cqw - 1rem) / 4.2)' }}>
        {partners.map((p, i) => (
          <motion.li
            key={p.name}
            className="group relative min-w-0 overflow-hidden bg-ink sm:grid sm:grid-cols-2 lg:block lg:h-[34rem]"
            variants={{ shut: { clipPath: 'inset(100% 0% 0% 0%)' }, open: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1, delay: i * 0.12, ease } } }}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(i)}
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-linear-to-b from-silver to-line lg:absolute lg:inset-y-0 lg:left-0 lg:aspect-auto lg:w-(--u)">
              <img
                src={p.image}
                alt={`${p.name}, ${p.role.toLowerCase()}`}
                width="880"
                height="1144"
                loading="lazy"
                className="absolute inset-x-0 bottom-0 h-[94%] w-full object-cover object-top"
              />
              <div aria-hidden="true" className={`absolute inset-x-0 bottom-0 hidden bg-linear-to-t from-ink via-ink/75 to-transparent px-6 pt-24 pb-6 text-white transition-opacity duration-500 lg:block ${i === open ? 'opacity-0' : ''}`}>
                <p className="text-3xl leading-none font-semibold tracking-[-0.03em]">{p.name}</p>
                <p className="mt-2">{p.role}</p>
              </div>
            </div>
            <div className="on-ink flex flex-col justify-end p-6 sm:p-8 lg:absolute lg:inset-y-0 lg:left-(--u) lg:w-[calc(var(--u)*1.2)] lg:p-7 xl:p-9">
              <span aria-hidden="true" className={`mb-6 block h-1 w-16 origin-left bg-brand transition-transform duration-700 ease-arc ${i === open ? 'lg:delay-300' : 'lg:scale-x-0'}`} />
              <h3 className="text-[clamp(2.2rem,3.4vw,3.4rem)] leading-none tracking-[-0.035em]">{p.name}</h3>
              <p className="mt-3 text-lg leading-snug font-medium">{p.role}<br />{p.focus}</p>
              <p className="mt-5 text-base leading-relaxed text-white/85">{p.bio}</p>
            </div>
            <button type="button" aria-pressed={i === open} aria-label={`Show ${p.name}’s profile`} onFocus={() => setOpen(i)} onClick={() => setOpen(i)} className="absolute inset-0 hidden outline-offset-[-6px] lg:block" />
          </motion.li>
        ))}
      </motion.ul>
    </div>
  )
}
