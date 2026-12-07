import { Link } from '@tanstack/react-router'
import { ArrowRight, Phone } from 'lucide-react'
import { firm } from '~/content/site'

export function ContactBand() {
  return (
    <section className="navy-band text-white/75">
      <div className="container-x flex flex-col items-start justify-between gap-8 py-20 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="text-[34px] !text-white md:text-[42px]">Let&apos;s talk about your matter</h2>
          <p className="mt-4 text-[17.5px]">
            Visit us at {firm.addressLines.slice(0, 2).join(', ')}, call {firm.phone}, or send a message and we will get back to you.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/contact" className="btn-gold">
            Send a message <ArrowRight />
          </Link>
          <a href={`tel:${firm.phoneIntl}`} className="btn-ghost-light">
            <Phone /> Call the office
          </a>
        </div>
      </div>
    </section>
  )
}
