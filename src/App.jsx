import { useState } from 'react'
import { Toaster } from 'sonner'
import { getUser, logout } from './lib/auth'
import Auth from './pages/Auth'
import Main from './pages/Main'
import './tokens.css'

export default function App() {
  const [user, setUser] = useState(() => getUser())

  function onLogin(u) { setUser(u) }
  function onLogout() { logout() }

  return (
    <>
      <Toaster position="top-center" />
      {user ? <Main user={user} onLogout={onLogout} /> : <Auth onLogin={onLogin} />}
    </>
  )
}
