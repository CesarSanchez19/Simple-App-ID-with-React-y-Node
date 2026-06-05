import { createContext, useContext, useEffect, useState } from 'react'
import authService from '../services/auth.service'
import userAdapter from '../adapters/user.adapter'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [authenticated, setAuthenticated] = useState(false)

  useEffect(() => {
    authService.getMe()
      .then(({ data }) => {
        if (data.authenticated && data.user) {
          setUser(userAdapter(data.user))
          setAuthenticated(true)
        } else {
          setAuthenticated(false)
          setUser(null)
        }
      })
      .catch((err) => {
        console.warn('No hay sesión activa:', err?.response?.status)
        setAuthenticated(false)
        setUser(null)
      })
      .finally(() => setLoading(false))
  }, [])

  const logout = () => authService.logout()
  const login = () => authService.login()

  return (
    <AuthContext.Provider value={{ user, loading, authenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)