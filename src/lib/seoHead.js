import { clinic } from '../data/clinic.js'
import { absoluteUrl } from '../data/seo.js'

// Everything that goes in <head> for one page, as a plain list of tags.
// Shared by the live site (usePageMeta) and the build step (scripts/prerender.js).
export function headTags(meta) {
  const url = absoluteUrl(meta.path)
  const image = absoluteUrl(meta.image ?? '/images/og-image.jpg')
  return {
    title: meta.title,
    meta: [
      ['name', 'description', meta.description],
      ['name', 'robots', meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'],
      ['property', 'og:type', meta.type ?? 'website'],
      ['property', 'og:site_name', clinic.fullName],
      ['property', 'og:locale', 'en_IN'],
      ['property', 'og:title', meta.title],
      ['property', 'og:description', meta.description],
      ['property', 'og:url', url],
      ['property', 'og:image', image],
      ['name', 'twitter:card', 'summary_large_image'],
      ['name', 'twitter:title', meta.title],
      ['name', 'twitter:description', meta.description],
      ['name', 'twitter:image', image],
      ['name', 'geo.region', 'IN-TG'],
      ['name', 'geo.placename', `${clinic.area}, ${clinic.city}`],
    ],
    canonical: meta.noindex ? null : url,
    jsonLd: meta.jsonLd ?? [],
  }
}

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Same tags as an HTML string, for the build step.
export function headHtml(meta) {
  const h = headTags(meta)
  return [
    `<title>${esc(h.title)}</title>`,
    ...h.meta.map(([attr, key, value]) => `<meta ${attr}="${key}" content="${esc(value)}" />`),
    h.canonical && `<link rel="canonical" href="${esc(h.canonical)}" />`,
    h.jsonLd.length &&
      `<script type="application/ld+json" id="seo-jsonld">${JSON.stringify(h.jsonLd).replace(/</g, '\\u003c')}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ')
}
