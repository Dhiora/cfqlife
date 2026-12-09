import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Logo from '../icons/Logo.jsx'
import MaterialIcon from '../icons/MaterialIcon.jsx'
import { primaryNav } from '../../data/nav.js'
import { categories, therapiesByCategory } from '../../data/therapies.js'
import { Button } from '@/components/ui/button'

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const servicesRef = useRef(null)
  const { pathname } = useLocation()

  // Close menus whenever the route changes
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setMobileOpen(false)
    setServicesOpen(false)
  }

  useEffect(() => {
    function onClick(event) {
      if (servicesRef.current && !servicesRef.current.contains(event.target)) {
        setServicesOpen(false)
      }
    }
    function onKey(event) {
      if (event.key === 'Escape') {
        setServicesOpen(false)
        setMobileOpen(false)
      }
    }
    document.addEventListener('click', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  const linkClass = ({ isActive }) =>
    [
      'font-label text-label-lg py-1 border-b-2 transition-colors duration-state-change',
      isActive
        ? 'text-light-secondary border-light-secondary'
        : 'text-light-primary border-transparent hover:text-light-secondary',
    ].join(' ')

  const mobileLinkClass = ({ isActive }) =>
    `font-label text-label-lg ${isActive ? 'text-light-secondary' : 'text-light-primary'}`

  const servicesActive = pathname.startsWith('/services')

  return (
    <header className="sticky top-0 z-40 bg-light-surface-bright/95 backdrop-blur border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-20 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="CFQ Life home">
          <Logo />
          <div className="flex flex-col leading-none gap-1">
            <span className="font-title text-title-lg tracking-[0.2em] text-light-primary uppercase">
              CFQ Life
            </span>
            <span className="font-body text-label-sm text-light-on-surface-variant">
              Center for Quality Life
            </span>
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {primaryNav.map((item) =>
            item.hasDropdown ? (
              <div
                key={item.to}
                className="relative"
                ref={servicesRef}
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-controls="services-menu"
                  className={`inline-flex items-center gap-0.5 font-label text-label-lg py-1 border-b-2 transition-colors duration-state-change ${
                    servicesActive
                      ? 'text-light-secondary border-light-secondary'
                      : 'text-light-primary border-transparent hover:text-light-secondary'
                  }`}
                  onClick={(event) => {
                    event.stopPropagation()
                    setServicesOpen((open) => !open)
                  }}
                >
                  Services
                  <MaterialIcon
                    name="arrow_drop_down"
                    className={`transition-transform duration-state-change ${servicesOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {/* pt-3 keeps hover alive across the gap */}
                <div
                  id="services-menu"
                  className={`${servicesOpen ? 'block' : 'hidden'} absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50`}
                >
                  <div className="w-[760px] rounded-xl bg-light-surface-container-lowest border border-light-outline-variant shadow-xl p-6">
                    <div className="grid grid-cols-3 gap-6">
                      {categories.map((cat) => (
                        <div key={cat.id} className="flex flex-col gap-1">
                          <Link
                            to={`/services#${cat.id}`}
                            className="font-label text-label-sm uppercase tracking-wide text-light-secondary mb-2 hover:text-light-primary"
                          >
                            {cat.label}
                          </Link>
                          {therapiesByCategory(cat.id).map((t) => (
                            <Link
                              key={t.slug}
                              to={`/services/${t.slug}`}
                              className="flex items-center gap-2 rounded-md px-2 py-2 -mx-2 font-body text-body-sm text-light-on-surface hover:bg-light-surface-container-low hover:text-light-secondary transition-colors duration-state-change"
                            >
                              <MaterialIcon name={t.icon} className="text-title-md text-light-secondary" />
                              {t.name}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                    <div className="mt-5 pt-4 border-t border-light-outline-variant flex items-center justify-between">
                      <p className="font-body text-body-sm text-light-on-surface-variant">
                        Not sure which therapy? Our team will help you choose.
                      </p>
                      <Link
                        to="/services"
                        className="inline-flex items-center gap-1 font-label text-label-md text-light-secondary hover:text-light-primary"
                      >
                        View all therapies
                        <MaterialIcon name="arrow_forward" className="text-title-sm" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Button asChild className="hidden sm:inline-flex">
            <Link to="/contact">Book Appointment</Link>
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            className="lg:hidden border-border"
            onClick={() => setMobileOpen((open) => !open)}
          >
            <MaterialIcon name={mobileOpen ? 'close' : 'menu'} />
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-light-outline-variant bg-light-surface-bright px-5 py-6 max-h-[calc(100vh-5rem)] overflow-y-auto"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-4">
            {primaryNav.map((item) =>
              item.hasDropdown ? (
                <div key={item.to} className="flex flex-col gap-3">
                  <NavLink to="/services" end className={mobileLinkClass}>
                    Services
                  </NavLink>
                  <div className="pl-4 flex flex-col gap-4 border-l border-light-outline-variant">
                    {categories.map((cat) => (
                      <div key={cat.id} className="flex flex-col gap-2">
                        <span className="font-label text-label-sm uppercase tracking-wide text-light-secondary">
                          {cat.label}
                        </span>
                        {therapiesByCategory(cat.id).map((t) => (
                          <NavLink
                            key={t.slug}
                            to={`/services/${t.slug}`}
                            className={({ isActive }) =>
                              `font-body text-body-md ${isActive ? 'text-light-secondary' : 'text-light-on-surface-variant'}`
                            }
                          >
                            {t.name}
                          </NavLink>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <NavLink key={item.to} to={item.to} end={item.to === '/'} className={mobileLinkClass}>
                  {item.label}
                </NavLink>
              ),
            )}
            <Button asChild className="mt-2">
              <Link to="/contact">Book Appointment</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header
