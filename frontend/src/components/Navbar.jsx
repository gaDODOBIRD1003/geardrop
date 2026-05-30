import { Link, useLocation } from 'react-router-dom'

export default function Navbar({ user, onLogout }) {
  const { pathname } = useLocation()

  return (
    <nav style={{
      background: '#0f0f0f',
      borderBottom: '1px solid #1e1e1e',
      padding: '0 40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: '60px',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      {/* Brand */}
      <Link to="/dashboard" style={{
        fontFamily: 'var(--font-head)',
        fontSize: '20px',
        fontWeight: 800,
        color: 'var(--accent)',
        letterSpacing: '0.5px',
      }}>
        🎸 GearDrop
      </Link>

      {/* Nav links */}
      <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
        {[
          { to: '/dashboard', label: 'Dashboard' },
          { to: '/profile',   label: 'Profile'   },
        ].map(({ to, label }) => (
          <Link key={to} to={to} style={{
            padding: '7px 16px',
            borderRadius: '7px',
            fontSize: '14px',
            fontWeight: pathname === to ? 600 : 400,
            color: pathname === to ? 'var(--accent)' : 'var(--muted)',
            background: pathname === to ? '#1a1a1a' : 'transparent',
            transition: 'all 0.2s',
          }}>
            {label}
          </Link>
        ))}

        {/* User + logout */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginLeft: '12px',
          paddingLeft: '12px',
          borderLeft: '1px solid #1e1e1e',
        }}>
          <span style={{ fontSize: '13px', color: '#666' }}>
            {user.username}
          </span>
          <button className="btn-ghost" onClick={onLogout} style={{ padding: '7px 14px', fontSize: '13px' }}>
            Log out
          </button>
        </div>
      </div>
    </nav>
  )
}
