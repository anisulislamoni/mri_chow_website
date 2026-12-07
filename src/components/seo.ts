import { firm, site } from '~/content/site'

/** Title, description, canonical link and social-preview tags for a page. */
export function seo({ title, description, path }: { title?: string; description: string; path: string }) {
  const full = title ? `${title} · ${firm.name}` : `${firm.name} · ${firm.tagline}`
  const url = `${site.url}${path}`
  return {
    meta: [
      { title: full },
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: firm.name },
      { property: 'og:title', content: full },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { name: 'twitter:card', content: 'summary' },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}
