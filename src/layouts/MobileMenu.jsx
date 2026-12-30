import { useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Mail from 'lucide-react/icons/mail'
import Phone from 'lucide-react/icons/phone'
import { company, navigation } from '@/data/company'

const ease = [0.22, 0.8, 0.2, 1]

export default function MobileMenu({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          data-lenis-prevent
          className="fixed inset-x-0 top-0 bottom-0 pt-20 z-40 flex flex-col justify-between overflow-y-auto on-ink lg:hidden"
          initial={{ clipPath: 'circle(0% at 100% 0%)' }}
          animate={{ clipPath: 'circle(150% at 100% 0%)' }}
          exit={{ clipPath: 'circle(0% at 100% 0%)' }}
          transition={{ duration: 0.65, ease }}
        >
          <nav aria-label="Mobile" className="wrap pt-6">
            <ul>
              {navigation.map((item, i) => (
                <motion.li key={item.to} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 + i * 0.05, duration: 0.5, ease }} className="border-b border-white/20">
                  <NavLink to={item.to} end={item.to === '/'} onClick={onClose} className="block py-4 text-4xl font-medium tracking-[-0.02em] aria-[current=page]:underline aria-[current=page]:decoration-brand aria-[current=page]:decoration-4 aria-[current=page]:underline-offset-8">
                    {item.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
          </nav>
          <div className="wrap grid gap-1 py-8 text-lg font-medium">
            <a href={company.phoneHref} className="flex min-h-11 items-center gap-3"><Phone size={20} aria-hidden="true" />{company.phone}</a>
            <a href={`mailto:${company.email}`} className="flex min-h-11 items-center gap-3"><Mail size={20} aria-hidden="true" />{company.email}</a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
