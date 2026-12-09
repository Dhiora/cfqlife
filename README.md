# CFQ Life

React (JSX) website for **CFQ Life — Center for Quality Life**.

## Run locally

```bash
npm install
npm run dev      # development
npm run build    # production build in dist/
```

## Before going live — fill these in

1. **`src/data/clinic.js`**: city, address, phone, WhatsApp, email, hours, Google Map links, team.
   Anything still in `[brackets]` shows on the site as-is.
   - Set `whatsapp` (e.g. `'919876543210'`) and the booking + contact forms send requests to WhatsApp, and a floating WhatsApp button appears.
   - If WhatsApp is empty but `email` is set, forms open the visitor’s email app instead.
2. **About page story**: `src/pages/About.jsx` (marked `TODO`).
3. **Photos**: see below. Until a photo exists, its slot shows a plain image icon.

## Photos

Put JPGs in `public/images/` using exactly these names. Use 4:3 landscape
(about 1600×1200) unless noted, compressed to under ~300 KB.

| File | Used on |
|---|---|
| `hero.jpg` | Home hero |
| `og-image.jpg` (1200×630) | Link previews on WhatsApp / social |
| `clinic/welcome.jpg` (4:5 portrait) | Home — Why CFQ Life |
| `clinic/about.jpg` | About — story |
| `clinic/reception.jpg`, `hbot-room.jpg`, `iv-lounge.jpg`, `cryo-room.jpg`, `ozone-room.jpg`, `exterior.jpg` | About — gallery |
| `team/team-1.jpg` … `team-3.jpg` (4:5 portrait) | About — team |
| `blog/<post-slug>.jpg` (16:9) | Blog cards and articles |
| `therapies/<slug>.jpg` | Therapy cards and detail pages |

Therapy slugs: `hyperbaric-oxygen-therapy`, `molecular-hydrogen-h2-inhalation`, `cryotherapy`, `far-infrared-therapy`,
`ozone-sauna-therapy`, `kansa-therapy`, `iv-vitamin-c`, `ozonated-iv-saline` (uses the IV Vitamin C photo), `iv-glutathione`,
`vitamin-b12-injection`, `vitamin-d-injection`, `ozone-bagging`, `ozone-cupping`,
`ozone-funneling`.

## Editing content

| What | File |
|---|---|
| Therapies, options, durations, suitability | `src/data/therapies.js` |
| FAQs | `src/data/faqs.js` |
| Blog articles | `src/data/posts.js` |
| Navigation | `src/data/nav.js` |

## SEO

- Page titles, descriptions and Google structured data: `src/data/seo.js`
  (every therapy page is titled "<Therapy> in Banjara Hills, Hyderabad").
  Extra search names per therapy (e.g. "vitamin C drip") are in `searchNames` there.
- `clinic.website` in `src/data/clinic.js` **must be the live domain**: it is used
  for canonical links, link previews and the sitemap.
- `npm run build` also runs `scripts/prerender.js`, which writes a separate HTML file
  per page (with its title and description already in it), plus `sitemap.xml`,
  `robots.txt` and `404.html`.
- After launch: submit `https://<domain>/sitemap.xml` in Google Search Console.

## UI components (shadcn/ui)

Buttons and form controls use [shadcn/ui](https://ui.shadcn.com) components in
`src/components/ui/` (lowercase files: `button`, `input`, `textarea`, `label`,
`select`, `radio-group`, `checkbox`, `form`). Their colours come from the CSS
variables in `src/index.css`, mapped to the CFQ Life palette.

```jsx
import { Button } from '@/components/ui/button'

<Button>Primary</Button>
<Button variant="outline">Outline</Button>
<Button variant="inverse">On dark backgrounds</Button>
<Button variant="link" size="link">Text link</Button>
<Button asChild><Link to="/contact">As a router link</Link></Button>
```

Add more components with the CLI (Tailwind v3 compatible version):
`npx shadcn@2.3.0 add dialog`

The contact/booking form uses react-hook-form + zod (`src/components/forms/ContactForm.jsx`).

## Pages

`/` · `/about` · `/services` · `/services/:slug` (one page per therapy) · `/book` ·
`/contact` · `/blog` · `/blog/:slug` · `/shop` (coming soon)

## Hosting note

This is a single-page app. Configure the host to serve `index.html` for all
routes (Netlify: `_redirects` with `/* /index.html 200`; Vercel does this by default
for Vite).
