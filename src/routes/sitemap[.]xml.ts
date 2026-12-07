import { createFileRoute } from '@tanstack/react-router'
import { practiceAreas, site } from '~/content/site'

// Prerendered to /sitemap.xml at build time (see vite.config.ts).
const paths = ['/', '/practice-areas', ...practiceAreas.map((a) => `/practice-areas/${a.slug}`), '/about', '/contact', '/privacy', '/disclaimer']

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () => {
        const urls = paths.map((p) => `  <url><loc>${site.url}${p === '/' ? '/' : p}</loc></url>`).join('\n')
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
        return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
      },
    },
  },
})
