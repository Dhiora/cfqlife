import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import MaterialIcon from '../icons/MaterialIcon.jsx'
import ImageSlot from '../ui/ImageSlot.jsx'
import { eyebrow } from '../../lib/ui.js'
import { therapies } from '../../data/therapies.js'

const reasons = [
  {
    icon: 'assignment_ind',
    title: 'Your health, reviewed first',
    body: 'Before your first session we ask about your health history, medicines and goals, so your plan suits you.',
  },
  {
    icon: 'health_and_safety',
    title: 'Safety screening first',
    body: 'We check for anything that makes a therapy unsuitable — including tests such as G6PD before high-dose Vitamin C and ozone.',
  },
  {
    icon: 'tune',
    title: 'Plans made for you',
    body: 'Therapies, number of sessions and schedule are chosen for your health and goals — not sold as one-size-fits-all packages.',
  },
  {
    icon: 'apartment',
    title: `${therapies.length} therapies, one place`,
    body: 'Oxygen, ozone, IV, vitamin injection and recovery therapies under one roof, so combined programmes are simple.',
  },
]

function WhyChoose() {
  return (
    <section className="bg-light-surface-container-low border-y border-light-outline-variant py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5">
          <div className="rounded-xl overflow-hidden border border-light-outline-variant">
            <ImageSlot
              src="/images/clinic/welcome.jpg"
              alt="Our team at CFQ Life"
              aspect="h-60 sm:h-auto sm:aspect-[4/5]"
            />
          </div>
        </div>
        <div className="lg:col-span-7 flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className={eyebrow}>Why CFQ Life</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Careful, personal care in a calm setting.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {reasons.map((reason) => (
              <div key={reason.title} className="flex flex-col gap-2">
                <MaterialIcon name={reason.icon} className="text-headline-sm text-light-secondary" />
                <h3 className="font-title text-title-md text-light-on-surface">{reason.title}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">{reason.body}</p>
              </div>
            ))}
          </div>
          <Button asChild variant="link" size="link" className="self-start">
            <Link to="/about">
              About our clinic
              <MaterialIcon name="arrow_forward" className="text-title-md" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

export default WhyChoose
