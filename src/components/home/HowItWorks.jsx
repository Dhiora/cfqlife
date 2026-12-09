import MaterialIcon from '../icons/MaterialIcon.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

const steps = [
  {
    icon: 'event_available',
    title: 'Book an appointment',
    body: 'Request an appointment online, by phone or on WhatsApp.',
  },
  {
    icon: 'forum',
    title: 'Tell us about you',
    body: 'We ask about your health history, medicines and goals, and arrange any tests needed.',
  },
  {
    icon: 'assignment',
    title: 'Get your plan',
    body: 'Our team suggests the therapies, number of sessions and schedule that suit you.',
  },
  {
    icon: 'monitoring',
    title: 'Begin & review',
    body: 'Start your sessions and review your progress with our team along the way.',
  },
]

function HowItWorks() {
  return (
    <section className="bg-light-surface py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-12">
        <SectionHeading
          center
          eyebrowText="How it works"
          title="Your first visit, step by step"
        />
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="relative rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="w-11 h-11 rounded-full bg-light-secondary-container text-light-secondary flex items-center justify-center">
                  <MaterialIcon name={step.icon} />
                </span>
                <span className="font-mono text-mono-sm text-light-outline">
                  0{index + 1}
                </span>
              </div>
              <h3 className="font-title text-title-lg text-light-on-surface">{step.title}</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default HowItWorks
