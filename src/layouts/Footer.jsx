import { Link, useLocation } from 'react-router-dom'
import EImage from '@/components/EImage'
import Logo from '@/components/Logo'
import Button from '@/components/Button'
import SocialIcon from '@/components/SocialIcon'
import { company, navigation } from '@/data/company'
import { practices } from '@/data/services'

const linkClass = 'inline-block py-1.5 text-steel hover:text-brand hover:underline hover:underline-offset-4'

export default function Footer() {
  const onContact = useLocation().pathname.startsWith('/contact')
  return (
    <footer>
      {!onContact && (
        <div className="on-ink grid lg:grid-cols-2">
          <div className="flex flex-col justify-center px-[clamp(1.25rem,4vw,4rem)] py-10 lg:py-16 2xl:pl-[max(4rem,calc(50vw-42rem))]">
            <h2 className="h-section max-w-xl">Have a tax, audit or compliance question?</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/contact/">Write to us</Button>
              <Button href={company.phoneHref} variant="line" icon={null}>Call {company.phone}</Button>
            </div>
          </div>
          <EImage name="facade" sizes="(min-width: 1024px) 50vw, 100vw" className="mb-10 ml-5 aspect-[16/9] lg:my-10 lg:ml-0 lg:aspect-auto lg:min-h-[20rem]" />
        </div>
      )}
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-7 pt-10 pb-6 lg:gap-x-12 lg:pt-14 lg:pb-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,2fr)_minmax(0,3fr)_minmax(0,3fr)]">
        <div className="max-lg:col-span-2">
          <Logo />
          <p className="mt-4 max-w-xs text-steel">Tax, audit, compliance, training and litigation support from Mumbai, since {company.founded}.</p>
          <ul className="mt-4 flex gap-2">
            {company.social.map((s) => (
              <li key={s.id}>
                <a href={s.href} aria-label={s.label} target="_blank" rel="noopener" className="grid size-11 place-items-center rounded-full bg-silver text-ink transition-colors duration-300 hover:bg-brand hover:text-white"><SocialIcon id={s.id} /></a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-lg tracking-normal">Pages</h2>
          <ul className="mt-1.5">{navigation.map((n) => <li key={n.to}><Link to={n.to} className={linkClass}>{n.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Practices">
          <h2 className="text-lg tracking-normal">Practices</h2>
          <ul className="mt-1.5">{practices.map((p) => <li key={p.id}><Link to={`/services/#${p.id}`} className={linkClass}>{p.title}</Link></li>)}</ul>
        </nav>
        <div className="max-lg:col-span-2">
          <h2 className="text-lg tracking-normal">Mumbai office</h2>
          <address className="mt-2.5 text-steel not-italic">
            {company.address.lines.map((l) => <span key={l} className="block">{l}</span>)}
            <a href={company.phoneHref} className="mt-1.5 block py-1 font-medium text-ink hover:text-brand">{company.phone}</a>
            <a href={`mailto:${company.email}`} className="block py-1 font-medium text-ink hover:text-brand">{company.email}</a>
          </address>
        </div>
      </div>
      <div className="wrap pb-5 text-base text-steel">© {new Date().getFullYear()} {company.name}</div>
    </footer>
  )
}
