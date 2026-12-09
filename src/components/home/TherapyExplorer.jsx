import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import MaterialIcon from '../icons/MaterialIcon.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import TherapyCard from '../ui/TherapyCard.jsx'
import { categories, therapies } from '../../data/therapies.js'

function TherapyExplorer() {
  const [active, setActive] = useState('all')
  const shown = active === 'all' ? therapies : therapies.filter((t) => t.category === active)
  const tabs = [{ id: 'all', label: `All (${therapies.length})` }, ...categories]

  return (
    <section className="bg-light-surface-container-low border-y border-light-outline-variant py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrowText="Our Therapies"
            title={`${therapies.length} therapies, one personalised plan`}
            description="Choose a therapy to learn how it works, what a session is like and who it is suitable for."
          />
          <Button asChild variant="link" size="link" className="shrink-0 self-start md:self-auto">
            <Link to="/services">
              View all therapies
              <MaterialIcon name="arrow_forward" className="text-title-md" />
            </Link>
          </Button>
        </div>

        <div
          role="tablist"
          aria-label="Therapy categories"
          className="-mx-5 px-5 flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible"
        >
          {tabs.map((tab) => {
            const selected = active === tab.id
            return (
              <Button
                key={tab.id}
                role="tab"
                aria-selected={selected}
                size="sm"
                variant={selected ? 'default' : 'outline'}
                className={`shrink-0 ${selected ? '' : 'border-border hover:border-light-secondary'}`}
                onClick={() => setActive(tab.id)}
              >
                {tab.label}
              </Button>
            )
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
          {shown.map((therapy) => (
            <TherapyCard key={therapy.slug} therapy={therapy} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default TherapyExplorer
