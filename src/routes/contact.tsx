import { createFileRoute } from '@tanstack/react-router'
import { Mail, MapPin, Phone } from 'lucide-react'
import { z } from 'zod'
import { firm } from '~/content/site'
import { seo } from '~/components/seo'
import { PageHero } from '~/components/page-hero'
import { ContactForm, Sent } from '~/components/contact-form'

export const Route = createFileRoute('/contact')({
  // service: pre-selected practice area; sent / error: set by the CRM after a no-JavaScript form post.
  validateSearch: z.object({ service: z.string().max(80).optional().catch(undefined), sent: z.union([z.string(), z.number()]).optional(), error: z.union([z.string().max(300), z.number()]).optional() }),
  head: () => seo({ title: 'Contact', description: `Contact ${firm.name} in Mohakhali, Dhaka. Call ${firm.phone} or send us a message.`, path: '/contact' }),
  component: Contact,
})

function Contact() {
  const { service, sent, error } = Route.useSearch()
  return (
    <>
      <PageHero eyebrow="Contact" title="Tell us about your matter">
        Send a message and a member of our team will contact you to arrange a consultation. You can also call or visit the office.
      </PageHero>
      <section className="container-x grid gap-12 py-20 lg:grid-cols-[1.6fr_1fr]">
        <div className="card p-7 md:p-10">
          {sent ? (
            <Sent />
          ) : (
            <>
              <h2 className="text-[28px]">Send a message</h2>
              <p className="mt-2 mb-8 text-[15.5px]">Fields marked * are required.</p>
              {error && (
                <p role="alert" className="mb-6 rounded-xl border border-bad/30 bg-bad/5 px-4 py-3 text-[15px] text-bad">
                  {error}
                </p>
              )}
              <ContactForm initialService={service} />
            </>
          )}
        </div>
        <aside className="grid content-start gap-6">
          <div className="card p-7">
            <h2 className="text-[22px]">Office</h2>
            <address className="mt-4 grid gap-4 text-[15.5px] not-italic">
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
              {firm.email && (
                <a href={`mailto:${firm.email}`} className="flex items-center gap-3 font-semibold text-ink">
                  <Mail size={18} className="text-gold-deep" /> {firm.email}
                </a>
              )}
            </address>
            {firm.hours && <p className="mt-4 text-[14.5px] text-muted">{firm.hours}</p>}
            <a href={firm.mapUrl} target="_blank" rel="noreferrer" className="btn-outline mt-6 w-full">
              Get directions
            </a>
          </div>
          <div className="rounded-2xl bg-gold-soft p-7">
            <h2 className="text-[20px]">Already a client?</h2>
            <p className="mt-2 text-[15px]">
              Please quote your Client ID when you contact us. Payment links we send you open a secure SSLCommerz page, and a money receipt is issued for every
              payment.
            </p>
          </div>
        </aside>
      </section>
    </>
  )
}
