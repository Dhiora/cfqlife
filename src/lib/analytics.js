import { analytics } from '../data/analytics.js'

// Google Analytics 4. Loads only when a Measurement ID is set, and only on
// the live site (not on localhost), so testing doesn't count as visits.
const id = analytics.measurementId
const enabled =
  Boolean(id) &&
  typeof window !== 'undefined' &&
  !['localhost', '127.0.0.1'].includes(window.location.hostname)

let started = false

function gtag() {
  // gtag needs the real `arguments` object
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments)
}

export function initAnalytics() {
  if (!enabled || started) return
  started = true

  window.dataLayer = window.dataLayer || []
  window.gtag = gtag
  gtag('js', new Date())
  // Page views are sent by trackPageView on every route change
  gtag('config', id, { send_page_view: false })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
  document.head.appendChild(script)

  // Count clicks on call, WhatsApp and map links anywhere on the site
  document.addEventListener('click', (e) => {
    const link = e.target.closest?.('a[href]')
    if (!link) return
    const href = link.getAttribute('href')
    if (href.startsWith('tel:')) trackEvent('click_call')
    else if (href.includes('wa.me/')) trackEvent('click_whatsapp')
    else if (/google\.[a-z.]+\/maps|maps\.google\.|maps\.app\.goo\.gl/.test(href))
      trackEvent('click_directions')
  })
}

export function trackPageView(path) {
  if (!started) return
  gtag('event', 'page_view', {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  })
}

export function trackEvent(name, params = {}) {
  if (!started) return
  gtag('event', name, params)
}
