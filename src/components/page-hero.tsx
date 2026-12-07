import type { ReactNode } from 'react'

/** Navy title band at the top of inner pages. */
export function PageHero({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <section className="navy-band text-white/75">
      <div className="container-x py-16 md:py-20">
        <p className="eyebrow !text-gold">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-[38px] !text-white md:text-[52px]">{title}</h1>
        {children && <div className="mt-5 max-w-2xl text-[17.5px] leading-relaxed">{children}</div>}
      </div>
    </section>
  )
}
