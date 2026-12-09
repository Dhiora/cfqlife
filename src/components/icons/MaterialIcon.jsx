function MaterialIcon({ name, className = '', ariaHidden = true }) {
  return (
    <span
      className={`material-symbols-outlined ${className}`.trim()}
      aria-hidden={ariaHidden}
    >
      {name}
    </span>
  )
}

export default MaterialIcon
