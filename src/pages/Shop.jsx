import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import MaterialIcon from '../components/icons/MaterialIcon.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'

import { usePageMeta } from '../lib/usePageMeta.js'

function Shop() {
  usePageMeta()

  return (
    <>
      <PageHeader eyebrowText="Shop" title="Our online shop is coming soon" />
      <section className="bg-light-surface py-16 md:py-24">
        <div className="max-w-2xl mx-auto px-5 md:px-8 text-center flex flex-col items-center gap-5">
          <span className="w-14 h-14 rounded-full bg-light-secondary-container text-light-secondary flex items-center justify-center">
            <MaterialIcon name="storefront" className="text-headline-sm" />
          </span>
          <p className="font-body text-body-lg text-light-on-surface-variant">
            We’re preparing a range of wellness products to buy online. In the meantime,
            ask our team at the clinic about products we recommend.
          </p>
          <div className="grid w-full grid-cols-1 gap-3 sm:flex sm:w-auto sm:justify-center">
            <Button asChild>
              <Link to="/contact">
                Contact us
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/services">
                Explore therapies
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}

export default Shop
