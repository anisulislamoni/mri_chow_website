import { Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { firm } from '~/content/site'
import { Logo } from './logo'

const nav = [
  { to: '/practice-areas', label: 'Practice areas' },
  { to: '/about', label: 'About the firm' },
  { to: '/contact', label: 'Contact' },
] as const

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header className={`sticky top-0 z-40 border-b bg-paper/90 backdrop-blur transition-shadow ${scrolled ? 'border-line shadow-[0_4px_20px_rgba(17,37,61,0.06)]' : 'border-transparent'}`}>
      <div className="container-x flex h-[76px] items-center justify-between gap-6">
        <Logo />
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="text-[15px] font-medium text-ink/80 transition-colors hover:text-ink" activeProps={{ className: '!text-ink underline decoration-gold decoration-2 underline-offset-[10px]' }}>
              {n.label}
            </Link>
          ))}
          <a href={`tel:${firm.phoneIntl}`} className="flex items-center gap-2 text-[15px] font-semibold text-ink">
            <Phone size={16} className="text-gold-deep" /> {firm.phone}
          </a>
          <Link to="/contact" className="btn-navy !py-2.5">
            Book a consultation
          </Link>
        </nav>
        <button className="grid size-11 place-items-center rounded-full text-ink lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-line bg-paper lg:hidden" aria-label="Main">
          <div className="container-x grid gap-1 py-4">
            {nav.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="rounded-lg px-2 py-3 text-[16px] font-medium text-ink">
                {n.label}
              </Link>
            ))}
            <a href={`tel:${firm.phoneIntl}`} className="flex items-center gap-2 rounded-lg px-2 py-3 font-semibold text-ink">
              <Phone size={16} className="text-gold-deep" /> {firm.phone}
            </a>
            <Link to="/contact" onClick={() => setOpen(false)} className="btn-navy mt-2">
              Book a consultation
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
