import MaterialIcon from '../components/icons/MaterialIcon.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import ImageSlot from '../components/ui/ImageSlot.jsx'
import CtaBand from '../components/ui/CtaBand.jsx'
import { clinic } from '../data/clinic.js'
import { therapies } from '../data/therapies.js'
import { usePageMeta } from '../lib/usePageMeta.js'

const values = [
  {
    icon: 'assignment_ind',
    title: 'You come first',
    body: 'We ask about your health, medicines and goals before any therapy, so your plan suits you.',
  },
  {
    icon: 'health_and_safety',
    title: 'Safety without shortcuts',
    body: 'We screen for contraindications and order tests where needed, and we will tell you honestly if a therapy is not right for you.',
  },
  {
    icon: 'person_heart',
    title: 'Care that listens',
    body: 'Unhurried appointments, clear explanations and a plan you understand before you start.',
  },
  {
    icon: 'spa',
    title: 'A calm place to heal',
    body: 'A quiet, comfortable clinic designed so sessions feel restful rather than clinical.',
  },
]

const gallery = [
  { src: '/images/clinic/exterior.jpg', alt: 'CFQ Life clinic entrance' },
  { src: '/images/clinic/storefront.jpg', alt: 'CFQ Life storefront' },
  { src: '/images/clinic/brand-board.jpg', alt: 'Center for Quality Life board' },
  { src: '/images/clinic/welcome.jpg', alt: 'Clinic waiting area' },
  { src: '/images/clinic/hbot-room.jpg', alt: 'Hyperbaric oxygen therapy chambers' },
  { src: '/images/clinic/iv-lounge.jpg', alt: 'IV therapy lounge' },
  { src: '/images/clinic/cryo-room.jpg', alt: 'Cryotherapy cabin' },
  { src: '/images/clinic/ozone-room.jpg', alt: 'Ozone therapy pod' },
  { src: '/images/clinic/treatment-room.jpg', alt: 'Treatment room' },
  { src: '/images/clinic/terrace.jpg', alt: 'Clinic terrace' },
  { src: '/images/clinic/lounge.jpg', alt: 'Outdoor lounge' },
]

function About() {
  usePageMeta()

  return (
    <>
      <PageHeader
        eyebrowText="About CFQ Life"
        title="Center for Quality Life"
        description={`An integrative wellness clinic in ${clinic.area}, ${clinic.city}, bringing ${therapies.length} oxygen, ozone, IV, vitamin injection and recovery therapies under one roof.`}
      />

      <section className="bg-light-surface py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 rounded-xl overflow-hidden border border-light-outline-variant">
            <ImageSlot
              src="/images/clinic/about.jpg"
              alt="Inside the CFQ Life clinic"
              aspect="h-56 sm:h-auto sm:aspect-[4/3]"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col gap-5">
            <SectionHeading eyebrowText="Our story" title="Why we started CFQ Life" />
            {/* TODO: replace with the clinic’s own story */}
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              CFQ Life was founded to make therapies such as hyperbaric oxygen, medical
              ozone and IV nutrition available in one place, delivered with the care and
              safety of a medical clinic.
            </p>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              We believe good care starts with listening. That’s why every programme begins
              with a conversation about your health and goals, and why our team takes the time to explain each therapy,
              what it involves and what to expect.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-light-surface-container-low border-y border-light-outline-variant py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-10">
          <SectionHeading center eyebrowText="Our approach" title="What guides our care" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-3"
              >
                <MaterialIcon name={v.icon} className="text-headline-md text-light-secondary" />
                <h3 className="font-title text-title-lg text-light-on-surface">{v.title}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team section hidden for now
      <section className="bg-light-surface py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-10">
          <SectionHeading
            eyebrowText="Our team"
            title="Meet the people behind your care"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {clinic.team.map((member, i) => (
              <article key={`${member.name}-${i}`} className="flex flex-col gap-4">
                <div className="rounded-xl overflow-hidden border border-light-outline-variant">
                  <ImageSlot src={member.image} alt={member.name} aspect="aspect-[4/5]" />
                </div>
                <div>
                  <h3 className="font-headline text-headline-sm text-light-on-surface">{member.name}</h3>
                  <p className="font-label text-label-md text-light-secondary">{member.role}</p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">{member.credentials}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      */}

      <section className="bg-light-surface-container-low border-t border-light-outline-variant py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-10">
          <SectionHeading eyebrowText="Our clinic" title="Take a look inside" />
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {gallery.map((g) => (
              <div key={g.src} className="rounded-lg overflow-hidden border border-light-outline-variant">
                <ImageSlot src={g.src} alt={g.alt} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}

export default About
