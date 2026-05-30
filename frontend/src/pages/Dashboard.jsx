import { useState, useEffect } from 'react'
import { apiGetUsers } from '../api'

export default function Dashboard({ user }) {
  const [users, setUsers]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState('')

  useEffect(() => {
    apiGetUsers()
      .then(res => {
        if (res.users) setUsers(res.users)
        else setError(res.error || 'Failed to load users.')
      })
      .catch(() => setError('Cannot reach server. Is PHP running?'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '48px 24px' }}>
      {/* Header */}
      <div style={{ marginBottom: '36px' }}>
        <h1 style={{ fontFamily: 'var(--font-head)', fontSize: '30px', fontWeight: 800 }}>
          Dashboard
        </h1>
        <p style={{ color: 'var(--muted)', marginTop: '4px' }}>
          Welcome back, <span style={{ color: 'var(--accent)' }}>{user.username}</span>. Here's everyone in the system.
        </p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '36px' }}>
        {[
          { label: 'Total Users',    value: users.length },
          { label: 'Your Role',      value: user.role || 'Member' },
          { label: 'Member Since',   value: user.created_at?.split(' ')[0] ?? '—' },
        ].map(({ label, value }) => (
          <div key={label} style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '24px',
          }}>
            <div style={{ fontSize: '12px', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>
              {label}
            </div>
            <div style={{ fontFamily: 'var(--font-head)', fontSize: '22px', fontWeight: 700, color: 'var(--accent)' }}>
              {value}
            </div>
          </div>
        ))}
      </div>

      {/* User list */}
      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        overflow: 'hidden',
      }}>
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '16px', fontWeight: 700 }}>All Users</h2>
          <span style={{ fontSize: '12px', color: 'var(--muted)' }}>{users.length} registered</span>
        </div>

        {loading && (
          <div style={{ padding: '40px', textAlign: 'center', color: 'var(--muted)' }}>Loading…</div>
        )}

        {error && (
          <div style={{ padding: '20px 24px' }}>
            <div className="error-msg">{error}</div>
          </div>
        )}

        {!loading && !error && users.length === 0 && (
          <div style={{ padding: '40px', textAlign: 'center', color: 'var(--muted)' }}>
            No users yet. Register to be the first!
          </div>
        )}

        {!loading && users.length > 0 && (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#0f0f0f' }}>
                {['#', 'Username', 'Email', 'Role', 'Joined'].map(h => (
                  <th key={h} style={{
                    padding: '12px 24px',
                    textAlign: 'left',
                    fontSize: '11px',
                    color: 'var(--muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    fontWeight: 600,
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map((u, i) => (
                <tr key={u.id} style={{ borderTop: '1px solid var(--border)' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#141414'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '14px 24px', color: 'var(--muted)', fontSize: '13px' }}>{i + 1}</td>
                  <td style={{ padding: '14px 24px', fontWeight: 500 }}>
                    {u.username}
                    {u.id === user.id && (
                      <span style={{
                        marginLeft: '8px', fontSize: '10px', background: '#1a2a1a',
                        color: '#6ec96e', padding: '2px 8px', borderRadius: '20px',
                      }}>you</span>
                    )}
                  </td>
                  <td style={{ padding: '14px 24px', color: 'var(--muted)', fontSize: '13px' }}>{u.email}</td>
                  <td style={{ padding: '14px 24px' }}>
                    <span style={{
                      fontSize: '11px', padding: '3px 10px', borderRadius: '20px',
                      background: '#1a1a2a', color: '#6e9ec9',
                    }}>{u.role || 'Member'}</span>
                  </td>
                  <td style={{ padding: '14px 24px', color: 'var(--muted)', fontSize: '13px' }}>
                    {u.created_at?.split(' ')[0]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
