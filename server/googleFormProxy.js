import { googleForm } from '../src/data/googleForm.js'

// Forwards a form submission to Google Forms and reports Google's status.
// Browsers cannot read Google's reply (no CORS), so this runs on the server.
// Only `entry.*` fields are forwarded, and only to the form set in googleForm.js.
export async function forwardToGoogleForm(bodyText) {
  const incoming = new URLSearchParams(bodyText)
  const body = new URLSearchParams()
  for (const [key, value] of incoming) {
    if (/^entry\.\d+(_year|_month|_day)?$/.test(key)) body.append(key, value.slice(0, 2000))
  }

  let status = 0
  try {
    const res = await fetch(
      `https://docs.google.com/forms/d/e/${googleForm.formId}/formResponse`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
        signal: AbortSignal.timeout(15000),
      },
    )
    status = res.status
  } catch {
    status = 0 // network error or timeout
  }
  return { ok: status === 200, status }
}

// Web-standard handler: (Request) => Response. Used by the hosting function.
export async function handleSubmitRequest(request) {
  if (request.method !== 'POST') {
    return Response.json({ ok: false, status: 405 }, { status: 405 })
  }
  const result = await forwardToGoogleForm(await request.text())
  return Response.json(result, { status: result.ok ? 200 : 502 })
}
