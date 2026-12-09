import { useSearchParams } from 'react-router-dom'
import MaterialIcon from '../components/icons/MaterialIcon.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import ContactDetails, { MapEmbed } from '../components/ui/ContactDetails.jsx'
import ContactForm from '../components/forms/LazyContactForm.jsx'
import { usePageMeta } from '../lib/usePageMeta.js'

const notes = [
  'Tell our team about any health conditions and the medicines you take.',
  'Bring any recent reports or scans.',
  'Some therapies need blood tests (for example G6PD) before your first session.',
  'Wear loose, comfortable cotton clothing.',
]

// Contact Us and Book Appointment share this one page.
function Contact() {
  const [params] = useSearchParams()
  const therapy = params.get('therapy') ?? ''
  usePageMeta()

  return (
    <>
      <PageHeader
        eyebrowText="Contact & booking"
        title="Book an appointment or get in touch"
        description="Request an appointment or ask us about a therapy, prices or your first visit. Our team will contact you to confirm."
      />
      <section className="bg-light-surface py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 lg:order-2">
            <ContactForm key={therapy} initialTherapy={therapy} title={null} />
          </div>
          <aside className="lg:col-span-5 lg:order-1 flex flex-col gap-8">
            <ContactDetails />
            <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-low p-6 flex flex-col gap-4">
              <h2 className="font-headline text-headline-sm text-light-on-surface">Before your visit</h2>
              <ul className="flex flex-col gap-3">
                {notes.map((n) => (
                  <li key={n} className="flex gap-3 font-body text-body-sm text-light-on-surface-variant">
                    <MaterialIcon name="check" className="shrink-0 text-light-secondary text-title-md" />
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
      <section className="bg-light-surface pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <MapEmbed className="h-96" />
        </div>
      </section>
    </>
  )
}

export default Contact
