import { createFileRoute } from '@tanstack/react-router'
import { site } from '~/content/site'

// Prerendered to /robots.txt at build time (see vite.config.ts).
export const Route = createFileRoute('/robots.txt')({
  server: {
    handlers: {
      GET: () => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }),
    },
  },
})
