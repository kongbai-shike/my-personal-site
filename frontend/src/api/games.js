import request from './request'

export function getGames() {
  return request.get('/api/games')
}

export function createGame(payload) {
  return request.post('/api/games', payload)
}

export function updateGame(id, payload) {
  return request.put(`/api/games/${id}`, payload)
}

export function deleteGame(id) {
  return request.delete(`/api/games/${id}`)
}