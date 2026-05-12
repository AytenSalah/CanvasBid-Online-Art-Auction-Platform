import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5208'

/** Same key as `STORAGE_TOKEN` in `AuthContext.jsx` — interceptor reads the session token here. */
const TOKEN_STORAGE_KEY = 'cb_token'

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

function isPublicAuthRoute(url) {
  if (!url) return false
  return url.includes('/api/Auth/register') || url.includes('/api/Auth/login')
}

apiClient.interceptors.request.use((config) => {
  if (isPublicAuthRoute(config.url || '')) {
    return config
  }

  const token = localStorage.getItem(TOKEN_STORAGE_KEY)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

function normalizeAxiosError(error) {
  let message = 'An unexpected error occurred'

  if (error.response) {
    const data = error.response.data

    if (data && typeof data === 'object') {
      if (data.details) {
        if (typeof data.details === 'string') {
          message = data.details
        } else if (typeof data.details === 'object') {
          const errorList = Object.values(data.details).flat()
          if (errorList.length > 0) {
            message = errorList.join('. ')
          }
        }
      } else if (data.error) {
        message = data.error
      } else if (data.message) {
        message = data.message
      }
    } else if (typeof data === 'string' && data.trim()) {
      message = data
    }
  } else if (error.message) {
    message = error.message
  }

  message = message.replace(/http[s]?:\/\/[^\s]*/g, '[URL]')
  return new Error(message)
}

apiClient.interceptors.response.use(
  (response) => {
    if (response.status === 204) {
      return { ...response, data: null }
    }
    return response
  },
  (error) => Promise.reject(normalizeAxiosError(error))
)

export function buildQuery(params) {
  const searchParams = new URLSearchParams()
  Object.entries(params || {}).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.set(key, value)
    }
  })
  const query = searchParams.toString()
  return query ? `?${query}` : ''
}

export async function request(path, options = {}) {
  const { method = 'GET', body, headers: extraHeaders } = options

  const config = {
    url: path,
    method,
    headers: { ...extraHeaders },
    data: body !== undefined && body !== null ? body : undefined,
  }

  if (body instanceof FormData) {
    delete config.headers['Content-Type']
  }

  const { data } = await apiClient.request(config)
  return data
}

export const SIGNALR_BASE_URL = import.meta.env.VITE_SIGNALR_URL || API_BASE_URL

export default apiClient
