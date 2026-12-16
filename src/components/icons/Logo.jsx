function Logo({ className = '' }) {
  return (
    <img
      src="/images/logo-q.png"
      alt=""
      width="48"
      height="38"
      aria-hidden="true"
      className={`h-10 w-auto object-contain ${className}`.trim()}
    />
  )
}

export default Logo
