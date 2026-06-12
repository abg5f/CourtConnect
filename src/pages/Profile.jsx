import { useEffect, useState } from 'react'
import { apiFetch } from '../lib/auth'
import { SPORTS, CLUBS, LEVELS } from '../lib/constants'
import { Loader2, LogOut } from 'lucide-react'
import { toast } from 'sonner'

const inputStyle = {
  display: 'block', width: '100%', height: 44, marginTop: 6,
  borderRadius: 'var(--r-input)', border: '1.5px solid var(--border)',
  padding: '0 12px', fontSize: 14, color: 'var(--text)',
  backgroundColor: 'var(--surface)', outline: 'none', boxSizing: 'border-box',
}
const labelStyle = { fontSize: 12, fontWeight: 600, color: 'var(--label)', textTransform: 'uppercase', letterSpacing: '.04em' }

export default function Profile({ user, onLogout }) {
  const [form, setForm] = useState({ name: '', club: '', level: '', whatsapp: '', sport: 'tennis' })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    apiFetch('/api/profile').then(p => {
      if (p) setForm({ name: p.name || '', club: p.club || '', level: p.level || '', whatsapp: p.whatsapp || '', sport: p.sport || 'tennis' })
    }).finally(() => setLoading(false))
  }, [])

  async function handleSave(e) {
    e.preventDefault()
    setSaving(true)
    try {
      await apiFetch('/api/profile', { method: 'PATCH', body: form })
      toast.success('Profil sauvegardé !')
    } catch (err) {
      toast.error(err.message)
    } finally {
      setSaving(false)
    }
  }

  function set(k) { return e => setForm(f => ({ ...f, [k]: e.target.value })) }

  if (loading) return (
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Loader2 size={24} style={{ animation: 'spin 1s linear infinite', color: 'var(--brand)' }} />
    </div>
  )

  return (
    <div style={{ flex: 1, overflowY: 'auto', backgroundColor: 'var(--bg)' }}>
      {/* Header */}
      <div style={{ backgroundColor: 'var(--brand)', padding: '20px 16px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h1 style={{ color: '#fff', fontSize: 20, fontWeight: 700, margin: 0 }}>Mon Profil</h1>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 13, margin: '4px 0 0' }}>{user.email}</p>
          </div>
          <button onClick={onLogout} style={{ background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: 10, padding: '8px 10px', cursor: 'pointer', color: '#fff', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600 }}>
            <LogOut size={15} /> Sortir
          </button>
        </div>
      </div>

      <form onSubmit={handleSave} style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 480, margin: '0 auto' }}>

        {/* Sport */}
        <div>
          <label style={labelStyle}>Sport pratiqué</label>
          <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
            {SPORTS.map(s => (
              <button key={s.id} type="button" onClick={() => setForm(f => ({ ...f, sport: s.id, club: '' }))} style={{
                flex: 1, height: 44, borderRadius: 'var(--r-input)', border: '1.5px solid',
                borderColor: form.sport === s.id ? 'var(--brand)' : 'var(--border)',
                backgroundColor: form.sport === s.id ? 'var(--brand)' : 'var(--surface)',
                color: form.sport === s.id ? '#fff' : 'var(--text)',
                fontWeight: 600, fontSize: 14, cursor: 'pointer', transition: 'all .15s',
              }}>
                {s.emoji} {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Nom */}
        <div>
          <label style={labelStyle}>Prénom &amp; Nom</label>
          <input type="text" required value={form.name} onChange={set('name')} placeholder="Marie Dupont" style={inputStyle} />
        </div>

        {/* Club */}
        <div>
          <label style={labelStyle}>Club</label>
          <select value={form.club} onChange={set('club')} required style={{ ...inputStyle, appearance: 'none' }}>
            <option value="">— Choisir un club —</option>
            {CLUBS[form.sport].map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        {/* Niveau */}
        <div>
          <label style={labelStyle}>Niveau</label>
          <select value={form.level} onChange={set('level')} required style={{ ...inputStyle, appearance: 'none' }}>
            <option value="">— Choisir un niveau —</option>
            {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>

        {/* WhatsApp */}
        <div>
          <label style={labelStyle}>Numéro WhatsApp</label>
          <input type="tel" value={form.whatsapp} onChange={set('whatsapp')} placeholder="+596 696 00 00 00" style={inputStyle} />
          <p style={{ fontSize: 11, color: 'var(--muted)', margin: '4px 0 0' }}>Partagé uniquement quand un match est confirmé</p>
        </div>

        <button type="submit" disabled={saving} style={{
          height: 46, borderRadius: 'var(--r-pill)', border: 'none',
          backgroundColor: 'var(--brand)', color: '#fff',
          fontWeight: 700, fontSize: 15, cursor: saving ? 'not-allowed' : 'pointer',
          opacity: saving ? 0.7 : 1, marginTop: 4,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          {saving && <Loader2 size={15} style={{ animation: 'spin 1s linear infinite' }} />}
          Sauvegarder
        </button>
      </form>
    </div>
  )
}
