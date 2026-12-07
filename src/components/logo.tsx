import { Link } from '@tanstack/react-router'
import { firm } from '~/content/site'

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label={`${firm.name} — home`}>
      <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-gold/40 bg-navy font-serif text-[22px] font-bold text-[#dfc493] shadow-[inset_0_0_0_3px_#11253d]">
        M
      </span>
      <span className="leading-tight">
        <span className={`block font-serif text-[17.5px] font-semibold tracking-tight ${light ? 'text-white' : 'text-ink'}`}>{firm.name}</span>
        <span className={`block text-[12.5px] tracking-wide ${light ? 'text-white/60' : 'text-muted'}`}>{firm.tagline}</span>
      </span>
    </Link>
  )
}
