# M. R. I. Chowdhury & Associates — firm website

Public website for the firm: home, practice areas (U.S. Immigration, Bangladesh Law, Global Visa),
about, contact, privacy and disclaimer. Built with TanStack Start, React and Tailwind CSS, in the
same style as the firm's CRM.

Every page is prerendered to static HTML at build time (fast, search-engine friendly), with
`/sitemap.xml` and `/robots.txt`.

## Contact form → CRM leads

The contact form posts to the CRM's `POST /api/website/inquiry`. Each message becomes a **new lead**
in the CRM (stage New, source Website) with a follow-up due the same day, carrying the name,
phone, email, WhatsApp, country, practice area, matter and message.

- With JavaScript the form sends in the background and shows a thank-you message.
- Without JavaScript it posts normally; the CRM sends the visitor back to `/contact?sent=1`.
- A hidden honeypot field, the CRM's rate limit and validation keep spam out.

For this to work, the CRM must allow the website's address: set `WEBSITE_ORIGINS` in the CRM to
this site's origin (e.g. `https://www.your-firm.com`; several are comma-separated).

## Editing content

All text lives in `src/content/site.ts`: firm details, practice areas and services, steps, FAQs.
The practice area and matter values match the CRM's service and purpose lists, so leads arrive
already categorised. Add the firm's email address or office hours there and they appear on the
site automatically. The design tokens (colours, fonts) are in `src/styles.css`.

## Environment

| Variable        | Example                       | Purpose                                                     |
| --------------- | ----------------------------- | ----------------------------------------------------------- |
| `VITE_SITE_URL` | `https://www.your-firm.com`   | Canonical links, sitemap, the form's no-JavaScript fallback |
| `VITE_CRM_URL`  | `https://crm.your-firm.com`   | Where contact form messages are sent                        |

Both are read at **build time**: changing them needs a rebuild (on Vercel, a redeploy).
Defaults for development: site `http://localhost:3100`, CRM `http://localhost:3000`.

## Development

```bash
npm install
npm run dev          # http://localhost:3100
npm run typecheck
npm run build        # static pages in dist/client
```

With the CRM's dev stack running (`docker compose -f docker-compose.dev.yml up` in `../mri-crm`),
the form sends leads to it; its dev setup already allows `http://localhost:3100`.

## Deploying to Vercel

1. Push this folder to its own repository and import it in Vercel. `vercel.json` sets the install
   and build commands; no framework or output settings are needed.
2. Set `VITE_SITE_URL` and `VITE_CRM_URL` (Project → Settings → Environment Variables).
3. In the CRM's environment, add the website's address to `WEBSITE_ORIGINS` and redeploy the CRM.

On Vercel the build goes through Nitro (enabled when `VERCEL` is set) and serves the prerendered
pages as static files. Check a Vercel build locally with
`NITRO_PRESET=vercel npm run build && NITRO_PRESET=vercel npx vite preview`.

The site can also be hosted on any static host: deploy `dist/client` after `npm run build`.
