import { getToken } from '../auth/session.js'
import { HttpError } from './HttpError.js'

async function request(path, { method = 'GET', body, signal } = {}) {
  const headers = {
    Accept: 'application/json',
  }

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }

  const token = getToken()
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  let response
  try {
    response = await fetch('/api' + path, {
      method,
      headers,
      signal,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch (error) {
    if (signal?.aborted) throw error
    throw new HttpError(0, 'Сервер недоступний')
  }

  const isJson = response.headers
    .get('content-type')
    ?.includes('application/json')
  const data = isJson ? await response.json() : null

  if (!response.ok) {
    const message = data?.message || `Помилка ${response.status}`
    throw new HttpError(response.status, message, data)
  }

  return data
}

export const fetchClient = {
  get(path, { signal } = {}) {
    return request(path, { method: 'GET', signal })
  },
  post(path, body, { signal } = {}) {
    return request(path, { method: 'POST', body, signal })
  },
}
