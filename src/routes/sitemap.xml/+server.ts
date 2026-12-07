import { url } from '#lib'
import { getNoteLinks } from '#lib/notes.ts'
import type { RequestHandler } from './$types'

export const prerender = true

const day = (date: Date) => date.toISOString().slice(0, 10)

export const GET: RequestHandler = () => {
  const entries = [
    `<url><loc>${url}/</loc></url>`,
    ...getNoteLinks().map(
      ({ slug, date, updated }) =>
        `<url><loc>${url}/${slug}</loc>` +
        `<lastmod>${day(updated ?? date)}</lastmod></url>`
    ),
  ]

  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    `${entries.join('\n')}\n</urlset>\n`

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml' },
  })
}
