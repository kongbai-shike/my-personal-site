import request from './request'

export function getNovels() {
  return request.get('/api/novels')
}

export function getNovelDetail(id) {
  return request.get(`/api/novels/${id}`)
}

export function getNovelChapter(novelId, chapterId) {
  return request.get(`/api/novels/${novelId}/chapters/${chapterId}`)
}

export function createNovel(payload) {
  return request.post('/api/novels', payload)
}

export function updateNovel(id, payload) {
  return request.put(`/api/novels/${id}`, payload)
}

export function deleteNovel(id) {
  return request.delete(`/api/novels/${id}`)
}