import ArrowDown from 'lucide-react/icons/arrow-down'
import Headline from '@/components/Headline'
import FrameImage from '@/components/FrameImage'
import Reveal from '@/components/Reveal'
import ServiceCard from '@/components/ServiceCard'
import { practices, servicesIn } from '@/data/services'

/** Where each practice photograph sits among its cards on the four-column grid. */
const tiles = {
  tax: { className: 'lg:order-first' },
  audit: { className: 'sm:col-span-2 lg:row-span-2 lg:col-start-3 lg:row-start-1' },
  'cross-border': { className: 'lg:order-last' },
  business: { className: 'sm:col-span-2 lg:order-first' },
}

export default function Services() {
  return (
    <>
      <section className="wrap grid pt-32 lg:min-h-[min(52rem,100svh)] lg:grid-cols-12 lg:gap-x-10 lg:pt-28">
        <div className="flex flex-col justify-end pb-12 lg:col-span-7 lg:pt-12 lg:pb-8">
          <Headline lines={['Sixteen services,', 'from first registration', 'to final appeal']} className="lg:!text-[clamp(3rem,4.9vw,5rem)]" />
          <nav aria-label="Practices" className="mt-10 lg:mt-14">
            <ul className="flex flex-wrap gap-2.5">
              {practices.map((p) => (
                <li key={p.id}>
                  <a href={`#${p.id}`} className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-ink/25 px-5 font-medium text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-white">
                    {p.title}<ArrowDown size={17} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <FrameImage name="glass-rise" alt="Glass office buildings reflecting the clouds" accent priority sizes="(min-width: 1024px) 42vw, 100vw" position="50% 70%" className="aspect-[5/4] lg:col-span-5 lg:aspect-auto" />
      </section>

      {practices.map((practice, index) => {
        const tile = tiles[practice.id]
        return (
          <section key={practice.id} id={practice.id} aria-labelledby={`${practice.id}-title`} className={`scroll-mt-0 py-20 lg:py-28 ${index === 0 ? 'lg:pt-36' : ''}`}>
            <div className="wrap">
              <div className="mb-10 grid items-end gap-4 lg:mb-14 lg:grid-cols-2 lg:gap-10">
                <h2 id={`${practice.id}-title`} className="h-section">{practice.title}</h2>
                <p className="lead max-w-md text-steel lg:justify-self-end">{practice.text}</p>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
                {servicesIn(practice.id).map((s, i) => (
                  <li key={s.slug}><Reveal delay={(i % 4) * 0.06} className="h-full"><ServiceCard service={s} /></Reveal></li>
                ))}
                <li className={tile.className}>
                  <FrameImage name={practice.image} alt={practice.alt} sizes="(min-width: 1024px) 48vw, 100vw" className="h-full min-h-72" />
                </li>
              </ul>
            </div>
          </section>
        )
      })}
    </>
  )
}
