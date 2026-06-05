import { useAuth } from '../../context/AuthContext'
import styles from './Dashboard.module.css'

function InfoRow({ label, value }) {
  return (
    <div className={styles.row}>
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{value || '—'}</span>
    </div>
  )
}

function StatCard({ icon, label, value, colorClass, delay }) {
  return (
    <div
      className={`${styles.statCard} stagger-item`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={`${styles.statIcon} ${colorClass}`}>
        {icon}
      </div>
      <span className={styles.statLabel}>{label}</span>
      <span className={styles.statValue}>{value || '—'}</span>
    </div>
  )
}

function Dashboard() {
  const { user, logout } = useAuth()

  const createdAt = user.createdAt
    ? new Date(user.createdAt).toLocaleString('es-MX')
    : '—'

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.headerLogo}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <circle cx="12" cy="12" r="4"/>
              <line x1="12" y1="2" x2="12" y2="6"/>
              <line x1="12" y1="18" x2="12" y2="22"/>
              <line x1="2" y1="12" x2="6" y2="12"/>
              <line x1="18" y1="12" x2="22" y2="12"/>
            </svg>
          </div>
          <span className={styles.headerTitle}>Proyecto simple app id with react</span>
        </div>
        <button className={styles.logoutBtn} onClick={logout}>
          Cerrar sesión
        </button>
      </header>

      <main className={styles.main}>
        <section className={`${styles.profile} stagger-item`}>
          {user.picture
            ? <img className={styles.avatar} src={user.picture} alt={user.name} />
            : <div className={styles.avatarFallback}>{user.firstName?.[0] || user.email[0]}</div>
          }
          <h1 className={styles.name}>{user.name}</h1>
          <span className={`${styles.badge} ${user.emailVerified ? styles.verified : styles.unverified}`}>
            {user.emailVerified ? '✓ Email verificado' : '⚠ Email sin verificar'}
          </span>
        </section>

        <div className={styles.statsGrid}>
          <StatCard
            icon="🔒"
            label="Proveedor"
            value={user.provider}
            colorClass={styles.statIconBlue}
            delay={100}
          />
          <StatCard
            icon="🌐"
            label="Región"
            value={user.locale || 'Global'}
            colorClass={styles.statIconGreen}
            delay={200}
          />
          <StatCard
            icon="📅"
            label="Miembro desde"
            value={createdAt}
            colorClass={styles.statIconPurple}
            delay={300}
          />
        </div>

        <section className={`${styles.card} stagger-item`} style={{ animationDelay: '400ms' }}>
          <div className={styles.cardHeader}>
            <svg className={styles.cardIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            <h2 className={styles.cardTitle}>Información de cuenta</h2>
          </div>
          <InfoRow label="ID de usuario" value={user.id} />
          <InfoRow label="Nombre" value={user.firstName} />
          <InfoRow label="Apellido" value={user.lastName} />
          <InfoRow label="Email" value={user.email} />
          <InfoRow label="Locale" value={user.locale} />
          <InfoRow label="Proveedor" value={user.provider} />
          <InfoRow label="Creado en" value={createdAt} />
        </section>

        <footer className={styles.footer}>
          Proyecto simple app id with react · Autenticación IBM App ID
        </footer>
      </main>
    </div>
  )
}

export default Dashboard