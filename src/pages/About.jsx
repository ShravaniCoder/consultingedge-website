import Headline from '@/components/Headline'
import FrameImage from '@/components/FrameImage'
import ScrubText from '@/components/ScrubText'
import PartnerPanels from '@/components/PartnerPanels'
import { aims, partners } from '@/data/people'

export default function About() {
  return (
    <>
      <section className="wrap pt-32 lg:pt-44">
        <Headline lines={['One goal since 2012: to be', 'India’s most innovative', 'consulting firm']} className="lg:!text-[clamp(3rem,5.6vw,5.6rem)]" />
      </section>
      <section className="wrap mt-12 grid lg:mt-20 lg:grid-cols-12 lg:gap-x-10">
        <FrameImage name="gateway-rain" alt="The Gateway of India reflected in rainwater" accent priority sizes="(min-width: 1024px) 56vw, 100vw" position="50% 22%" className="aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:h-[42rem]" />
        <div className="space-y-5 pt-12 text-steel lg:col-span-5 lg:self-end lg:pt-0 lg:pl-6">
          <p className="text-[clamp(1.4rem,2vw,1.9rem)] leading-tight tracking-[-0.025em] text-ink">We approach each client with a fresh perspective, and produce solutions made for them alone.</p>
          <p>We have grown since then, yet at the core we are still the same firm. Two things have had our attention throughout: growing the team, and the quality of what we deliver.</p>
          <p>Year after year, ConsultingEdge has earned the trust of its clients. New high-profile clients have joined, and we keep developing the skilled people and the technology that let us deliver quality results time and again.</p>
        </div>
      </section>

      <section className="on-ink mt-20 lg:mt-32" aria-labelledby="mission">
        <div className="wrap grid gap-14 py-24 lg:grid-cols-12 lg:gap-x-10 lg:py-36">
          <div className="lg:col-span-7">
            <h2 id="mission" className="mb-8 text-xl">Our vision and mission</h2>
            <ScrubText className="text-[clamp(1.8rem,3.5vw,3.4rem)] leading-[1.12] tracking-[-0.035em]">
              To deliver the highest standards of timely professional services, and to stay on the edge of innovation, interpretation, compliance and training for all our stakeholders.
            </ScrubText>
          </div>
          <FrameImage name="glass-office" alt="Glass-walled meeting rooms along a modern office corridor" sizes="(min-width: 1024px) 36vw, 100vw" className="aspect-[4/3] lg:col-span-4 lg:col-start-9 lg:aspect-auto" />
          <dl className="grid gap-10 md:grid-cols-3 lg:col-span-12 lg:mt-12 lg:gap-x-10">
            {aims.map((aim) => (
              <div key={aim.title} className="border-t border-white/30 pt-6">
                <dt className="h-item font-medium tracking-[-0.03em]">{aim.title}</dt>
                <dd className="mt-3 text-white/85">{aim.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="partners">
        <div className="wrap">
          <h2 id="partners" className="h-section">The partners</h2>
          <div className="mt-12 lg:mt-16"><PartnerPanels partners={partners} /></div>
        </div>
      </section>
    </>
  )
}
