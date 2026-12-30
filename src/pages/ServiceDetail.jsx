import { Link, useParams } from 'react-router-dom'
import ArrowRight from 'lucide-react/icons/arrow-right'
import Check from 'lucide-react/icons/check'
import ChevronRight from 'lucide-react/icons/chevron-right'
import Headline from '@/components/Headline'
import FrameImage from '@/components/FrameImage'
import Button from '@/components/Button'
import PublicationCard from '@/components/PublicationCard'
import Reveal from '@/components/Reveal'
import NotFound from './NotFound'
import { getService, practices, services, servicesIn, servicePath } from '@/data/services'
import { publications } from '@/data/publications'
import { company } from '@/data/company'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = getService(slug)
  if (!service) return <NotFound />

  const practice = practices.find((p) => p.id === service.practice)
  const related = servicesIn(practice.id).filter((s) => s.slug !== slug)
  const reading = service.publications.map((id) => publications.find((p) => p.slug === id))
  const next = services[(services.indexOf(service) + 1) % services.length]

  return (
    <article>
      <header className="on-ink">
        <div className="wrap grid pt-32 pb-5 sm:pb-10 lg:min-h-[min(46rem,88svh)] lg:grid-cols-12 lg:gap-x-10 lg:pt-28 lg:pb-12">
        <div className="flex flex-col justify-end pb-12 lg:col-span-7 lg:pb-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-white/80">
              <li><Link to="/services/" className="hover:text-white hover:underline hover:underline-offset-4">Services</Link></li>
              <li aria-hidden="true"><ChevronRight size={16} /></li>
              <li><Link to={`/services/#${practice.id}`} className="hover:text-white hover:underline hover:underline-offset-4">{practice.title}</Link></li>
            </ol>
          </nav>
          <Headline lines={[service.title]} className="mt-6 lg:!text-[clamp(3rem,5.4vw,5.6rem)]" />
          <p className="lead mt-6 max-w-xl text-white/85">{service.short}</p>
        </div>
        <FrameImage accent name={service.image} alt={service.alt} position={service.imagePosition} priority sizes="(min-width: 1024px) 42vw, 100vw" className="aspect-[4/3] lg:col-span-5 lg:aspect-auto" />
        </div>
      </header>

      <div className="wrap grid gap-16 py-20 lg:grid-cols-12 lg:gap-x-10 lg:py-32">
        <div className="lg:col-span-7">
          <p className="text-[clamp(1.45rem,2.3vw,2.2rem)] leading-[1.25] tracking-[-0.025em] text-ink">{service.body}</p>
          <h2 className="h-item mt-16">What we handle</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {service.covers.map((item) => (
              <li key={item} className="flex min-h-36 flex-col justify-between gap-6 rounded-2xl bg-silver p-6 text-lg leading-snug font-medium text-ink">
                <Check size={22} aria-hidden="true" className="text-brand" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <aside className="lg:col-span-4 lg:col-start-9">
          <div className="space-y-12 lg:sticky lg:top-28">
            <div className="on-ink rounded-3xl p-7 sm:p-9">
              <h2 className="h-item max-w-[11em]">Ask about {/^[A-Z]{2}/.test(service.title) ? service.title : service.title.toLowerCase()}</h2>
              <p className="mt-3 text-white/85">Tell us what you are dealing with, or call us on <a className="font-semibold whitespace-nowrap underline underline-offset-4" href={company.phoneHref}>{company.phone}</a>.</p>
              <div className="mt-7"><Button to={`/contact/?service=${service.slug}`}>Write to us</Button></div>
            </div>
            <nav aria-label={`More in ${practice.title}`}>
              <h2 className="text-lg tracking-normal">More in {practice.title.toLowerCase()}</h2>
              <ul className="mt-3 border-t border-line">
                {related.map((s) => (
                  <li key={s.slug} className="border-b border-line">
                    <Link to={servicePath(s.slug)} className="flex min-h-12 items-center justify-between gap-4 py-2 font-medium text-ink transition-[padding,color] duration-500 ease-arc hover:pl-2 hover:text-brand">
                      {s.title}
                      <ArrowRight size={17} aria-hidden="true" className="shrink-0 text-brand" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </aside>
      </div>

      {reading.length > 0 && (
        <section className="wrap pb-20 lg:pb-32">
          <h2 className="h-section mb-10">Related reading</h2>
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {reading.map((p, i) => <li key={p.slug}><Reveal delay={i * 0.08} className="h-full"><PublicationCard item={p} /></Reveal></li>)}
          </ul>
        </section>
      )}

      <Link to={servicePath(next.slug)} className="group block bg-silver text-ink">
        <div className="wrap flex items-center justify-between gap-8 py-14 lg:py-20">
          <span>
            <span className="block text-steel">Next service</span>
            <span className="h-section mt-2 block font-medium">{next.title}</span>
          </span>
          <span aria-hidden="true" className="grid size-16 shrink-0 place-items-center rounded-full bg-brand text-white transition-[background-color,scale] duration-500 ease-arc group-hover:scale-110 group-hover:bg-ink lg:size-28">
            <ArrowRight className="size-7 lg:size-11" strokeWidth={1.5} />
          </span>
        </div>
      </Link>
    </article>
  )
}
