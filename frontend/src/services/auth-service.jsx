import { request } from '../api/api-client.jsx'

export const authService = {
  register: (payload) => request('/api/Auth/register', { method: 'POST', body: payload }),
  login: (payload) => request('/api/Auth/login', { method: 'POST', body: payload }),
  logout: () => request('/api/Auth/logout', { method: 'POST' }),
}

export default authService
