import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useState } from 'react'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import Navbar from './components/Navbar'

export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('gd_user')
    return saved ? JSON.parse(saved) : null
  })

  const login = (userData) => {
    localStorage.setItem('gd_user', JSON.stringify(userData))
    setUser(userData)
  }

  const logout = () => {
    localStorage.removeItem('gd_user')
    setUser(null)
  }

  return (
    <BrowserRouter>
      {user && <Navbar user={user} onLogout={logout} />}
      <Routes>
        <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Navigate to="/login" />} />
        <Route path="/login"    element={user ? <Navigate to="/dashboard" /> : <Login onLogin={login} />} />
        <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <Register onLogin={login} />} />
        <Route path="/dashboard" element={user ? <Dashboard user={user} /> : <Navigate to="/login" />} />
        <Route path="/profile"   element={user ? <Profile user={user} onUpdate={(u) => { login(u) }} onLogout={logout} /> : <Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  )
}
