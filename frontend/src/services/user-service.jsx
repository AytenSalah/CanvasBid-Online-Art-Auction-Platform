import { request } from '../api/api-client.jsx'

export const userService = {
  getMyProfile: () => request('/api/Users/MyProfile'),
  getUserById: (id) => request(`/api/Users/${id}`),
  getAllArtists: () => request('/api/Users/artists'),
  getAllBuyers: () => request('/api/Users/buyers'),
  deactivateUser: (id) => request(`/api/Users/${id}/deactivate`, { method: 'PUT' }),
}

export default userService
