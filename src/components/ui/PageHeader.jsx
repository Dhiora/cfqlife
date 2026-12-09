import { eyebrow } from '../../lib/ui.js'

function PageHeader({ eyebrowText, title, description }) {
  return (
    <section className="bg-light-surface-container-low border-b border-light-outline-variant py-14 md:py-20">
      <div className="max-w-7xl mx-auto px-5 md:px-8 flex flex-col gap-4">
        {eyebrowText && <span className={eyebrow}>{eyebrowText}</span>}
        <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface max-w-3xl text-balance">
          {title}
        </h1>
        {description && (
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
            {description}
          </p>
        )}
      </div>
    </section>
  )
}

export default PageHeader
