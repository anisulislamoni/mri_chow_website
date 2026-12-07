import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight, MapPin, Phone } from 'lucide-react'
import { assurances, faqs, firm, practiceAreas, site, steps } from '~/content/site'
import { seo } from '~/components/seo'
import { areaIcon } from '~/components/icons'
import { ContactBand } from '~/components/contact-band'

const description =
  'M. R. I. Chowdhury & Associates, Lawyers & Counselors-at-Law in Mohakhali, Dhaka: U.S. immigration, Bangladesh law and global visas for clients in Bangladesh and abroad.'

export const Route = createFileRoute('/')({
  head: () => {
    const s = seo({ description, path: '/' })
    return {
      ...s,
      scripts: [
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'LegalService',
            name: firm.name,
            description,
            url: site.url,
            telephone: firm.phoneIntl,
            ...(firm.email ? { email: firm.email } : {}),
            address: {
              '@type': 'PostalAddress',
              streetAddress: '4 Mohakhali (3rd Floor), Opposite Bhan Bhaban, Mohakhali C/A',
              addressLocality: 'Dhaka',
              postalCode: '1212',
              addressCountry: 'BD',
            },
            areaServed: ['BD', 'US'],
            knowsAbout: practiceAreas.map((a) => a.name),
          }),
        },
      ],
    }
  },
  component: Home,
})

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="navy-band text-white/75">
        <div className="container-x grid items-center gap-14 py-20 md:py-28 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <p className="eyebrow !text-gold">{firm.tagline} · Dhaka</p>
            <h1 className="mt-5 text-[42px] !text-white sm:text-[54px] lg:text-[62px]">
              Clear legal counsel, <em className="font-normal text-[#dfc493]">here and abroad.</em>
            </h1>
            <p className="mt-6 max-w-xl text-[18.5px] leading-relaxed">
              U.S. immigration, Bangladesh law and visas for other countries — handled by one firm, with honest advice, fees agreed in writing and steady
              follow-through.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-gold">
                Book a consultation <ArrowRight />
              </Link>
              <a href={`tel:${firm.phoneIntl}`} className="btn-ghost-light">
                <Phone /> {firm.phone}
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-sm">
            <ul className="grid gap-2">
              {practiceAreas.map((a) => {
                const Icon = areaIcon[a.slug]
                return (
                  <li key={a.slug}>
                    <Link
                      to="/practice-areas/$slug"
                      params={{ slug: a.slug }}
                      className="group flex items-start gap-4 rounded-2xl p-5 transition-colors hover:bg-white/[0.06]"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold">
                        <Icon size={21} />
                      </span>
                      <span className="min-w-0">
                        <span className="flex items-center gap-2 font-serif text-[20px] font-semibold text-white">
                          {a.name}
                          <ArrowRight size={16} className="text-gold opacity-0 transition-opacity group-hover:opacity-100" />
                        </span>
                        <span className="mt-1 block text-[14.5px] leading-snug text-white/60">{a.short}</span>
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="container-x flex flex-wrap items-center gap-x-8 gap-y-2 py-5 text-[13.5px] tracking-wide text-white/55">
            <span className="flex items-center gap-2">
              <MapPin size={15} className="text-gold" /> Mohakhali, Dhaka
            </span>
            <span>Serving clients in {firm.regions.slice(0, 2).join(' and ')} — and wherever you are</span>
          </div>
        </div>
      </section>

      {/* Practice areas */}
      <section className="container-x py-24">
        <div className="max-w-2xl">
          <p className="eyebrow">Practice areas</p>
          <h2 className="mt-3 text-[36px] md:text-[44px]">Three practices, one standard of care</h2>
          <p className="mt-4 text-[17.5px]">Whether your matter is in Dhaka, in the United States or somewhere else, it gets the same careful preparation.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {practiceAreas.map((a) => {
            const Icon = areaIcon[a.slug]
            return (
              <article key={a.slug} className="card group flex flex-col p-8 transition-shadow hover:shadow-[0_18px_40px_rgba(17,37,61,0.08)]">
                <span className="grid size-12 place-items-center rounded-xl bg-navy text-gold">
                  <Icon size={22} />
                </span>
                <h3 className="mt-6 text-[25px]">{a.name}</h3>
                <p className="mt-3 text-[15.5px]">{a.summary}</p>
                <ul className="mt-5 grid gap-1.5 border-t border-line pt-5 text-[14.5px] text-ink/80">
                  {a.services.slice(0, 4).map((s) => (
                    <li key={s.name} className="flex gap-2">
                      <span className="mt-[11px] h-px w-3 shrink-0 bg-gold" />
                      {s.name}
                    </li>
                  ))}
                </ul>
                <Link to="/practice-areas/$slug" params={{ slug: a.slug }} className="link mt-auto inline-flex items-center gap-1.5 pt-7 text-[15px]">
                  Explore {a.name} <ArrowRight size={15} />
                </Link>
              </article>
            )
          })}
        </div>
      </section>

      {/* Why us */}
      <section className="border-y border-line bg-white">
        <div className="container-x grid gap-14 py-24 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="eyebrow">Working with us</p>
            <h2 className="mt-3 text-[36px] md:text-[42px]">Honest advice. Clear fees. No surprises.</h2>
            <p className="mt-5 text-[17px]">
              Legal matters are stressful enough. We tell you plainly what to expect, put the fees in writing and keep you informed until the matter is
              done.
            </p>
            <Link to="/about" className="link mt-7 inline-flex items-center gap-1.5">
              About the firm <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {assurances.map((a) => (
              <div key={a.title}>
                <span className="rule" />
                <h3 className="mt-4 text-[21px]">{a.title}</h3>
                <p className="mt-2 text-[15.5px]">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="container-x py-24" id="how-we-work">
        <div className="max-w-2xl">
          <p className="eyebrow">How we work</p>
          <h2 className="mt-3 text-[36px] md:text-[42px]">From first call to final decision</h2>
        </div>
        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="card relative p-7">
              <span className="font-serif text-[44px] leading-none font-semibold text-gold/70">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-5 text-[21px]">{s.title}</h3>
              <p className="mt-2 text-[15px]">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section className="border-t border-line bg-white">
        <div className="container-x grid gap-12 py-24 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 className="mt-3 text-[36px] md:text-[42px]">Frequently asked</h2>
            <p className="mt-4 text-[17px]">
              Something else on your mind?{' '}
              <Link to="/contact" className="link">
                Ask us directly
              </Link>
              .
            </p>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-[20px] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-gold-deep transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-2xl text-[16px]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ContactBand />
    </>
  )
}
