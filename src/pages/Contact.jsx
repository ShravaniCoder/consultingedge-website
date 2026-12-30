import Mail from 'lucide-react/icons/mail'
import MapPin from 'lucide-react/icons/map-pin'
import Phone from 'lucide-react/icons/phone'
import Headline from '@/components/Headline'
import ContactForm from '@/components/ContactForm'
import { company } from '@/data/company'

const row = 'flex min-h-14 items-center gap-4 text-lg font-medium'
const dot = 'grid size-11 shrink-0 place-items-center rounded-full bg-white/12'

export default function Contact() {
  return (
    <>
      {/* The form card straddles the ink field and the page below it. */}
      <section className="on-ink relative">
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[45%] bg-ivory lg:h-40" />
        <div className="wrap relative grid gap-12 pt-32 lg:grid-cols-12 lg:gap-x-10 lg:pt-44">
          <div className="lg:col-span-5 lg:pb-56">
            <Headline lines={['Tell us what', 'you need', 'help with']} className="lg:!text-[clamp(3rem,5.4vw,5.6rem)]" />
            <ul className="mt-10 grid gap-2 lg:mt-14">
              <li><a href={company.phoneHref} className={`${row} hover:underline hover:underline-offset-4`}><span className={dot}><Phone size={18} aria-hidden="true" /></span>{company.phone}</a></li>
              <li><a href={`mailto:${company.email}`} className={`${row} hover:underline hover:underline-offset-4`}><span className={dot}><Mail size={18} aria-hidden="true" /></span>{company.email}</a></li>
            </ul>
          </div>
          <div className="rounded-3xl bg-white p-6 text-charcoal shadow-[0_40px_80px_-40px_rgb(51_55_60/0.45)] sm:p-10 lg:col-span-6 lg:col-start-7 lg:p-14">
            <ContactForm />
          </div>
        </div>
      </section>

      <section aria-labelledby="visit" className="wrap grid py-24 lg:grid-cols-12 lg:gap-x-10 lg:py-36">
        <div className="flex flex-col justify-end pb-12 lg:col-span-5 lg:pb-4">
          <h2 id="visit" className="h-section">Visit our Mumbai office</h2>
          <address className="lead mt-8 text-steel not-italic">{company.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
          <p className="mt-6"><a href={company.mapLink} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2.5 font-medium text-brand"><MapPin size={19} aria-hidden="true" /><span className="link">Get directions</span></a></p>
        </div>
        <div className="frame lg:col-span-7">
          <iframe src={company.mapEmbed} title="Map showing Avior Corporate Park, Mulund West, Mumbai" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[26rem] w-full border-0 lg:h-[36rem]" />
        </div>
      </section>
    </>
  )
}
