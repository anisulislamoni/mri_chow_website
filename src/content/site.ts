// All website text in one place. Edit here; pages read from this file.
// Facts below come from the firm's CRM settings (name, tagline, office, phone, practice areas).
// Add an email address, office hours or team profiles here when the firm provides them; empty values are hidden.

export const firm = {
  name: 'M. R. I. Chowdhury & Associates',
  tagline: 'Lawyers & Counselors-at-Law',
  addressLines: ['4 Mohakhali (3rd Floor)', 'Opposite Bhan Bhaban, Mohakhali C/A', 'Dhaka-1212, Bangladesh'],
  phone: '01841-212226',
  phoneIntl: '+8801841212226',
  email: '', // e.g. 'info@your-domain.com'
  hours: '', // e.g. 'Saturday – Thursday, 10:00 am – 6:00 pm'
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('4 Mohakhali, Opposite Bhan Bhaban, Mohakhali C/A, Dhaka-1212'),
  regions: ['United States', 'Bangladesh', 'Global'],
}

export interface Service {
  name: string
  /** Value sent to the CRM as the purpose (matches the CRM's purpose list). */
  crm: string
  text: string
}

export interface PracticeArea {
  slug: string
  /** Value sent to the CRM as the service type (matches the CRM's service list). */
  name: string
  short: string
  summary: string
  intro: string[]
  services: Service[]
  forWhom: string[]
}

export const practiceAreas: PracticeArea[] = [
  {
    slug: 'us-immigration',
    name: 'U.S. Immigration',
    short: 'Visas, green cards and family petitions for the United States.',
    summary:
      'Visitor, student, work and investor visas, employment-based green cards and family petitions — prepared carefully and followed through to a decision.',
    intro: [
      'A U.S. immigration application is decided on paper. The forms, the evidence and the way the case is presented matter as much as the facts behind it.',
      'We review your situation, recommend the category that fits, prepare the petition or application with you, and stay with the case through interviews, requests for evidence and the final decision.',
    ],
    services: [
      { name: 'Visitor visas (B-1 / B-2)', crm: 'B-2 — Visitor', text: 'Business and tourist visits, family visits and medical travel: DS-160 preparation, supporting documents and interview preparation.' },
      { name: 'Treaty investor (E-2)', crm: 'E-2 — Treaty investor', text: 'For nationals of treaty countries investing in and directing a U.S. business: investment structure, business plan and visa application.' },
      { name: 'Extraordinary ability (EB-1A)', crm: 'EB-1A — Extraordinary ability', text: 'Self-petitioned green card for people with sustained national or international acclaim in their field.' },
      { name: 'National interest waiver (EB-2 NIW)', crm: 'EB-2 NIW — National interest waiver', text: 'Green card without a job offer or labor certification, for work of substantial merit and national importance to the U.S.' },
      { name: 'Specialty occupation (H-1B)', crm: 'H-1B — Specialty occupation', text: 'Work visas for professional roles that require a degree, prepared with the sponsoring employer.' },
      { name: 'Intracompany managers (L-1A)', crm: 'L-1A — Intracompany manager', text: 'Transfers of managers and executives to a related U.S. company, including new-office petitions.' },
      { name: 'Student visas (F-1)', crm: 'F-1 — Student', text: 'Admission documents, financial evidence and interview preparation for study in the United States.' },
      { name: 'Family petitions (IR / CR, F4)', crm: 'IR / CR — Immediate relative', text: 'Petitions by U.S. citizens and residents for spouses, children, parents and siblings, through to the immigrant visa interview.' },
    ],
    forWhom: ['Students, professionals and investors', 'Families of U.S. citizens and permanent residents', 'Businesses sending managers or staff to the U.S.'],
  },
  {
    slug: 'bangladesh-law',
    name: 'Bangladesh Law',
    short: 'Civil, property, family and corporate matters in Bangladesh.',
    summary:
      'Advice and representation in civil disputes, land and property, family matters, company work and legal documentation — for clients in Bangladesh and Bangladeshis living abroad.',
    intro: [
      'Many of our clients live abroad and need someone they can trust to handle a matter at home. Others are here in Dhaka and want clear advice before they sign, buy or go to court.',
      'Either way, we explain the options in plain language, agree the work and the fees in writing, and keep you informed at every step.',
    ],
    services: [
      { name: 'Civil litigation', crm: 'Civil litigation', text: 'Suits, injunctions, appeals and settlement negotiations in civil disputes.' },
      { name: 'Property & land', crm: 'Property & land', text: 'Title verification, sale and gift deeds, mutation, partition and land disputes.' },
      { name: 'Family law', crm: 'Family law', text: 'Marriage, divorce, maintenance, guardianship and custody, and inheritance and succession.' },
      { name: 'Corporate', crm: 'Corporate', text: 'Company formation, contracts, shareholder matters and regulatory compliance.' },
      { name: 'Documentation & notary', crm: 'Documentation & notary', text: 'Affidavits, powers of attorney, agreements and attestation — including documents for clients abroad.' },
    ],
    forWhom: ['Individuals and families in Bangladesh', 'Non-resident Bangladeshis managing matters at home', 'Businesses operating in Bangladesh'],
  },
  {
    slug: 'global-visa',
    name: 'Global Visa',
    short: 'Visitor, student, work and residence visas for other countries.',
    summary:
      'Applications for Canada, the United Kingdom, Australia and other countries — visitor and student visas, work permits and permanent residence.',
    intro: [
      'Every country has its own rules, forms and evidence standards, and they change often. A refusal can stay on your record and affect later applications.',
      'We check your eligibility first, tell you honestly where an application is strong or weak, and prepare a complete, well-organised file.',
    ],
    services: [
      { name: 'Visitor visas', crm: 'Visitor visa', text: 'Tourism, family visits and business trips, with the financial and travel evidence each embassy expects.' },
      { name: 'Student visas', crm: 'Student visa', text: 'Study permits and student visas: admission, funding evidence, statements of purpose and interviews.' },
      { name: 'Work permits', crm: 'Work permit', text: 'Employer-sponsored and skilled-worker routes, from eligibility review to the application.' },
      { name: 'Permanent residence', crm: 'Permanent residence', text: 'Skilled, family and other residence pathways, planned with you from the first assessment.' },
    ],
    forWhom: ['Students planning to study abroad', 'Professionals and skilled workers', 'Families visiting or joining relatives abroad'],
  },
]

export const steps = [
  { title: 'Consultation', text: 'Tell us what you need. We listen, ask the right questions and tell you honestly what is possible.' },
  { title: 'Plan & fees in writing', text: 'You receive a clear plan with the fees agreed up front — paid in full or in installments.' },
  { title: 'Documents', text: 'We send a checklist and a secure folder for your documents, and review everything before it is filed.' },
  { title: 'Filing & follow-through', text: 'We file, respond to requests and keep you updated until a decision is made.' },
]

export const assurances = [
  { title: 'One team, three practices', text: 'U.S. immigration, Bangladesh law and global visas under one roof — useful when a matter touches more than one country.' },
  { title: 'Clear, written fees', text: 'Fees and installment plans are agreed in writing before work begins. Every payment receives a money receipt.' },
  { title: 'Pay the way that suits you', text: 'Pay at our office or online by card, bKash, Nagad, Rocket or internet banking through a secure SSLCommerz payment link.' },
  { title: 'Here and abroad', text: 'We work with clients in Bangladesh and Bangladeshis living abroad, by phone, WhatsApp, email or in person.' },
]

export const faqs = [
  {
    q: 'How do I start?',
    a: 'Send us a message through the contact form or call the office. We will get back to you to understand your matter and arrange a consultation.',
  },
  {
    q: 'Can you help if I live outside Bangladesh?',
    a: 'Yes. Many of our clients live abroad. We can work by phone, WhatsApp and email, receive your documents through a secure folder, and handle the matter in Bangladesh on your behalf where the law allows.',
  },
  {
    q: 'Can I pay in installments?',
    a: 'In many matters, yes. The fee and any installment plan are agreed in writing at the start. You can pay at the office or online through a secure payment link, and you receive a money receipt for every payment.',
  },
  {
    q: 'Do you guarantee a visa or a case result?',
    a: 'No lawyer can honestly guarantee an outcome — decisions rest with the courts and the immigration authorities. What we promise is careful preparation, honest advice and steady follow-through.',
  },
]

export const site = {
  /** Public address of this website (no trailing slash), for canonical links and the form's no-JavaScript fallback. */
  url: (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/+$/, '') || 'http://localhost:3100',
  /** Address of the firm's CRM; contact form submissions become new leads there. */
  crmUrl: (import.meta.env.VITE_CRM_URL as string | undefined)?.replace(/\/+$/, '') || 'http://localhost:3000',
}
