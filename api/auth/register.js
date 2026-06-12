import bcrypt from 'bcryptjs'
import { sql } from '../_db.js'
import { signToken } from '../_auth.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const { email, password } = req.body
  if (!email || !password) return res.status(400).json({ error: 'Champs requis' })
  if (password.length < 6) return res.status(400).json({ error: 'Mot de passe trop court (6 car. min)' })

  const existing = await sql`SELECT id FROM users WHERE email = ${email.toLowerCase()}`
  if (existing.length) return res.status(409).json({ error: 'Email déjà utilisé' })

  const hash = await bcrypt.hash(password, 10)
  const [user] = await sql`
    INSERT INTO users (email, password_hash)
    VALUES (${email.toLowerCase()}, ${hash})
    RETURNING id, email
  `
  const token = await signToken({ sub: user.id, email: user.email })
  res.json({ token, user: { id: user.id, email: user.email } })
}
