// The Node.js API in server/, hosted on Render (the React site stays on GitHub Pages).
// For local work, run the server with `npm start` in server/ and create .env.local with
//   VITE_API_URL=http://localhost:4000
export const API_URL = (import.meta.env.VITE_API_URL || 'https://kahlensreactportfolio-api.onrender.com').replace(/\/$/, '')

// fetch() that gives up after `ms` milliseconds
async function request(path, options = {}, ms = 60000) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), ms)
  try {
    return await fetch(`${API_URL}${path}`, { ...options, signal: controller.signal })
  } finally {
    clearTimeout(timer)
  }
}

// Render's free plan puts the server to sleep after 15 idle minutes, so the
// Contact page calls this as soon as it opens to start waking it up.
export async function checkHealth() {
  const res = await request('/api/health', {}, 60000)
  if (!res.ok) throw new Error(`Health check failed (${res.status})`)
  return res.json()
}

// Resolves with the server's reply, or throws an Error with .fieldErrors when the server rejects a field
export async function sendContactMessage(message) {
  const res = await request('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(message),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw Object.assign(new Error(data.error || `The server replied with ${res.status}`), { fieldErrors: data.errors })
  }
  return data
}
