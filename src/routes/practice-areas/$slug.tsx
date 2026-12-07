import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { practiceAreas, steps } from '~/content/site'
import { seo } from '~/components/seo'
import { areaIcon } from '~/components/icons'
import { PageHero } from '~/components/page-hero'
import { ContactBand } from '~/components/contact-band'

export const Route = createFileRoute('/practice-areas/$slug')({
  loader: ({ params }) => {
    const area = practiceAreas.find((a) => a.slug === params.slug)
    if (!area) throw notFound()
    return area
  },
  head: ({ loaderData }) => (loaderData ? seo({ title: loaderData.name, description: loaderData.summary, path: `/practice-areas/${loaderData.slug}` }) : {}),
  component: Area,
})

function Area() {
  const area = Route.useLoaderData()
  const Icon = areaIcon[area.slug]
  const others = practiceAreas.filter((a) => a.slug !== area.slug)
  return (
    <>
      <PageHero eyebrow="Practice area" title={area.name}>
        {area.summary}
      </PageHero>

      <section className="container-x grid gap-14 py-20 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <div className="max-w-2xl space-y-4 text-[17.5px] leading-relaxed">
            {area.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <h2 className="mt-14 text-[32px]">What we handle</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {area.services.map((s) => (
              <div key={s.name} className="card p-6">
                <h3 className="text-[19.5px]">{s.name}</h3>
                <p className="mt-2 text-[15px]">{s.text}</p>
                <Link to="/contact" search={{ service: area.name }} className="link mt-4 inline-flex items-center gap-1 text-[14px]">
                  Ask about this <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>

          <h2 className="mt-16 text-[32px]">How the work runs</h2>
          <ol className="mt-6 grid gap-4">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-gold/50 font-serif text-[17px] font-semibold text-gold-deep">{i + 1}</span>
                <div>
                  <h3 className="text-[19px]">{s.title}</h3>
                  <p className="mt-1 text-[15.5px]">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside className="grid content-start gap-6 lg:sticky lg:top-28">
          <div className="card p-7">
            <span className="grid size-12 place-items-center rounded-xl bg-navy text-gold">
              <Icon size={22} />
            </span>
            <h2 className="mt-5 text-[22px]">Who we help</h2>
            <ul className="mt-4 grid gap-3 text-[15.5px]">
              {area.forWhom.map((w) => (
                <li key={w} className="flex gap-3">
                  <Check size={18} className="mt-1 shrink-0 text-gold-deep" />
                  {w}
                </li>
              ))}
            </ul>
            <Link to="/contact" search={{ service: area.name }} className="btn-navy mt-7 w-full">
              Book a consultation
            </Link>
          </div>
          <div className="card p-7">
            <h2 className="text-[18px]">Other practice areas</h2>
            <ul className="mt-3 grid gap-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link to="/practice-areas/$slug" params={{ slug: o.slug }} className="link text-[15px]">
                    {o.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Link to="/practice-areas" className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-muted hover:text-ink">
            <ArrowLeft size={15} /> All practice areas
          </Link>
        </aside>
      </section>
      <ContactBand />
    </>
  )
}
