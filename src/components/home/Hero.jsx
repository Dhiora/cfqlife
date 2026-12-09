import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import MaterialIcon from '../icons/MaterialIcon.jsx'
import ImageSlot from '../ui/ImageSlot.jsx'
import { therapies } from '../../data/therapies.js'
import { clinic } from '../../data/clinic.js'
import { eyebrow } from '../../lib/ui.js'

const facts = [
  { icon: 'tune', label: 'Personalised therapy plans' },
  { icon: 'category', label: `${therapies.length} therapies, one clinic` },
  { icon: 'family_restroom', label: 'Programmes for adults & children' },
]

function Hero() {
  return (
    <section className="bg-light-surface pt-5 pb-14 md:py-20">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-7 md:gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col gap-6">
          <span className={eyebrow}>Integrative Therapy Clinic · {clinic.area}, {clinic.city}</span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Hyperbaric oxygen, ozone & IV therapies — planned around you.
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            From HBOT and H2 inhalation to ozone, IV vitamin C, cryotherapy and Kansa
            therapy, CFQ Life brings {therapies.length} therapies together under one
            roof in {clinic.area}, {clinic.city}.
            Our team will help you choose the right therapies for you.
          </p>
          <div className="grid grid-cols-1 gap-3 pt-1 sm:flex sm:flex-wrap sm:items-center">
            <Button asChild>
              <Link to="/#contact">
                Book Appointment
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/services">
                Explore Therapies
              </Link>
            </Button>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-light-outline-variant">
            {facts.map((fact) => (
              <li key={fact.label} className="flex items-center sm:items-start sm:flex-col gap-2">
                <MaterialIcon name={fact.icon} className="text-headline-sm text-light-secondary" />
                <span className="font-body text-body-sm text-light-on-surface">{fact.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="order-first lg:order-none lg:col-span-6">
          <div className="rounded-xl overflow-hidden border border-light-outline-variant">
            <ImageSlot
              src="/images/hero.jpg"
              alt="Hyperbaric oxygen chamber at CFQ Life"
              aspect="h-56 sm:h-auto sm:aspect-[4/3]"
              eager
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
