import { request } from '../api/api-client.jsx'

export const bidService = {
  placeBid: (payload) => request('/api/bids', { method: 'POST', body: payload }),
  getBidHistory: (artworkId) => request(`/api/bids/artwork/${artworkId}`),
  getHighestBid: (artworkId) => request(`/api/bids/highest/${artworkId}`),
}

export default bidService
