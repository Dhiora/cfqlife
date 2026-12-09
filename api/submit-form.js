// Hosting function for POST /api/submit-form (Vercel: files in /api become endpoints).
import { handleSubmitRequest } from '../server/googleFormProxy.js'

export function POST(request) {
  return handleSubmitRequest(request)
}
