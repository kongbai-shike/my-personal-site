import request from './request'

export function getCodeProjects(language = '') {
  return request.get('/api/code-projects', {
    params: language ? { language } : undefined
  })
}

export function createCodeProject(payload) {
  return request.post('/api/code-projects', payload)
}

export function updateCodeProject(id, payload) {
  return request.put(`/api/code-projects/${id}`, payload)
}

export function deleteCodeProject(id) {
  return request.delete(`/api/code-projects/${id}`)
}