// Runs after `vite build`. For every page it writes dist/<page>/index.html with
// that page's title, description, canonical link and structured data already
// in the HTML, plus a short text version of the page for search engines.
// Also writes sitemap.xml, robots.txt and 404.html.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { clinic } from '../src/data/clinic.js'
import { therapies, getTherapy } from '../src/data/therapies.js'
import { posts } from '../src/data/posts.js'
import { absoluteUrl, indexablePaths, routeMeta } from '../src/data/seo.js'
import { headHtml } from '../src/lib/seoHead.js'

const dist = path.resolve(import.meta.dirname, '../dist')
const template = readFileSync(path.join(dist, 'index.html'), 'utf8')
const SEO_BLOCK = /<!--seo:start-->[\s\S]*?<!--seo:end-->/
if (!SEO_BLOCK.test(template)) throw new Error('index.html is missing the <!--seo:start--> block')

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const place = `${clinic.area}, ${clinic.city}`
const therapyLinks = therapies
  .map((t) => `<li><a href="/services/${t.slug}">${esc(t.name)} in ${esc(place)}</a></li>`)
  .join('')
const footer = `<p>${esc(clinic.fullName)}, ${esc(clinic.address.join(', '))}. Phone ${esc(clinic.phone)}.</p>`

// Plain text shown to search engines until the app loads (React replaces it).
function bodyFallback(p, meta) {
  const therapyMatch = p.match(/^\/services\/(.+)$/)
  if (therapyMatch) {
    const t = getTherapy(therapyMatch[1])
    return `<h1>${esc(t.name)} in ${esc(place)}</h1>
      ${t.overview.map((para) => `<p>${esc(para)}</p>`).join('')}
      <h2>Who it may suit</h2><ul>${t.suitedFor.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
      <p><a href="/contact?therapy=${t.slug}">Book ${esc(t.name)} at ${esc(clinic.name)}</a></p>
      <h2>Other therapies</h2><ul>${therapyLinks}</ul>${footer}`
  }
  const postMatch = p.match(/^\/blog\/(.+)$/)
  if (postMatch) {
    const post = posts.find((x) => x.slug === postMatch[1])
    return `<h1>${esc(post.title)}</h1>${post.sections
      .map((s) => `${s.heading ? `<h2>${esc(s.heading)}</h2>` : ''}${s.body.map((b) => `<p>${esc(b)}</p>`).join('')}`)
      .join('')}${footer}`
  }
  return `<h1>${esc(meta.title)}</h1><p>${esc(meta.description)}</p>
    <h2>Therapies at ${esc(clinic.name)}</h2><ul>${therapyLinks}</ul>${footer}`
}

function render(p, meta, withBody = true) {
  let html = template.replace(SEO_BLOCK, headHtml(meta))
  if (withBody) {
    html = html.replace('<div id="root"></div>', `<div id="root"><div style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)">${bodyFallback(p, meta)}</div></div>`)
  }
  return html
}

const paths = indexablePaths()
for (const p of paths) {
  const meta = routeMeta(p)
  const file = p === '/' ? path.join(dist, 'index.html') : path.join(dist, p, 'index.html')
  mkdirSync(path.dirname(file), { recursive: true })
  writeFileSync(file, render(p, meta))
}

writeFileSync(path.join(dist, '404.html'), render('/404', routeMeta('/404'), false))

const today = new Date().toISOString().slice(0, 10)
const priority = (p) => (p === '/' ? '1.0' : p.startsWith('/services') ? '0.9' : p === '/contact' ? '0.8' : '0.6')
writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${absoluteUrl(p)}</loc><lastmod>${today}</lastmod><priority>${priority(p)}</priority></url>`).join('\n')}
</urlset>
`,
)

writeFileSync(
  path.join(dist, 'robots.txt'),
  `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${absoluteUrl('/sitemap.xml')}
`,
)

console.log(`SEO: wrote ${paths.length} pages, 404.html, sitemap.xml and robots.txt`)
