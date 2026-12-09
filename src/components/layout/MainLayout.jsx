import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import WhatsAppButton from '../ui/WhatsAppButton.jsx'
import { initAnalytics, trackPageView } from '../../lib/analytics.js'

// Scroll to top on page change, or to #section when the URL has a hash.
function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

// Sends a Google Analytics page view on every page change.
function AnalyticsTracker() {
  const { pathname, search } = useLocation()

  useEffect(() => {
    initAnalytics()
  }, [])

  useEffect(() => {
    // Wait a moment so the page title is updated first
    const t = setTimeout(() => trackPageView(pathname + search), 0)
    return () => clearTimeout(t)
  }, [pathname, search])

  return null
}

function MainLayout() {
  return (
    <div className="bg-light-surface text-light-on-surface font-body antialiased min-h-screen flex flex-col overflow-x-clip">
      <ScrollManager />
      <AnalyticsTracker />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-light-primary focus:text-light-on-primary focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default MainLayout
