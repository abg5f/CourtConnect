import { verifyToken } from './_auth.js'

export async function requireAuth(req, res) {
  const header = req.headers.authorization || ''
  const token = header.replace('Bearer ', '')
  if (!token) { res.status(401).json({ error: 'Non authentifié' }); return null }
  try {
    return await verifyToken(token)
  } catch {
    res.status(401).json({ error: 'Token invalide' }); return null
  }
}
