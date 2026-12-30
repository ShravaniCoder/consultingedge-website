import Mail from 'lucide-react/icons/mail'
import MapPin from 'lucide-react/icons/map-pin'
import Phone from 'lucide-react/icons/phone'
import Headline from '@/components/Headline'
import ContactForm from '@/components/ContactForm'
import { company } from '@/data/company'

const row = 'flex min-h-11 items-center gap-3 font-medium'
const dot = 'grid size-10 shrink-0 place-items-center rounded-full bg-white/12'

export default function Contact() {
  return (
    <>
      {/* The form card straddles the ink field and the page below it. */}
      <section className="on-ink relative">
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-ivory lg:h-16" />
        <div className="wrap relative grid gap-6 pt-26 lg:grid-cols-12 lg:gap-x-10 lg:pt-32">
          <div className="lg:col-span-5 lg:pb-28">
            <Headline lines={['Tell us what you', 'need help with']} />
            <ul className="mt-4 grid gap-1 lg:mt-7">
              <li><a href={company.phoneHref} className={`${row} hover:underline hover:underline-offset-4`}><span className={dot}><Phone size={18} aria-hidden="true" /></span>{company.phone}</a></li>
              <li><a href={`mailto:${company.email}`} className={`${row} hover:underline hover:underline-offset-4`}><span className={dot}><Mail size={18} aria-hidden="true" /></span>{company.email}</a></li>
            </ul>
          </div>
          <div className="rounded-3xl bg-white p-5 text-charcoal shadow-[0_40px_80px_-40px_rgb(51_55_60/0.45)] sm:p-8 lg:col-span-6 lg:col-start-7">
            <ContactForm />
          </div>
        </div>
      </section>

      <section aria-labelledby="visit" className="wrap grid gap-6 pt-10 pb-4 lg:grid-cols-12 lg:gap-x-10 lg:pt-16 lg:pb-8">
        <div className="flex flex-col justify-center lg:col-span-5">
          <h2 id="visit" className="h-section">Visit our Mumbai office</h2>
          <address className="mt-4 text-steel not-italic">{company.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
          <p className="mt-2"><a href={company.mapLink} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2.5 font-medium text-brand"><MapPin size={19} aria-hidden="true" /><span className="link">Get directions</span></a></p>
        </div>
        <div className="frame lg:col-span-7">
          <iframe src={company.mapEmbed} title="Map showing Avior Corporate Park, Mulund West, Mumbai" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-64 w-full border-0 lg:h-96" />
        </div>
      </section>
    </>
  )
}
