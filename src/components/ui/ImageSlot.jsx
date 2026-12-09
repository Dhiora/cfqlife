import { useState } from 'react'
import MaterialIcon from '../icons/MaterialIcon.jsx'

// Shows the photo at `src`. If the file isn't there yet, shows a plain
// placeholder with an image icon (see README for the file names to add).
// `aspect` sets the box size, e.g. 'aspect-[4/3]' or 'h-56 sm:h-auto sm:aspect-[4/3]'.
function ImageSlot({
  src,
  alt,
  className = '',
  aspect = 'aspect-[4/3]',
  eager = false,
}) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${aspect} w-full bg-light-surface-container flex flex-col items-center justify-center gap-2 p-3 text-center overflow-hidden ${className}`}
      >
        <MaterialIcon name="image" className="text-headline-md text-light-outline" />
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`${aspect} w-full object-cover ${className}`}
    />
  )
}

export default ImageSlot
