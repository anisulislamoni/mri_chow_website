import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight, MapPin, Phone } from 'lucide-react'
import { assurances, firm, practiceAreas } from '~/content/site'
import { seo } from '~/components/seo'
import { PageHero } from '~/components/page-hero'
import { ContactBand } from '~/components/contact-band'

export const Route = createFileRoute('/about')({
  head: () => seo({ title: 'About the firm', description: `${firm.name}, ${firm.tagline}, Mohakhali, Dhaka: who we are and how we work.`, path: '/about' }),
  component: About,
})

function About() {
  return (
    <>
      <PageHero eyebrow="About the firm" title={firm.name}>
        {firm.tagline}, based in Mohakhali, Dhaka — advising clients in Bangladesh and Bangladeshis around the world.
      </PageHero>

      <section className="container-x grid gap-14 py-20 lg:grid-cols-[1.6fr_1fr]">
        <div className="max-w-2xl space-y-5 text-[17.5px] leading-relaxed">
          <h2 className="text-[32px]">Who we are</h2>
          <p>
            We are a law firm working across borders. From our office in Dhaka we handle matters under Bangladesh law, and we prepare and follow through U.S.
            immigration cases and visa applications for other countries.
          </p>
          <p>
            Our clients include families, students, professionals and businesses — many of them living abroad, with a matter at home that needs a trusted
            hand. We work with them in person, by phone, WhatsApp and email, and through a secure folder for their documents.
          </p>
          <h2 className="pt-6 text-[32px]">What we stand for</h2>
          <p>
            Good legal work starts with honest advice: what is possible, what it will cost and how long it is likely to take. We agree the scope and fees in
            writing, issue a receipt for every payment, and keep you informed until your matter is finished.
          </p>
          <div className="grid gap-x-10 gap-y-8 pt-4 sm:grid-cols-2">
            {assurances.map((a) => (
              <div key={a.title}>
                <span className="rule" />
                <h3 className="mt-4 text-[20px]">{a.title}</h3>
                <p className="mt-2 text-[15.5px]">{a.text}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="grid content-start gap-6">
          <div className="card p-7">
            <h2 className="text-[22px]">Visit the office</h2>
            <address className="mt-4 grid gap-3 text-[15.5px] not-italic">
              <span className="flex gap-3">
                <MapPin size={18} className="mt-1 shrink-0 text-gold-deep" />
                <span>
                  {firm.addressLines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </span>
              </span>
              <a href={`tel:${firm.phoneIntl}`} className="flex items-center gap-3 font-semibold text-ink">
                <Phone size={18} className="text-gold-deep" /> {firm.phone}
              </a>
            </address>
            {firm.hours && <p className="mt-4 text-[14.5px] text-muted">{firm.hours}</p>}
            <a href={firm.mapUrl} target="_blank" rel="noreferrer" className="btn-outline mt-6 w-full">
              Open in Google Maps
            </a>
          </div>
          <div className="card p-7">
            <h2 className="text-[22px]">Practice areas</h2>
            <ul className="mt-3 grid gap-2">
              {practiceAreas.map((a) => (
                <li key={a.slug}>
                  <Link to="/practice-areas/$slug" params={{ slug: a.slug }} className="link inline-flex items-center gap-1 text-[15.5px]">
                    {a.name} <ArrowRight size={14} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>
      <ContactBand />
    </>
  )
}
