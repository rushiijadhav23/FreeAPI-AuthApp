const AUTH_BASE_PATH = '/api/v1/users'

async function apiRequest(path, options = {}) {
  const response = await fetch(`${AUTH_BASE_PATH}${path}`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  })

  const payload = await response.json().catch(() => null)

  if (!response.ok || payload?.success === false) {
    throw new Error(
      payload?.message || payload?.errors?.[0]?.message || 'Request failed. Please try again.',
    )
  }

  return payload
}

export async function registerUser(formData) {
  return apiRequest('/register', {
    method: 'POST',
    body: JSON.stringify(formData),
  })
}

export async function loginUser(formData) {
  return apiRequest('/login', {
    method: 'POST',
    body: JSON.stringify(formData),
  })
}

export async function logoutUser() {
  return apiRequest('/logout', { method: 'POST' })
}

export async function getCurrentUser() {
  return apiRequest('/current-user', { method: 'GET' })
}
