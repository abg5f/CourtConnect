import { useState } from 'react'
import { login, register } from '../lib/auth'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'

export default function Auth({ onLogin }) {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    try {
      const user = mode === 'register'
        ? await register(email, password)
        : await login(email, password)
      onLogin(user)
    } catch (err) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100dvh', backgroundColor: 'var(--bg)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '24px 16px',
    }}>
      {/* Logo */}
      <div style={{ marginBottom: 32, textAlign: 'center' }}>
        <div style={{
          width: 72, height: 72, borderRadius: 20,
          backgroundColor: 'var(--brand)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 12px', fontSize: 36,
        }}>🎾</div>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: 'var(--brand)', margin: 0 }}>CourtConnect</h1>
        <p style={{ fontSize: 13, color: 'var(--muted)', margin: '4px 0 0' }}>Tennis & Padel — Trouve ton partenaire</p>
      </div>

      {/* Card */}
      <div style={{
        width: '100%', maxWidth: 380,
        backgroundColor: 'var(--card)', borderRadius: 'var(--r-card)',
        border: '1px solid var(--border)', boxShadow: 'var(--shadow-card)',
        padding: '24px 20px',
      }}>
        {/* Tab selector */}
        <div style={{
          display: 'flex', backgroundColor: 'var(--surface)',
          borderRadius: 'var(--r-pill)', padding: 4, marginBottom: 20,
        }}>
          {['login', 'register'].map(m => (
            <button key={m} onClick={() => setMode(m)} style={{
              flex: 1, height: 36, border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 13,
              borderRadius: 'var(--r-pill)', transition: 'all .18s',
              backgroundColor: mode === m ? 'var(--brand)' : 'transparent',
              color: mode === m ? '#fff' : 'var(--muted)',
            }}>
              {m === 'login' ? 'Connexion' : 'Inscription'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--label)', textTransform: 'uppercase', letterSpacing: '.04em' }}>Email</label>
            <input
              type="email" required value={email} onChange={e => setEmail(e.target.value)}
              placeholder="toi@email.com"
              style={{
                display: 'block', width: '100%', height: 44, marginTop: 6,
                borderRadius: 'var(--r-input)', border: '1.5px solid var(--border)',
                padding: '0 12px', fontSize: 14, color: 'var(--text)',
                backgroundColor: 'var(--surface)', outline: 'none', boxSizing: 'border-box',
              }}
            />
          </div>
          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--label)', textTransform: 'uppercase', letterSpacing: '.04em' }}>Mot de passe</label>
            <input
              type="password" required value={password} onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{
                display: 'block', width: '100%', height: 44, marginTop: 6,
                borderRadius: 'var(--r-input)', border: '1.5px solid var(--border)',
                padding: '0 12px', fontSize: 14, color: 'var(--text)',
                backgroundColor: 'var(--surface)', outline: 'none', boxSizing: 'border-box',
              }}
            />
          </div>

          <button type="submit" disabled={loading} style={{
            height: 46, borderRadius: 'var(--r-pill)', border: 'none',
            backgroundColor: 'var(--brand)', color: '#fff',
            fontWeight: 700, fontSize: 15, cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.7 : 1, marginTop: 8,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}>
            {loading && <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} />}
            {mode === 'login' ? 'Se connecter' : 'Créer mon compte'}
          </button>
        </form>
      </div>
    </div>
  )
}
