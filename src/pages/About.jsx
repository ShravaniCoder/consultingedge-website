import Headline from '@/components/Headline'
import FrameImage from '@/components/FrameImage'
import ScrubText from '@/components/ScrubText'
import PartnerPanels from '@/components/PartnerPanels'
import { aims, partners } from '@/data/people'

export default function About() {
  return (
    <>
      <section className="wrap pt-26 lg:pt-32">
        <Headline lines={['One goal since 2012: to be', 'India’s most innovative', 'consulting firm']} />
      </section>
      <section className="wrap mt-6 grid lg:mt-10 lg:grid-cols-12 lg:gap-x-10">
        <FrameImage name="gateway-rain" alt="The Gateway of India reflected in rainwater" accent priority sizes="(min-width: 1024px) 56vw, 100vw" position="50% 22%" className="aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:h-[31rem]" />
        <div className="space-y-4 pt-6 text-steel lg:col-span-5 lg:self-center lg:pt-0 lg:pl-6">
          <p className="text-[clamp(1.2rem,1.6vw,1.5rem)] leading-snug tracking-[-0.01em] text-ink">We approach each client with a fresh perspective, and produce solutions made for them alone.</p>
          <p>We have grown since then, yet at the core we are still the same firm. Two things have had our attention throughout: growing the team, and the quality of what we deliver.</p>
          <p>Year after year, ConsultingEdge has earned the trust of its clients. New high-profile clients have joined, and we keep developing the skilled people and the technology that let us deliver quality results time and again.</p>
        </div>
      </section>

      <section className="on-ink mt-11 lg:mt-18" aria-labelledby="mission">
        <div className="wrap grid gap-8 py-11 lg:grid-cols-12 lg:gap-x-10 lg:py-18">
          <div className="lg:col-span-7">
            <h2 id="mission" className="mb-4 text-xl">Our vision and mission</h2>
            <ScrubText className="text-[clamp(1.4rem,2.5vw,2.35rem)] leading-[1.28] tracking-[-0.015em]">
              To deliver the highest standards of timely professional services, and to stay on the edge of innovation, interpretation, compliance and training for all our stakeholders.
            </ScrubText>
          </div>
          <FrameImage name="glass-office" alt="Glass-walled meeting rooms along a modern office corridor" sizes="(min-width: 1024px) 36vw, 100vw" className="aspect-[4/3] lg:col-span-4 lg:col-start-9 lg:aspect-auto" />
          <dl className="grid gap-6 md:grid-cols-3 lg:col-span-12 lg:mt-4 lg:gap-x-10">
            {aims.map((aim) => (
              <div key={aim.title} className="border-t border-white/30 pt-4">
                <dt className="h-item font-medium">{aim.title}</dt>
                <dd className="mt-2 text-white/85">{aim.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="partners">
        <div className="wrap">
          <h2 id="partners" className="h-section">The partners</h2>
          <div className="mt-7 lg:mt-9"><PartnerPanels partners={partners} /></div>
        </div>
      </section>
    </>
  )
}
