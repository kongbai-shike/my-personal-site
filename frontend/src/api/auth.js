import request from './request'

export function loginApi(payload) {
  return request.post('/api/auth/login', payload)
}