// ─────────────────────────────────────────────────────────────
//  GOOGLE FORM — where website booking/contact requests are sent.
//
//  formId: the long ID from your form's share link:
//    https://docs.google.com/forms/d/e/<THIS PART>/viewform
//  While formId is '', requests go to WhatsApp / email instead.
//
//  entries: the "entry.NNN" number for each question in the form.
//  Leave a number '' if the form has no such question.
// ─────────────────────────────────────────────────────────────

export const googleForm = {
  formId: '1FAIpQLSedcMg5xxsGd7YUt6zmh68C9OGKmtMsG5wUpWWsDerb09mbVw',

  entries: {
    name: '1492541855', //       Full Name *
    phone: '1761825366', //      Phone / WhatsApp *
    email: '1498881984', //      Email
    help: '1578591491', //       How can we help?
    date: '382755123', //        Preferred Date (sent as _year/_month/_day)
    firstVisit: '119939536', //  Is this your first visit? (Yes / No)
    heardFrom: '1758268492', //  How did you hear About us
    additional: '717472673', //  Additional appointment questions
  },

  // Must match the dropdown choices in the Google Form exactly (same spelling),
  // or Google will not save the response.
  heardFromOptions: [
    'Instagram/FaceBook',
    'Google Search / Maps',
    'WhatsApp',
    'YouTube',
    'Friends / Family / Referral',
    'Other',
  ],
}

export const googleFormEnabled = () => Boolean(googleForm.formId)

// Sends one response to the Google Form through our own /api/submit-form,
// which forwards it to Google and reports Google's status.
// Resolves only when Google answers 200; otherwise throws (shown as "failed").
export async function submitGoogleForm(values) {
  const { entries } = googleForm
  const body = new URLSearchParams()
  const put = (key, value) => {
    if (entries[key] && value) body.append(`entry.${entries[key]}`, value)
  }

  // If the form has no "Additional questions" field, add that text to "How can we help?"
  const help = entries.additional
    ? values.help
    : [values.help, values.additional].filter(Boolean).join('\n\n')

  put('name', values.name)
  put('phone', values.phone)
  put('email', values.email)
  put('help', help)
  put('firstVisit', values.firstVisit)
  put('heardFrom', values.heardFrom)
  put('additional', values.additional)

  if (entries.date && values.date) {
    const [year, month, day] = values.date.split('-')
    body.append(`entry.${entries.date}_year`, year)
    body.append(`entry.${entries.date}_month`, String(Number(month)))
    body.append(`entry.${entries.date}_day`, String(Number(day)))
  }

  const res = await fetch('/api/submit-form', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  })
  const result = await res.json().catch(() => ({ ok: false, status: res.status }))
  if (!result.ok) throw new Error(`Google Form returned ${result.status}`)
}
