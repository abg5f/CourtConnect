import { sql } from '../_db.js'
import { requireAuth } from '../_middleware.js'

export default async function handler(req, res) {
  const user = await requireAuth(req, res)
  if (!user) return

  if (req.method === 'GET') {
    const [profile] = await sql`SELECT * FROM profiles WHERE user_id = ${user.sub}`
    return res.json(profile || null)
  }

  if (req.method === 'PATCH') {
    const { name, club, level, whatsapp, sport } = req.body
    const [profile] = await sql`
      INSERT INTO profiles (user_id, name, club, level, whatsapp, sport)
      VALUES (${user.sub}, ${name}, ${club}, ${level}, ${whatsapp}, ${sport})
      ON CONFLICT (user_id) DO UPDATE SET
        name = EXCLUDED.name,
        club = EXCLUDED.club,
        level = EXCLUDED.level,
        whatsapp = EXCLUDED.whatsapp,
        sport = EXCLUDED.sport,
        updated_at = now()
      RETURNING *
    `
    return res.json(profile)
  }

  res.status(405).end()
}
