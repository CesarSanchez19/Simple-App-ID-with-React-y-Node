import { useAuth } from '../../context/AuthContext'

function ProtectedRoute({ children }) {
  const { authenticated, loading, login } = useAuth()

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <p>Cargando...</p>
      </div>
    )
  }

  if (!authenticated) {
    login()
    return null
  }

  return children
}

export default ProtectedRoute