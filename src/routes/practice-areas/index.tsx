import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { practiceAreas } from '~/content/site'
import { seo } from '~/components/seo'
import { areaIcon } from '~/components/icons'
import { PageHero } from '~/components/page-hero'
import { ContactBand } from '~/components/contact-band'

export const Route = createFileRoute('/practice-areas/')({
  head: () => seo({ title: 'Practice areas', description: 'U.S. immigration, Bangladesh law and global visas: the practice areas of M. R. I. Chowdhury & Associates.', path: '/practice-areas' }),
  component: PracticeAreas,
})

function PracticeAreas() {
  return (
    <>
      <PageHero eyebrow="Practice areas" title="How we can help">
        We advise and act in three areas. Many matters touch more than one — a family in Dhaka with relatives in the United States, or a property here owned by
        someone living abroad — and we can handle both sides.
      </PageHero>
      <section className="container-x grid gap-8 py-20">
        {practiceAreas.map((a) => {
          const Icon = areaIcon[a.slug]
          return (
            <article key={a.slug} className="card grid gap-8 p-8 md:grid-cols-[auto_1fr_1fr] md:p-10">
              <span className="grid size-14 place-items-center rounded-2xl bg-navy text-gold">
                <Icon size={26} />
              </span>
              <div>
                <h2 className="text-[30px]">{a.name}</h2>
                <p className="mt-3 text-[16.5px]">{a.summary}</p>
                <Link to="/practice-areas/$slug" params={{ slug: a.slug }} className="btn-navy mt-6">
                  {a.name} in detail <ArrowRight />
                </Link>
              </div>
              <ul className="grid content-start gap-2 text-[15.5px] text-ink/85 md:border-l md:border-line md:pl-8">
                {a.services.map((s) => (
                  <li key={s.name} className="flex gap-2.5">
                    <span className="mt-[12px] h-px w-3 shrink-0 bg-gold" />
                    {s.name}
                  </li>
                ))}
              </ul>
            </article>
          )
        })}
      </section>
      <ContactBand />
    </>
  )
}
