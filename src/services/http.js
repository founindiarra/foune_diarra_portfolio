const API_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')

export const isApiConfigured = API_URL !== ''

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, options)
  if (!response.ok) {
    throw new Error(`Erreur API ${response.status} sur ${path}`)
  }
  return response
}

export async function getJson(path) {
  const response = await request(path, { headers: { Accept: 'application/json' } })
  return response.json()
}

export async function postJson(path, body) {
  await request(path, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}
