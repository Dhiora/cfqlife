function Logo({ className = '' }) {
  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="2"
        y="4"
        width="36"
        height="32"
        rx="10"
        fill="#FFFFFF"
        stroke="#2D5A9E"
        strokeWidth="2"
      />
      <path
        d="M20 10C15.5817 10 12 13.3579 12 17.5C12 21.6421 15.5817 25 20 25C24.4183 25 28 21.6421 28 17.5C28 13.3579 24.4183 10 20 10ZM20 21.8C17.46 21.8 15.4 19.87 15.4 17.5C15.4 15.13 17.46 13.2 20 13.2C22.54 13.2 24.6 15.13 24.6 17.5C24.6 19.87 22.54 21.8 20 21.8Z"
        fill="#C92A2A"
      />
      <path
        d="M22.2 21.2L26.5 25.5L24.2 27.6L19.8 23.2L22.2 21.2Z"
        fill="#C92A2A"
      />
      <text
        x="20"
        y="32"
        textAnchor="middle"
        fill="#2D5A9E"
        fontFamily="Lato, sans-serif"
        fontSize="4.8"
        fontWeight="700"
      >
        Quality Life
      </text>
    </svg>
  )
}

export default Logo
