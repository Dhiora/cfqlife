import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { primaryNav } from '../../data/nav.js'
import { therapies } from '../../data/therapies.js'
import { clinic } from '../../data/clinic.js'

const linkClass =
  'font-body text-body-sm text-light-inverse-on-surface hover:text-light-inverse-primary transition-colors duration-state-change'
const year = new Date().getFullYear()
const headingClass = 'font-label text-label-md uppercase tracking-wide text-light-on-primary'

function Footer() {
  return (
    <footer className="bg-light-primary text-light-inverse-on-surface">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-3 flex flex-col gap-3">
          <span className="font-title text-title-lg tracking-[0.2em] uppercase text-light-on-primary">
            CFQ Life
          </span>
          <p className="font-body text-body-sm text-light-inverse-primary">
            Center for Quality Life — integrative wellness therapies in {clinic.area}, {clinic.city}.
          </p>
          <Button asChild size="sm" className="mt-2 self-start">
            <Link to="/contact">Book Appointment</Link>
          </Button>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-2.5">
          <h3 className={headingClass}>Clinic</h3>
          {primaryNav
            .filter((item) => item.to !== '/')
            .map((item) => (
              <Link key={item.to} to={item.to} className={linkClass}>
                {item.label}
              </Link>
            ))}
        </div>

        <div className="lg:col-span-4 flex flex-col gap-2.5">
          <h3 className={headingClass}>Therapies</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
            {therapies.map((t) => (
              <Link key={t.slug} to={`/services/${t.slug}`} className={linkClass}>
                {t.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-2.5">
          <h3 className={headingClass}>Visit us</h3>
          <address className="not-italic font-body text-body-sm text-light-inverse-on-surface">
            {clinic.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          {clinic.phoneHref ? (
            <a href={clinic.phoneHref} className={linkClass}>
              {clinic.phone}
            </a>
          ) : (
            <p className="font-body text-body-sm">{clinic.phone}</p>
          )}
          {clinic.whatsapp && (
            <a
              href={`https://wa.me/${clinic.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              WhatsApp: {clinic.whatsappDisplay}
            </a>
          )}
          <p className="font-body text-body-sm">{clinic.email}</p>
          {clinic.hours.map((h) => (
            <p key={h.days} className="font-body text-body-sm text-light-inverse-primary tabular-nums">
              {h.days}: {h.time}
            </p>
          ))}
        </div>
      </div>

      <div className="border-t border-light-secondary">
        <div className="max-w-7xl mx-auto px-5 md:px-8 pt-6 pb-24 md:pb-6 flex flex-col gap-3">
          <p className="font-body text-body-sm text-light-inverse-primary max-w-4xl">
            Medical disclaimer: information on this website is for general education
            and is not a substitute for medical advice. If you have a medical condition,
            please check with your own doctor before starting a therapy. Individual
            results vary.
          </p>
          <p className="font-body text-body-sm text-light-inverse-primary">
            © {year} {clinic.fullName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
