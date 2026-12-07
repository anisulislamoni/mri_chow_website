import { createFileRoute } from '@tanstack/react-router'
import { firm } from '~/content/site'
import { seo } from '~/components/seo'
import { LegalPage } from '~/components/legal-page'

export const Route = createFileRoute('/privacy')({
  head: () => seo({ title: 'Privacy notice', description: `How ${firm.name} uses the information you send through this website.`, path: '/privacy' }),
  component: () => (
    <LegalPage title="Privacy notice">
      <p>This notice explains what we do with the information you give us through this website.</p>
      <h2>What we collect</h2>
      <p>
        When you use the contact form we receive the details you enter: your name, phone, email, WhatsApp number, country, the type of help you need and your
        message. We also record the date and time of the message and the internet address it was sent from, to protect the form against abuse.
      </p>
      <h2>How we use it</h2>
      <ul>
        <li>To contact you about your enquiry and arrange a consultation.</li>
        <li>To keep a record of your enquiry in our client management system, which only our staff can access.</li>
      </ul>
      <p>We do not sell your information or use it for unrelated marketing.</p>
      <h2>Payments</h2>
      <p>
        Online payments are made on the secure page of our payment provider, SSLCommerz. Your card or mobile wallet details are entered there and never reach
        us; we receive confirmation of the payment only.
      </p>
      <h2>Your choices</h2>
      <p>
        You can ask us what information we hold about you, ask us to correct it, or ask us to delete an enquiry that did not lead to an engagement. Call
        {` ${firm.phone}`} or write to us at our office: {firm.addressLines.join(', ')}.
      </p>
    </LegalPage>
  ),
})
