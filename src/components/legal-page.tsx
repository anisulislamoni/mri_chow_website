import type { ReactNode } from 'react'
import { PageHero } from './page-hero'

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} />
      <section className="container-x py-16">
        <div className="prose-legal max-w-3xl text-[16.5px]">{children}</div>
      </section>
    </>
  )
}
