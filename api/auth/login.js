import bcrypt from 'bcryptjs'
import { sql } from '../_db.js'
import { signToken } from '../_auth.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const { email, password } = req.body
  if (!email || !password) return res.status(400).json({ error: 'Champs requis' })

  const [user] = await sql`SELECT * FROM users WHERE email = ${email.toLowerCase()}`
  if (!user) return res.status(401).json({ error: 'Email ou mot de passe incorrect' })

  const ok = await bcrypt.compare(password, user.password_hash)
  if (!ok) return res.status(401).json({ error: 'Email ou mot de passe incorrect' })

  const token = await signToken({ sub: user.id, email: user.email })
  res.json({ token, user: { id: user.id, email: user.email } })
}
