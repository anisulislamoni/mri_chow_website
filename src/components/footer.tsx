import { Link } from '@tanstack/react-router'
import { Mail, MapPin, Phone } from 'lucide-react'
import { firm, practiceAreas } from '~/content/site'
import { Logo } from './logo'

export function Footer() {
  return (
    <footer className="navy-band text-white/70">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed">
            Legal counsel in U.S. immigration, Bangladesh law and global visas — for clients in Bangladesh and around the world.
          </p>
        </div>
        <div>
          <h2 className="mb-4 font-sans text-[13px] font-semibold tracking-[0.16em] text-gold uppercase">Practice areas</h2>
          <ul className="grid gap-2.5 text-[15px]">
            {practiceAreas.map((a) => (
              <li key={a.slug}>
                <Link to="/practice-areas/$slug" params={{ slug: a.slug }} className="hover:text-white">
                  {a.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/about" className="hover:text-white">
                About the firm
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="mb-4 font-sans text-[13px] font-semibold tracking-[0.16em] text-gold uppercase">Office</h2>
          <address className="grid gap-3 text-[15px] not-italic">
            <a href={firm.mapUrl} target="_blank" rel="noreferrer" className="flex gap-3 hover:text-white">
              <MapPin size={18} className="mt-1 shrink-0 text-gold" />
              <span>{firm.addressLines.join(', ')}</span>
            </a>
            <a href={`tel:${firm.phoneIntl}`} className="flex items-center gap-3 hover:text-white">
              <Phone size={18} className="shrink-0 text-gold" /> {firm.phone}
            </a>
            {firm.email && (
              <a href={`mailto:${firm.email}`} className="flex items-center gap-3 hover:text-white">
                <Mail size={18} className="shrink-0 text-gold" /> {firm.email}
              </a>
            )}
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-[13px] text-white/50 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {firm.name}. Information on this website is general and is not legal advice.
          </p>
          <div className="flex gap-5">
            <Link to="/disclaimer" className="hover:text-white">
              Disclaimer
            </Link>
            <Link to="/privacy" className="hover:text-white">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
