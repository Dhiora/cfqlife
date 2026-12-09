import MaterialIcon from '../icons/MaterialIcon.jsx'
import { clinic } from '../../data/clinic.js'

// Each row gets its own colour from the site palette
const tones = {
  green: 'bg-light-secondary-container text-light-secondary',
  gold: 'bg-light-tertiary-container text-light-tertiary',
  mint: 'bg-light-primary-container text-light-primary',
}

function Row({ icon, title, tone = 'green', children }) {
  return (
    <div className="flex items-start gap-4">
      <span
        className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${tones[tone]}`}
      >
        <MaterialIcon name={icon} />
      </span>
      <div className="flex flex-col gap-1">
        <h3 className="font-label text-label-md uppercase tracking-wider text-light-secondary">
          {title}
        </h3>
        <div className="font-body text-body-md font-bold text-light-on-surface flex flex-col gap-0.5">
          {children}
        </div>
      </div>
    </div>
  )
}

const actionLink =
  'inline-flex items-center gap-1 font-label text-label-md font-bold text-light-tertiary hover:text-light-primary underline-offset-4 hover:underline'

function ContactDetails() {
  return (
    <div className="flex flex-col gap-6">
      <Row icon="location_on" title="Address" tone="green">
        {clinic.address.map((line) => (
          <p key={line}>{line}</p>
        ))}
        {clinic.mapLink && (
          <a
            href={clinic.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`${actionLink} pt-1`}
          >
            Get directions
            <MaterialIcon name="arrow_outward" className="text-title-sm" />
          </a>
        )}
      </Row>
      <Row icon="call" title="Phone" tone="gold">
        {clinic.phoneHref ? (
          <a
            href={clinic.phoneHref}
            className="text-title-md text-light-primary tabular-nums hover:text-light-secondary"
          >
            {clinic.phone}
          </a>
        ) : (
          <p className="text-title-md tabular-nums">{clinic.phone}</p>
        )}
        {clinic.whatsapp && (
          <a
            href={`https://wa.me/${clinic.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 tabular-nums text-[#1E7A46] hover:text-light-primary"
          >
            <span className="h-2 w-2 rounded-full bg-[#25D366]" aria-hidden="true" />
            WhatsApp: {clinic.whatsappDisplay}
          </a>
        )}
      </Row>
      <Row icon="mail" title="Email" tone="mint">
        {clinic.email.startsWith('[') ? (
          <p>{clinic.email}</p>
        ) : (
          <a href={`mailto:${clinic.email}`} className="text-light-primary hover:text-light-secondary">
            {clinic.email}
          </a>
        )}
      </Row>
      <Row icon="schedule" title="Clinic hours" tone="gold">
        {clinic.hours.map((h) => (
          <p key={h.days} className="tabular-nums">
            {h.days}:{' '}
            <span className={h.time === 'Closed' ? 'text-destructive' : 'text-light-secondary'}>
              {h.time}
            </span>
          </p>
        ))}
      </Row>
    </div>
  )
}

export function MapEmbed({ className = '' }) {
  if (clinic.mapEmbedUrl) {
    return (
      <iframe
        title={`Map to ${clinic.name}`}
        src={clinic.mapEmbedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className={`w-full rounded-xl border border-light-outline-variant ${className}`}
      />
    )
  }
  return (
    <div
      className={`w-full rounded-xl border border-dashed border-light-outline bg-light-surface-container flex flex-col items-center justify-center gap-2 p-6 text-center ${className}`}
    >
      <MaterialIcon name="map" className="text-headline-md text-light-outline" />
      <p className="font-body text-body-sm text-light-on-surface-variant">Map</p>
    </div>
  )
}

export default ContactDetails
