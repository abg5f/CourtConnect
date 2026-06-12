import { useState } from 'react'
import { CalendarDays, Clock, User } from 'lucide-react'
import Profile from './Profile'

const TABS = [
  { id: 'agenda',    label: 'Agenda',    icon: CalendarDays },
  { id: 'slots',     label: 'Créneaux',  icon: Clock },
  { id: 'profile',   label: 'Profil',    icon: User },
]

export default function Main({ user, onLogout }) {
  const [tab, setTab] = useState('agenda')

  return (
    <div style={{ height: '100dvh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg)' }}>
      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
        {tab === 'agenda'  && <Placeholder title="Agenda" emoji="📅" subtitle="Tous les créneaux disponibles" />}
        {tab === 'slots'   && <Placeholder title="Mes Créneaux" emoji="⏰" subtitle="Gérer mes disponibilités" />}
        {tab === 'profile' && <Profile user={user} onLogout={onLogout} />}
      </div>

      {/* Bottom nav */}
      <nav style={{
        display: 'flex', alignItems: 'stretch', justifyContent: 'space-around',
        backgroundColor: 'var(--bg)', borderTop: '1px solid var(--border)',
        minHeight: 60, paddingBottom: 'env(safe-area-inset-bottom)',
        flexShrink: 0,
      }}>
        {TABS.map(({ id, label, icon: Icon }) => {
          const active = tab === id
          return (
            <button key={id} onClick={() => setTab(id)} style={{
              flex: 1, border: 'none', background: 'none', cursor: 'pointer',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 3,
              color: active ? 'var(--brand)' : 'var(--muted)',
            }}>
              <div style={{
                padding: '3px 16px', borderRadius: 'var(--r-pill)',
                backgroundColor: active ? 'var(--surface)' : 'transparent', transition: 'all .15s',
              }}>
                <Icon size={20} strokeWidth={active ? 2.2 : 1.8} />
              </div>
              <span style={{ fontSize: 10, fontWeight: active ? 700 : 500, letterSpacing: '.02em' }}>{label}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}

function Placeholder({ title, emoji, subtitle }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
      <div style={{ backgroundColor: 'var(--brand)', padding: '20px 16px 16px' }}>
        <h1 style={{ color: '#fff', fontSize: 20, fontWeight: 700, margin: 0 }}>{emoji} {title}</h1>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13, margin: '4px 0 0' }}>{subtitle}</p>
      </div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 8 }}>
        <span style={{ fontSize: 48, opacity: 0.2 }}>{emoji}</span>
        <p style={{ color: 'var(--muted)', fontSize: 14 }}>Bientôt disponible</p>
      </div>
    </div>
  )
}
