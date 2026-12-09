import { Link } from 'react-router-dom'
import MaterialIcon from '../icons/MaterialIcon.jsx'
import ImageSlot from './ImageSlot.jsx'
import { categoryLabel, therapyImage } from '../../data/therapies.js'

// Mobile: compact row with a fixed 96×96 thumbnail.
// Tablet/desktop (sm+): full card with a 4:3 image.
function TherapyCard({ therapy }) {
  return (
    <Link
      to={`/services/${therapy.slug}`}
      className="group rounded-xl bg-card border border-border overflow-hidden flex flex-row items-center sm:items-stretch sm:flex-col h-[136px] sm:h-full hover:border-light-secondary hover:shadow-lg transition-[border-color,box-shadow] duration-state-change"
    >
      <div className="w-24 h-24 shrink-0 ml-4 rounded-lg overflow-hidden bg-light-surface-container sm:w-full sm:h-auto sm:ml-0 sm:rounded-none">
        <ImageSlot
          src={therapyImage(therapy.slug)}
          alt={therapy.name}
          aspect="h-full sm:h-auto sm:aspect-[4/3]"
          className="group-hover:scale-[1.03] transition-transform duration-surface-enter"
        />
      </div>
      <div className="p-4 sm:p-6 flex flex-col justify-center sm:justify-start flex-1 min-w-0 gap-1 sm:gap-3">
        <div className="flex items-center justify-between gap-3">
          <span className="font-label text-label-sm uppercase tracking-wide text-light-secondary truncate">
            {categoryLabel(therapy.category)}
          </span>
          {therapy.duration && (
            <span className="hidden sm:inline-flex items-center gap-1 font-body text-body-sm text-light-on-surface-variant tabular-nums shrink-0">
              <MaterialIcon name="schedule" className="text-title-sm" />
              {therapy.duration}
            </span>
          )}
        </div>
        <h3 className="font-title text-title-md leading-snug line-clamp-2 sm:line-clamp-none sm:font-headline sm:text-headline-sm text-light-on-surface">
          {therapy.name}
        </h3>
        <p className="font-body text-body-sm text-light-on-surface-variant line-clamp-1 sm:line-clamp-none sm:flex-1">
          {therapy.summary}
        </p>
        <span className="hidden sm:inline-flex items-center gap-1.5 font-label text-label-md text-light-primary group-hover:text-light-secondary pt-1">
          Learn more
          <MaterialIcon
            name="arrow_forward"
            className="text-title-sm group-hover:translate-x-0.5 transition-transform duration-state-change"
          />
        </span>
      </div>
      <MaterialIcon
        name="chevron_right"
        className="sm:hidden mr-3 shrink-0 text-light-outline group-hover:text-light-secondary"
      />
    </Link>
  )
}

export default TherapyCard
