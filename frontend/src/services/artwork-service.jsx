import { request, buildQuery } from '../api/api-client.jsx'

export const artworkService = {
  getArtworks: () => request('/api/artworks'),
  getArtwork: (id) => request(`/api/artworks/${id}`),
  searchArtworks: (params) => request(`/api/artworks/search${buildQuery(params)}`),
  createArtwork: (payload) => request('/api/artworks', { method: 'POST', body: payload }),
  updateArtwork: (id, payload) => request(`/api/artworks/${id}`, { method: 'PUT', body: payload }),
  deleteArtwork: (id) => request(`/api/artworks/${id}`, { method: 'DELETE' }),
  extendAuction: (id, newEndTime) =>
    request(`/api/artworks/${id}/extend`, { method: 'POST', body: newEndTime }),
}

export default artworkService
