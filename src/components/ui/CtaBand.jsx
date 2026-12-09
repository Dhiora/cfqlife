import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

function CtaBand({
  eyebrowText = 'Book your visit',
  title = 'Not sure which therapy is right for you?',
  body = 'Talk to our team. We’ll listen to your goals and help you choose the therapies and schedule that suit you.',
  to = '/contact',
  label = 'Book Appointment',
}) {
  return (
    <section className="bg-light-primary text-light-on-primary py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-5 md:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex flex-col gap-3 max-w-xl">
          <span className="font-label text-label-md uppercase tracking-wide text-light-inverse-primary">
            {eyebrowText}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary text-balance">
            {title}
          </h2>
          <p className="font-body text-body-md text-light-inverse-on-surface">{body}</p>
        </div>
        <Button asChild size="lg" className="w-full md:w-auto">
          <Link to={to}>
            {label}
          </Link>
        </Button>
      </div>
    </section>
  )
}

export default CtaBand
