import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
  timeout: 10000
})

const authService = {
  getMe: () => api.get('/auth/me'),
  login: () => {
    window.location.href = '/api/auth/login'
  },
  logout: () => {
    window.location.href = '/api/auth/logout'
  }
}

export default authService