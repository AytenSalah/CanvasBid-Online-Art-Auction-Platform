import { request } from '../api/api-client.jsx'

export const adminService = {
  listPendingArtworks: () => request('/api/admin/artworks/pending'),
  approveArtwork: (id) => request(`/api/artworks/${id}/approve`, { method: 'POST' }),
  rejectArtwork: (id) => request(`/api/artworks/${id}/reject`, { method: 'POST' }),

  listPendingArtists: () => request('/api/admin/artists/pending'),
  approveArtist: (id) => request(`/api/admin/artists/${id}/approve`, { method: 'POST' }),
  rejectArtist: (id) => request(`/api/admin/artists/${id}/reject`, { method: 'POST' }),
  
  getAdminStats: () => request('/api/admin/stats'),
}

export default adminService
