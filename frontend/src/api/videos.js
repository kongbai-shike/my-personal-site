import request from './request'

export function getVideos() {
  return request.get('/api/videos')
}

export function fetchBilibiliInfo(payload) {
  return request.post('/api/videos/fetch-from-bilibili', payload)
}

export function createVideo(payload) {
  return request.post('/api/videos', payload)
}

export function updateVideo(id, payload) {
  return request.put(`/api/videos/${id}`, payload)
}

export function deleteVideo(id) {
  return request.delete(`/api/videos/${id}`)
}