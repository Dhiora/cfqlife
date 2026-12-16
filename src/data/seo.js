// ─────────────────────────────────────────────────────────────
//  SEO — page titles, descriptions and structured data for every page.
//  Used by the site (usePageMeta) and by scripts/prerender.js, which writes
//  a ready-made HTML head for each page so search engines see it instantly.
// ─────────────────────────────────────────────────────────────

import { clinic } from './clinic.js'
import { therapies, getTherapy, categoryLabel, therapyImage } from './therapies.js'
import { posts, blogImage } from './posts.js'
import { faqs } from './faqs.js'

const place = `${clinic.area}, ${clinic.city}`
const site = clinic.website

// Other names people type into Google for each therapy.
// Shown to search engines only (structured data + description wording).
export const searchNames = {
  'hyperbaric-oxygen-therapy': ['HBOT', 'hyperbaric chamber', 'hyperbaric oxygen chamber'],
  'molecular-hydrogen-h2-inhalation': ['hydrogen inhalation', 'H2 therapy', 'hydrogen therapy'],
  cryotherapy: ['whole body cryotherapy', 'cryo chamber', 'cold therapy'],
  'far-infrared-therapy': ['infrared sauna', 'far infrared sauna', 'FIR therapy'],
  'ozone-sauna-therapy': ['ozone sauna', 'ozone steam sauna', 'ozone therapy'],
  'ozone-bagging': ['ozone bag therapy', 'ozone therapy'],
  'ozone-cupping': ['ozone face cupping', 'ozone therapy'],
  'ozone-funneling': ['ozone ear insufflation', 'ozone therapy'],
  'iv-vitamin-c': ['vitamin C drip', 'vitamin C infusion', 'IV drip', 'IV therapy'],
  'ozonated-iv-saline': ['ozone saline', 'ozonated saline drip', 'ozone IV', 'IV ozone therapy'],
  'iv-glutathione': ['glutathione drip', 'glutathione infusion', 'IV therapy'],
  'vitamin-b12-injection': ['B12 shot', 'vitamin B12 shot', 'methylcobalamin injection'],
  'vitamin-d-injection': ['vitamin D3 injection', 'vitamin D shot'],
  'kansa-therapy': ['kansa wand massage', 'kansa foot massage', 'Ayurvedic foot massage'],
}

export const absoluteUrl = (path = '/') => `${site}${path === '/' ? '/' : path}`

const DEFAULT_IMAGE = '/images/og-image.jpg'

// ── Structured data (JSON-LD) ────────────────────────────────

const clinicId = `${site}/#clinic`

const therapyService = (t) => ({
  '@type': 'MedicalTherapy',
  name: t.name,
  alternateName: [t.shortName, ...(searchNames[t.slug] ?? [])].filter((n) => n !== t.name),
  url: absoluteUrl(`/services/${t.slug}`),
  description: t.summary,
})

export const clinicSchema = () => ({
  '@context': 'https://schema.org',
  '@type': ['MedicalClinic', 'HealthAndBeautyBusiness'],
  '@id': clinicId,
  name: clinic.fullName,
  alternateName: [
    clinic.name,
    clinic.googleProfileName,
    'CFQ Life Banjara Hills',
    'Center for Quality Life Hyderabad',
  ],
  url: absoluteUrl('/'),
  logo: absoluteUrl('/images/logo-q.png'),
  image: absoluteUrl(DEFAULT_IMAGE),
  description: `Integrative therapy clinic in ${place}: hyperbaric oxygen therapy (HBOT), ozone therapy, IV vitamin C and glutathione, vitamin injections, cryotherapy, far infrared and more.`,
  telephone: clinic.phone.replace(/\s/g, ''),
  email: clinic.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: clinic.address.slice(0, -1).join(', '),
    addressLocality: clinic.city,
    addressRegion: clinic.state,
    postalCode: clinic.postalCode,
    addressCountry: 'IN',
  },
  areaServed: [
    { '@type': 'Place', name: `${clinic.area}, ${clinic.city}` },
    { '@type': 'City', name: clinic.city },
  ],
  hasMap: clinic.mapLink,
  geo: { '@type': 'GeoCoordinates', ...clinic.geo },
  sameAs: [clinic.mapLink],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '18:00',
    },
  ],
  availableService: therapies.map(therapyService),
})

const breadcrumbs = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: absoluteUrl(path),
  })),
})

const faqSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
})

// ── Page meta for every route ────────────────────────────────

const therapyNamesList = therapies.map((t) => t.shortName).join(', ')

export function routeMeta(path) {
  const clean = path.replace(/\/+$/, '') || '/'

  if (clean === '/') {
    return {
      title: `HBOT, Ozone & IV Therapy in ${place} | ${clinic.name}`,
      description: `${clinic.fullName} — integrative therapy clinic in ${place}. HBOT, H2 inhalation, ozone therapy, IV vitamin C & glutathione, B12 & vitamin D injections, cryotherapy, far infrared and Kansa. Book today.`,
      path: '/',
      jsonLd: [clinicSchema(), faqSchema()],
    }
  }

  if (clean === '/services') {
    return {
      title: `Therapies in ${place}: HBOT, Ozone, IV | ${clinic.name}`,
      description: `All ${therapies.length} therapies at ${clinic.name}, ${place}: ${therapyNamesList}. Personalised plans, safety screening first.`,
      path: '/services',
      jsonLd: [
        clinicSchema(),
        breadcrumbs([['Home', '/'], ['Therapies', '/services']]),
      ],
    }
  }

  const therapyMatch = clean.match(/^\/services\/([^/]+)$/)
  if (therapyMatch) {
    const t = getTherapy(therapyMatch[1])
    if (!t) return notFound(clean)
    const also = (searchNames[t.slug] ?? []).slice(0, 2)
    // Add a short acronym people search for, e.g. "Hyperbaric Oxygen Therapy (HBOT)"
    const named = /^[A-Z0-9]{2,6}$/.test(t.shortName) && !t.name.includes(t.shortName)
      ? `${t.name} (${t.shortName})`
      : t.name
    return {
      title: `${named} in ${place} | ${clinic.name}`,
      description: `${t.name} in ${place}${also.length ? ` (${also.join(', ')})` : ''} at ${clinic.name}. ${t.summary}`.slice(0, 300),
      path: clean,
      image: therapyImage(t.slug),
      jsonLd: [
        {
          '@context': 'https://schema.org',
          ...therapyService(t),
          category: categoryLabel(t.category),
          provider: { '@id': clinicId },
          areaServed: { '@type': 'Place', name: place },
        },
        clinicSchema(),
        breadcrumbs([['Home', '/'], ['Therapies', '/services'], [t.name, clean]]),
      ],
    }
  }

  if (clean === '/contact') {
    return {
      title: `Book an Appointment — ${clinic.name}, ${place}`,
      description: `Book HBOT, ozone, IV or any therapy at ${clinic.fullName}, ${clinic.address.join(', ')}. Call ${clinic.phone} or book online.`,
      path: '/contact',
      jsonLd: [clinicSchema(), breadcrumbs([['Home', '/'], ['Contact', '/contact']])],
    }
  }

  if (clean === '/about') {
    return {
      title: `About ${clinic.name} — Therapy Clinic in ${place}`,
      description: `About ${clinic.fullName}: our team, our approach and our clinic in ${place}.`,
      path: '/about',
      jsonLd: [clinicSchema(), breadcrumbs([['Home', '/'], ['About', '/about']])],
    }
  }

  if (clean === '/blog') {
    return {
      title: `Blog — HBOT, Ozone & IV Therapy Guides | ${clinic.name} ${clinic.city}`,
      description: `Guides and articles from ${clinic.name}, ${place}, about HBOT, ozone, IV therapy and more.`,
      path: '/blog',
      jsonLd: [breadcrumbs([['Home', '/'], ['Blog', '/blog']])],
    }
  }

  const postMatch = clean.match(/^\/blog\/([^/]+)$/)
  if (postMatch) {
    const post = posts.find((p) => p.slug === postMatch[1])
    if (!post) return notFound(clean)
    return {
      title: `${post.title} | ${clinic.name} ${clinic.city}`,
      description: post.excerpt,
      path: clean,
      image: blogImage(post.slug),
      type: 'article',
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          url: absoluteUrl(clean),
          image: absoluteUrl(blogImage(post.slug)),
          publisher: { '@id': clinicId },
        },
        breadcrumbs([['Home', '/'], ['Blog', '/blog'], [post.title, clean]]),
      ],
    }
  }

  if (clean === '/shop') {
    return {
      title: `Shop — ${clinic.name}`,
      description: `Wellness products from ${clinic.name}, ${place} — coming soon.`,
      path: '/shop',
      jsonLd: [],
    }
  }

  return notFound(clean)
}

function notFound(path) {
  return {
    title: `Page not found | ${clinic.name}`,
    description: '',
    path,
    noindex: true,
    jsonLd: [],
  }
}

// Every page that should appear in Google (used for sitemap + prerendering)
export const indexablePaths = () => [
  '/',
  '/services',
  ...therapies.map((t) => `/services/${t.slug}`),
  '/contact',
  '/about',
  '/blog',
  ...posts.map((p) => `/blog/${p.slug}`),
]
