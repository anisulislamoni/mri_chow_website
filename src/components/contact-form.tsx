import { useState } from 'react'
import { CheckCircle2, Phone, Send } from 'lucide-react'
import { firm, practiceAreas, site } from '~/content/site'

// Submissions go straight to the firm's CRM (POST /api/website/inquiry), where each one becomes a new lead
// (source "Website") with a follow-up due the same day. Field names match what the CRM accepts.
// Without JavaScript the form still posts normally and the CRM redirects back to /contact?sent=1.

const endpoint = `${site.crmUrl}/api/website/inquiry`
const countries = ['Bangladesh', 'United States', 'Canada', 'United Kingdom', 'Australia', 'Other']

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent' } | { kind: 'error'; message: string }

export function ContactForm({ initialService = '' }: { initialService?: string }) {
  const [service, setService] = useState(initialService)
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [invalid, setInvalid] = useState<Record<string, boolean>>({})
  const area = practiceAreas.find((a) => a.name === service)

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    const bad = {
      name: (data.name ?? '').trim().length < 2,
      contact: !(data.email ?? '').trim() && !(data.phone ?? '').trim(),
    }
    setInvalid(bad)
    if (bad.name) return setStatus({ kind: 'error', message: 'Please enter your name.' })
    if (bad.contact) return setStatus({ kind: 'error', message: 'Please enter a phone number or an email address so we can reach you.' })
    delete data._redirect

    setStatus({ kind: 'sending' })
    try {
      const res = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string }
      if (res.ok && body.ok !== false) {
        form.reset()
        setService('')
        setStatus({ kind: 'sent' })
      } else {
        setStatus({ kind: 'error', message: body.error || 'Your message could not be sent. Please try again, or call us.' })
      }
    } catch {
      setStatus({ kind: 'error', message: `Your message could not be sent. Please check your connection, or call us on ${firm.phone}.` })
    }
  }

  if (status.kind === 'sent') return <Sent onAgain={() => setStatus({ kind: 'idle' })} />

  return (
    <form
      action={endpoint}
      method="post"
      onSubmit={submit}
      onInput={() => {
        // Clear an earlier error once the visitor starts correcting the form.
        if (status.kind === 'error') setStatus({ kind: 'idle' })
        if (invalid.name || invalid.contact) setInvalid({})
      }}
      noValidate
      className="grid gap-5"
    >
      <input type="hidden" name="_redirect" value={`${site.url}/contact`} />
      {/* Honeypot: hidden from people, filled in by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="field sm:col-span-2">
          <span className="label">
            Full name <span className="text-bad">*</span>
          </span>
          <input name="name" className="input" autoComplete="name" required maxLength={120} aria-invalid={invalid.name || undefined} />
        </label>
        <label className="field">
          <span className="label">Phone</span>
          <input name="phone" type="tel" className="input" autoComplete="tel" placeholder="+880 1XXX-XXXXXX" maxLength={40} aria-invalid={invalid.contact || undefined} />
        </label>
        <label className="field">
          <span className="label">Email</span>
          <input name="email" type="email" className="input" autoComplete="email" maxLength={200} aria-invalid={invalid.contact || undefined} />
        </label>
        <label className="field">
          <span className="label">WhatsApp (if different)</span>
          <input name="whatsapp" type="tel" className="input" maxLength={40} />
        </label>
        <label className="field">
          <span className="label">Where do you live?</span>
          <select name="country" className="input" defaultValue="">
            <option value="">Select a country</option>
            {countries.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="label">How can we help?</span>
          <select name="service" className="input" value={service} onChange={(e) => setService(e.target.value)}>
            <option value="">Not sure yet</option>
            {practiceAreas.map((a) => (
              <option key={a.slug} value={a.name}>
                {a.name}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span className="label">Matter</span>
          <select name="purpose" className="input" defaultValue="" key={service} disabled={!area}>
            <option value="">{area ? 'Select (optional)' : 'Choose a practice area first'}</option>
            {area?.services.map((s) => (
              <option key={s.crm} value={s.crm}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
        <label className="field sm:col-span-2">
          <span className="label">Your message</span>
          <textarea name="message" rows={5} className="input resize-y" maxLength={4000} placeholder="Briefly describe your situation and any deadlines." />
        </label>
      </div>

      <p className="text-[13.5px] text-muted">
        Please give a phone number or an email address. Sending this form does not create a lawyer–client relationship; please do not include confidential
        details yet. See our <a href="/privacy" className="link font-medium">privacy notice</a>.
      </p>

      {status.kind === 'error' && (
        <p role="alert" className="rounded-xl border border-bad/30 bg-bad/5 px-4 py-3 text-[15px] text-bad">
          {status.message}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button className="btn-navy" disabled={status.kind === 'sending'}>
          <Send /> {status.kind === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        <a href={`tel:${firm.phoneIntl}`} className="flex items-center gap-2 text-[15px] font-semibold text-ink">
          <Phone size={16} className="text-gold-deep" /> or call {firm.phone}
        </a>
      </div>
    </form>
  )
}

export function Sent({ onAgain }: { onAgain?: () => void }) {
  return (
    <div role="status" className="rounded-2xl border border-ok/25 bg-ok/5 p-8 text-center">
      <CheckCircle2 className="mx-auto size-10 text-ok" />
      <h3 className="mt-4 text-[26px]">Thank you — your message has reached us</h3>
      <p className="mx-auto mt-3 max-w-md">A member of our team will contact you shortly. If your matter is urgent, please call {firm.phone}.</p>
      {onAgain && (
        <button className="btn-outline mt-6" onClick={onAgain}>
          Send another message
        </button>
      )}
    </div>
  )
}
