import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { routeMeta } from '../data/seo.js'
import { headTags } from './seoHead.js'

// Keeps <head> (title, description, canonical, social and structured data)
// in step with the current page. Content comes from src/data/seo.js.
export function usePageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const h = headTags(routeMeta(pathname))
    document.title = h.title

    for (const [attr, key, value] of h.meta) {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`)
      if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attr, key)
        document.head.appendChild(el)
      }
      el.setAttribute('content', value ?? '')
    }

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (h.canonical) {
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.rel = 'canonical'
        document.head.appendChild(canonical)
      }
      canonical.href = h.canonical
    } else {
      canonical?.remove()
    }

    let ld = document.getElementById('seo-jsonld')
    if (h.jsonLd.length) {
      if (!ld) {
        ld = document.createElement('script')
        ld.type = 'application/ld+json'
        ld.id = 'seo-jsonld'
        document.head.appendChild(ld)
      }
      ld.textContent = JSON.stringify(h.jsonLd)
    } else {
      ld?.remove()
    }
  }, [pathname])
}
