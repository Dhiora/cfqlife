import { clinic, isPlaceholder } from '../data/clinic.js'

// Sends a booking/contact request through WhatsApp (preferred) or email.
// Returns which channel was used: 'whatsapp' | 'email' | 'none'.
export function sendEnquiry(subject, lines) {
  const text = [subject, '', ...lines.filter(Boolean)].join('\n')

  if (clinic.whatsapp) {
    const url = `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener')
    return 'whatsapp'
  }

  if (!isPlaceholder(clinic.email)) {
    window.location.href = `mailto:${clinic.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(text)}`
    return 'email'
  }

  return 'none'
}
