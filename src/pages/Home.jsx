import Hero from '../components/home/Hero.jsx'
import TherapyExplorer from '../components/home/TherapyExplorer.jsx'
import HowItWorks from '../components/home/HowItWorks.jsx'
import WhyChoose from '../components/home/WhyChoose.jsx'
import VisitUs from '../components/home/VisitUs.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import FaqList from '../components/ui/FaqList.jsx'
import CtaBand from '../components/ui/CtaBand.jsx'
import { faqs } from '../data/faqs.js'
import { usePageMeta } from '../lib/usePageMeta.js'

function Home() {
  usePageMeta()

  return (
    <>
      <Hero />
      <TherapyExplorer />
      <HowItWorks />
      <WhyChoose />
      <section className="bg-light-surface py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-5 md:px-8 flex flex-col gap-8">
          <SectionHeading center eyebrowText="Questions" title="Frequently asked questions" />
          <FaqList items={faqs} />
        </div>
      </section>
      <CtaBand to="/#contact" />
      <VisitUs />
    </>
  )
}

export default Home
