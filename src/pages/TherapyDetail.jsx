import { Link, useParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import MaterialIcon from '../components/icons/MaterialIcon.jsx'
import ImageSlot from '../components/ui/ImageSlot.jsx'
import TherapyCard from '../components/ui/TherapyCard.jsx'
import CtaBand from '../components/ui/CtaBand.jsx'
import NotFound from './NotFound.jsx'
import {
  categoryLabel,
  getTherapy,
  therapies,
  therapyImage,
} from '../data/therapies.js'
import { clinic } from '../data/clinic.js'
import { eyebrow } from '../lib/ui.js'
import { usePageMeta } from '../lib/usePageMeta.js'

const AT_CONSULT = 'Ask our team'

function TherapyDetail() {
  const { slug } = useParams()
  const therapy = getTherapy(slug)
  usePageMeta()

  if (!therapy) return <NotFound />

  const related = therapies
    .filter((t) => t.category === therapy.category && t.slug !== therapy.slug)
    .slice(0, 3)

  return (
    <>
      {/* Header */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className={eyebrow}>{categoryLabel(therapy.category)}</span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              {therapy.name}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {therapy.summary}
            </p>
            <p className="flex items-center gap-2 font-body text-body-md text-light-on-surface">
              <MaterialIcon name="location_on" className="text-title-md text-light-secondary" />
              Available at our clinic in {clinic.area}, {clinic.city}
            </p>
            <dl className="grid grid-cols-2 gap-4 py-4 border-y border-light-outline-variant">
              <div>
                <dt className="font-label text-label-sm uppercase text-light-on-surface-variant">Session</dt>
                <dd className="font-title text-title-md text-light-on-surface tabular-nums">
                  {therapy.duration ?? AT_CONSULT}
                </dd>
              </div>
              <div>
                <dt className="font-label text-label-sm uppercase text-light-on-surface-variant">Book via</dt>
                <dd className="font-title text-title-md text-light-on-surface">Online or WhatsApp</dd>
              </div>
            </dl>
            <div className="grid grid-cols-1 gap-3 sm:flex sm:flex-wrap">
              <Button asChild>
                <Link to={`/contact?therapy=${therapy.slug}`}>Book this therapy</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/services">
                  All therapies
                </Link>
              </Button>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-light-outline-variant">
              <ImageSlot
                src={therapyImage(therapy.slug)}
                alt={therapy.name}
                aspect="h-56 sm:h-auto sm:aspect-[4/3]"
                eager
              />
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="bg-light-surface py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 flex flex-col gap-14">
            <div className="flex flex-col gap-4">
              <h2 className="font-headline text-headline-md text-light-on-surface">About the therapy</h2>
              {therapy.overview.map((p) => (
                <p key={p} className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  {p}
                </p>
              ))}
            </div>

            {therapy.options.length > 1 && (
              <div className="flex flex-col gap-4">
                <h2 className="font-headline text-headline-md text-light-on-surface">Options available</h2>
                <ul className="rounded-xl border border-light-outline-variant divide-y divide-light-outline-variant bg-light-surface-container-lowest overflow-hidden">
                  {therapy.options.map((opt) => (
                    <li key={opt.name} className="flex items-center justify-between gap-4 px-5 py-4">
                      <div>
                        <p className="font-title text-title-md text-light-on-surface">{opt.name}</p>
                        {opt.note && (
                          <p className="font-body text-body-sm text-light-on-surface-variant">{opt.note}</p>
                        )}
                      </div>
                      <span className="inline-flex items-center gap-1 font-body text-body-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">
                        <MaterialIcon name="schedule" className="text-title-sm" />
                        {opt.duration ?? AT_CONSULT}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-col gap-5">
              <h2 className="font-headline text-headline-md text-light-on-surface">What to expect</h2>
              <ol className="flex flex-col gap-4">
                {therapy.expect.map((step, i) => (
                  <li key={step} className="flex gap-4">
                    <span className="w-8 h-8 shrink-0 rounded-full bg-light-secondary-container text-light-secondary flex items-center justify-center font-label text-label-md">
                      {i + 1}
                    </span>
                    <p className="font-body text-body-md text-light-on-surface-variant pt-1">{step}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-4">
                <h2 className="font-title text-title-lg text-light-on-surface flex items-center gap-2">
                  <MaterialIcon name="check_circle" className="text-light-secondary" />
                  Often chosen for
                </h2>
                <ul className="flex flex-col gap-2.5">
                  {therapy.suitedFor.map((item) => (
                    <li key={item} className="font-body text-body-md text-light-on-surface-variant flex gap-2">
                      <span aria-hidden="true" className="text-light-secondary">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-6 flex flex-col gap-4">
                <h2 className="font-title text-title-lg text-light-on-surface flex items-center gap-2">
                  <MaterialIcon name="error" className="text-light-error" />
                  May not be suitable if you have
                </h2>
                <ul className="flex flex-col gap-2.5">
                  {therapy.notSuitedFor.map((item) => (
                    <li key={item} className="font-body text-body-md text-light-on-surface-variant flex gap-2">
                      <span aria-hidden="true" className="text-light-error">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant -mt-8">
              These lists are not complete. Please tell our team about any health conditions,
              and check with your own doctor if you are unsure.
            </p>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 rounded-xl border border-light-outline-variant bg-light-surface-container-low p-6 flex flex-col gap-4">
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Interested in {therapy.shortName}?
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Book an appointment. Our team will answer your questions and help you plan
                the right number of sessions.
              </p>
              <Button asChild>
                <Link to={`/contact?therapy=${therapy.slug}`}>Book this therapy</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/services">
                  All therapies
                </Link>
              </Button>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-light-surface-container-low border-t border-light-outline-variant py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-8">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Related therapies
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
              {related.map((t) => (
                <TherapyCard key={t.slug} therapy={t} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  )
}

export default TherapyDetail
