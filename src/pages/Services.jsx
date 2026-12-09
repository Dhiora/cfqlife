import PageHeader from '../components/ui/PageHeader.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import TherapyCard from '../components/ui/TherapyCard.jsx'
import CtaBand from '../components/ui/CtaBand.jsx'
import { categories, therapies, therapiesByCategory } from '../data/therapies.js'
import { usePageMeta } from '../lib/usePageMeta.js'

function Services() {
  usePageMeta()

  return (
    <>
      <PageHeader
        eyebrowText={`${therapies.length} therapies`}
        title="Our therapies"
        description="Explore all our therapies. Not sure where to start? Our team will help you choose what suits your health and goals."
      />

      <nav
        aria-label="Therapy categories"
        className="sticky top-20 z-30 bg-light-surface-bright/95 backdrop-blur border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="py-4 font-label text-label-lg text-light-primary hover:text-light-secondary whitespace-nowrap"
            >
              {cat.label}
            </a>
          ))}
        </div>
      </nav>

      {categories.map((cat, index) => (
        <section
          key={cat.id}
          id={cat.id}
          className={`scroll-mt-36 py-16 md:py-20 ${
            index % 2 ? 'bg-light-surface-container-low border-y border-light-outline-variant' : 'bg-light-surface'
          }`}
        >
          <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-10">
            <SectionHeading eyebrowText={`0${index + 1}`} title={cat.label} description={cat.description} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
              {therapiesByCategory(cat.id).map((therapy) => (
                <TherapyCard key={therapy.slug} therapy={therapy} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <CtaBand />
    </>
  )
}

export default Services
