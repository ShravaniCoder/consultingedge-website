import { Link } from 'react-router-dom'
import LensHero from '@/components/LensHero'
import PracticeStage from '@/components/PracticeStage'
import FrameImage from '@/components/FrameImage'
import Button from '@/components/Button'
import ScrubText from '@/components/ScrubText'
import Testimonials from '@/components/Testimonials'
import PublicationCard from '@/components/PublicationCard'
import ClientShowcase from '@/components/ClientShowcase'
import Reveal from '@/components/Reveal'
import { partners } from '@/data/people'
import { publications } from '@/data/publications'

const featured = ['gst-audit-2018-19', 'budget-2020-21', 'gst-directors-remuneration']

export default function Home() {
  return (
    <>
      <LensHero />

      <section className="section" aria-labelledby="practices">
        <div className="wrap">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6 lg:mb-20">
            <h2 id="practices" className="h-section">Four practices, one team</h2>
            <Link to="/services/" className="link font-medium text-brand">All 16 services</Link>
          </div>
          <PracticeStage />
        </div>
      </section>

      <section className="bg-silver py-5 sm:py-10 lg:py-20">
        <div className="wrap grid lg:grid-cols-2 lg:gap-x-10">
        <FrameImage name="consultation" alt="Two professionals discussing work across a meeting table" accent sizes="(min-width: 1024px) 50vw, 100vw" position="55% 50%" className="aspect-[4/3] lg:aspect-auto lg:min-h-[46rem]" />
        <div className="flex flex-col justify-center py-14 lg:py-10 lg:pl-10">
          <ScrubText as="h2" className="text-[clamp(1.7rem,2.7vw,2.6rem)] !leading-[1.18]">
            India keeps making it easier to do business, yet every change in the rules brings new questions. We consider each query carefully, and treat every client equally, whatever their size.
          </ScrubText>
          <p className="mt-8 max-w-lg text-steel">Our Gujarati business roots, and a team drawn from many cultures, help us adapt to companies of very different kinds.</p>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-6">
            {partners.map((p) => (
              <li key={p.name} className="flex items-center gap-4">
                <img src={p.image} alt="" width="880" height="1144" loading="lazy" className="h-24 w-20 shrink-0 rounded-2xl bg-line object-cover object-top" />
                <span><span className="block font-semibold text-ink">{p.name}</span><span className="block text-steel">{p.role}</span></span>
              </li>
            ))}
          </ul>
          <div className="mt-10"><Button to="/about-us/">About the firm</Button></div>
        </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="mb-10 text-xl text-steel lg:mb-12">What our clients say</h2>
          <Testimonials />
        </div>
      </section>

      <ClientShowcase />

      <section className="section">
        <div className="wrap">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <h2 className="h-section">From our publications</h2>
            <Link to="/publications/" className="link font-medium text-brand">All {publications.length} publications</Link>
          </div>
          <ul className="grid gap-4 md:grid-cols-3 lg:gap-5">
            {featured.map((slug, i) => (
              <li key={slug}><Reveal delay={i * 0.08} className="h-full"><PublicationCard item={publications.find((p) => p.slug === slug)} /></Reveal></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
