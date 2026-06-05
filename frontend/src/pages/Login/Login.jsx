import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import styles from './Login.module.css'

function Login() {
  const { authenticated, loading, login } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!loading && authenticated) navigate('/dashboard')
  }, [authenticated, loading, navigate])

  const params = new URLSearchParams(window.location.search)
  const hasError = params.get('error') === 'auth_failed'

  return (
    <div className={styles.container}>
      <div className={styles.leftPanel}>
        <div className={`${styles.brandIcon} stagger-item`}>
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="32" cy="32" r="28" stroke="rgba(255,255,255,0.3)" strokeWidth="2"/>
            <circle cx="32" cy="32" r="18" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5"/>
            <circle cx="32" cy="32" r="6" fill="white" opacity="0.9"/>
            <line x1="32" y1="4" x2="32" y2="16" stroke="rgba(255,255,255,0.25)" strokeWidth="1"/>
            <line x1="32" y1="48" x2="32" y2="60" stroke="rgba(255,255,255,0.25)" strokeWidth="1"/>
            <line x1="4" y1="32" x2="16" y2="32" stroke="rgba(255,255,255,0.25)" strokeWidth="1"/>
            <line x1="48" y1="32" x2="60" y2="32" stroke="rgba(255,255,255,0.25)" strokeWidth="1"/>
          </svg>
        </div>
        <h2 className={`${styles.brandTitle} stagger-item`}>Proyecto simple app id with react</h2>
        <p className={`${styles.brandDescription} stagger-item`}>
          Plataforma segura de autenticación con IBM App ID
        </p>
      </div>

     <div className={styles.rightPanel}>
        <div className={styles.card}>
          <div className={`${styles.icon} stagger-item`}>
            <svg className={styles.iconSvg} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
          </div>
          <h1 className={`${styles.title} stagger-item`}>Bienvenido</h1>
          <p className={`${styles.subtitle} stagger-item`}>
            Inicia sesión con tu cuenta IBM para continuar
          </p>

          {hasError && (
            <div className={`${styles.error} stagger-item`}>
              <svg className={styles.errorIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="15" y1="9" x2="9" y2="15"/>
                <line x1="9" y1="9" x2="15" y2="15"/>
              </svg>
              Ocurrió un error al autenticar. Intenta de nuevo.
            </div>
          )}

          <button className={`${styles.button} stagger-item`} onClick={login} disabled={loading}>
            {loading ? 'Verificando...' : 'Iniciar sesión con IBM App ID'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Login