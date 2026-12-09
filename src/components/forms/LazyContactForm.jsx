import { lazy, Suspense } from 'react'

// Loads the form code (react-hook-form, zod, Radix) only when it renders,
// keeping the first page load light.
const ContactForm = lazy(() => import('./ContactForm.jsx'))

function LazyContactForm(props) {
  return (
    <Suspense
      fallback={<div className="rounded-xl border border-border bg-card min-h-[560px] animate-pulse" />}
    >
      <ContactForm {...props} />
    </Suspense>
  )
}

export default LazyContactForm
