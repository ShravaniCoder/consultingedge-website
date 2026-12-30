import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Menu from 'lucide-react/icons/menu'
import Phone from 'lucide-react/icons/phone'
import X from 'lucide-react/icons/x'
import Logo from '@/components/Logo'
import MobileMenu from './MobileMenu'
import { company, navigation } from '@/data/company'
import { useHeaderVisibility } from '@/hooks/useHeaderVisibility'

/** Always white, so the logo keeps its own two colours on every page. */
export default function Header() {
  const [open, setOpen] = useState(false)
  const { visible, atTop } = useHeaderVisibility()
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-[translate,background-color,color] duration-500 ease-arc focus-within:translate-y-0 ${visible || open ? '' : '-translate-y-full'} bg-white text-ink ${atTop && !open ? '' : 'shadow-[0_1px_0_var(--color-line)]'}`}>
        <div className="wrap flex h-20 items-center justify-between gap-4">
          <Link to="/" aria-label="ConsultingEdge home"><Logo /></Link>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-1 font-medium">
              {navigation.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) => `relative block px-3 py-2.5 transition-colors duration-300 after:absolute after:inset-x-3 after:bottom-1 after:h-0.75 after:origin-left after:bg-brand after:transition-transform after:duration-500 after:ease-arc hover:text-brand xl:px-4 xl:after:inset-x-4 ${isActive ? 'text-brand after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'}`}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <a href={company.phoneHref} className="btn btn-primary hidden !min-h-11 !gap-2.5 !px-4 whitespace-nowrap xl:!px-5 lg:inline-flex ">
            <Phone size={16} aria-hidden="true" />
            {company.phone}
          </a>
          <button type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((v) => !v)} className={`-mr-1 grid size-12 place-items-center rounded-full bg-ink text-white lg:hidden`}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  )
}
