import { eyebrow } from '../../lib/ui.js'

function SectionHeading({ eyebrowText, title, description, center = false }) {
  return (
    <div className={`flex flex-col gap-2 ${center ? 'text-center items-center mx-auto' : ''} max-w-2xl`}>
      {eyebrowText && <span className={eyebrow}>{eyebrowText}</span>}
      <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
        {title}
      </h2>
      {description && (
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty mt-1">
          {description}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
