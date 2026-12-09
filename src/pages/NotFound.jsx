import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { eyebrow } from '../lib/ui.js'
import { usePageMeta } from '../lib/usePageMeta.js'

function NotFound() {
  usePageMeta()

  return (
    <section className="bg-light-surface py-24 md:py-32">
      <div className="max-w-2xl mx-auto px-5 md:px-8 text-center flex flex-col items-center gap-5">
        <span className={eyebrow}>404</span>
        <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
          We couldn’t find that page
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-variant">
          It may have moved. Try our therapies page or go back home.
        </p>
        <div className="grid w-full grid-cols-1 gap-3 sm:flex sm:w-auto sm:justify-center">
          <Button asChild>
            <Link to="/">
              Back to Home
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/services">
              Our therapies
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

export default NotFound
