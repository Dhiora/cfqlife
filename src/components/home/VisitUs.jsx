import SectionHeading from '../ui/SectionHeading.jsx'
import ContactDetails, { MapEmbed } from '../ui/ContactDetails.jsx'
import ContactForm from '../forms/LazyContactForm.jsx'

function VisitUs() {
  return (
    <section id="contact" className="scroll-mt-24 bg-light-surface py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-10">
        <SectionHeading
          eyebrowText="Contact us"
          title="Book an appointment or get in touch"
          description="Request an appointment or ask us about a therapy, prices or your first visit. Our team will contact you to confirm."
        />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 flex flex-col gap-8">
            <ContactDetails />
            <MapEmbed className="h-64" />
          </div>
          <div className="lg:col-span-7">
            <ContactForm title={null} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default VisitUs
