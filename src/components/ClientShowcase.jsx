import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView } from 'framer-motion'
import { useCalm } from '@/hooks/useCalm'
import Pause from 'lucide-react/icons/pause'
import Play from 'lucide-react/icons/play'
import { clients } from '@/data/people'

const ease = [0.2, 0.8, 0.2, 1]
const HOLD = 3200 // matches .ring-time in index.css
const ring = 'M81.65 19.43A44 44 0 1 0 81.65 80.57'
const rows = [clients.slice(0, 7), clients.slice(7, 13), clients.slice(13)]
const logo = (c) => ({ src: `/images/clients/${c.logo}.webp`, width: c.width, height: c.height })

/** One bar of the E: a moving track of logos that slows to a stop under the pointer. */
function Track({ items, back, stopped, active, onPick, className }) {
  const track = useRef(null)
  const [held, setHeld] = useState(false)

  useEffect(() => {
    const motionTrack = track.current.getAnimations?.()[0]
    if (!motionTrack) return
    const control = animate(motionTrack.playbackRate, stopped || held ? 0 : 1, { duration: 0.6, onUpdate: (v) => { motionTrack.playbackRate = v } })
    return () => control.stop()
  }, [stopped, held])

  return (
    <motion.div
      className={`overflow-hidden bg-white ${className}`}
      variants={{ shut: { clipPath: 'inset(0% 100% 0% 0%)' }, open: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.2, ease } } }}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
    >
      <div ref={track} className={`track ${back ? 'track-back' : ''}`}>
        {[0, 1, 2].map((copy) => (
          <ul key={copy} aria-hidden={copy > 0 || undefined} className="flex shrink-0 motion-reduce:shrink motion-reduce:flex-wrap">
            {items.map((c) => (
              <li
                key={c.name}
                onPointerEnter={(e) => e.pointerType === 'mouse' && onPick(c)}
                onClick={() => onPick(c)}
                className="flex w-52 shrink-0 flex-col items-center justify-center gap-2.5 px-5 py-4 text-center lg:w-64"
              >
                <img {...logo(c)} alt="" loading="lazy" className={`h-12 w-auto max-w-40 object-contain transition-transform duration-500 ease-arc lg:h-14 ${active === c ? 'scale-112' : ''}`} />
                <span className={`text-[0.9375rem] leading-tight font-medium transition-colors duration-300 ${active === c ? 'text-brand' : 'text-ink'}`}>{c.name}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </motion.div>
  )
}

/**
 * The CE mark at work. The C is a timer around the client in the spotlight; the three bars of
 * the E carry every client past. Pointing at a logo, or tapping it, brings it into the C.
 */
export default function ClientShowcase() {
  const root = useRef(null)
  const inView = useInView(root, { amount: 0.25 })
  const seen = useInView(root, { amount: 0.25, once: true })
  const reduced = useCalm()
  const [active, setActive] = useState(clients[0])
  const [paused, setPaused] = useState(false)
  const running = inView && !paused && !reduced

  // Restarts on every change, so a client the visitor picks also gets its full turn.
  useEffect(() => {
    if (!running) return
    const id = setTimeout(() => setActive((c) => clients[(clients.indexOf(c) + 1) % clients.length]), HOLD)
    return () => clearTimeout(id)
  }, [running, active])

  return (
    <section ref={root} aria-labelledby="clients" className="on-ink overflow-hidden py-20 lg:py-28">
      <div className="wrap mb-12 flex items-end justify-between gap-6 lg:mb-16">
        <h2 id="clients" className="h-section">Clients we have worked with</h2>
        <button type="button" onClick={() => setPaused((v) => !v)} aria-label={paused ? 'Play client logos' : 'Pause client logos'} className="grid size-12 shrink-0 place-items-center rounded-full bg-white/12 transition-colors duration-300 hover:bg-white hover:text-ink motion-reduce:hidden">
          {paused ? <Play size={19} aria-hidden="true" /> : <Pause size={19} aria-hidden="true" />}
        </button>
      </div>

      <motion.div initial="shut" animate={seen ? 'open' : undefined} className="items-center gap-10 lg:flex lg:pl-[clamp(1.25rem,4vw,4rem)] 2xl:pl-[max(4rem,calc(50vw-42rem))]">
        <div aria-hidden="true" className="relative mx-auto mb-12 aspect-square w-[min(82vw,22rem)] shrink-0 lg:mx-0 lg:mb-0 lg:w-[clamp(20rem,31vw,30rem)]">
          <svg viewBox="0 0 100 100" fill="none" strokeWidth="9" className="absolute inset-0 size-full">
            <path d={ring} className="stroke-white/15" />
            <path key={`${active.logo}-${running}`} d={ring} pathLength="1" className={`stroke-brand ${running ? 'ring-time' : ''}`} />
          </svg>
          <div className="absolute inset-[13%] overflow-hidden rounded-full bg-white">
            <AnimatePresence initial={false}>
              <motion.div
                key={active.logo}
                className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-[12%] text-center"
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.6, ease }}
              >
                <img {...logo(active)} alt="" className="h-20 w-full object-contain lg:h-24" />
                <span className="text-lg leading-tight font-semibold text-ink lg:text-xl">{active.name}</span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <motion.div className="relative min-w-0 flex-1" variants={{ open: { transition: { staggerChildren: 0.14 } } }}>
          <motion.span aria-hidden="true" className="absolute inset-y-0 left-0 z-10 w-5 origin-top bg-white lg:w-10" variants={{ shut: { scaleY: 0 }, open: { scaleY: 1, transition: { duration: 0.7, ease } } }} />
          <div className="grid gap-5 pl-5 lg:gap-7 lg:pl-10">
            {rows.map((items, i) => (
              <Track key={i} items={items} back={i === 1} stopped={paused || !inView} active={active} onPick={setActive} className={`motion-safe:h-32 motion-safe:lg:h-36 ${i === 1 ? 'mr-[9vw]' : ''}`} />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
