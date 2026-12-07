import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'

// Every page is prerendered to static HTML at build time, plus /sitemap.xml and /robots.txt (src/routes).
// On Vercel (VERCEL=1) the build goes through Nitro, which writes .vercel/output. Try it locally with NITRO_PRESET=vercel.
const useNitro = !!process.env.VERCEL || !!process.env.NITRO_PRESET

export default defineConfig(() => {
  return {
    server: { port: 3100 },
    resolve: { tsconfigPaths: true },
    plugins: [
      tailwindcss(),
      tanstackStart({
        // Crawl from "/"; skip links that only differ by query string (e.g. /contact?service=…) or a trailing slash.
        prerender: { enabled: true, crawlLinks: true, failOnError: true, filter: (p) => !p.path.includes('?') && !(p.path.length > 1 && p.path.endsWith('/')) },
        pages: [{ path: '/sitemap.xml' }, { path: '/robots.txt' }],
      }),
      ...(useNitro ? [nitro()] : []),
      viteReact(),
    ],
  }
})
