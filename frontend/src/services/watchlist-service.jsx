import { request } from '../api/api-client.jsx'

export const watchlistService = {
  getWatchlist: () => request('/api/watchlist'),
  addToWatchlist: (payload) => request('/api/watchlist', { method: 'POST', body: payload }),
  removeFromWatchlist: (artworkId) =>
    request(`/api/watchlist/${artworkId}`, { method: 'DELETE' }),
}

export default watchlistService
