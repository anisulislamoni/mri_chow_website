import { createFileRoute } from '@tanstack/react-router'
import { firm } from '~/content/site'
import { seo } from '~/components/seo'
import { LegalPage } from '~/components/legal-page'

export const Route = createFileRoute('/disclaimer')({
  head: () => seo({ title: 'Disclaimer', description: `Legal disclaimer for the website of ${firm.name}.`, path: '/disclaimer' }),
  component: () => (
    <LegalPage title="Disclaimer">
      <p>
        The information on this website is for general information only. It is not legal advice and should not be relied on as such. Laws, regulations
        and immigration rules change, and the right course of action depends on the facts of each matter.
      </p>
      <h2>No lawyer–client relationship</h2>
      <p>
        Visiting this website, sending us a message or calling the office does not create a lawyer–client relationship with {firm.name}. That relationship
        begins only when we have agreed in writing to act for you. Until then, please do not send confidential information.
      </p>
      <h2>No guarantee of outcome</h2>
      <p>
        Decisions on cases and applications rest with the courts and the relevant authorities. We do not guarantee any result, and the outcome of earlier
        matters does not predict the outcome of yours.
      </p>
      <h2>Links to other websites</h2>
      <p>Links to government or other websites are provided for convenience. We are not responsible for their content.</p>
    </LegalPage>
  ),
})
