import { useState } from 'react'
import { apiUpdateUser } from '../api'

export default function Profile({ user, onUpdate, onLogout }) {
  const [form, setForm] = useState({
    username: user.username,
    email:    user.email,
    password: '',
  })
  const [error, setError]     = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    try {
      const res = await apiUpdateUser({ id: user.id, ...form })
      if (res.user) {
        onUpdate(res.user)
        setSuccess('Profile updated successfully!')
        setForm(f => ({ ...f, password: '' }))
      } else {
        setError(res.error || 'Update failed.')
      }
    } catch {
      setError('Cannot reach server. Is PHP running?')
    }
    setLoading(false)
  }

  return (
    <div style={{ maxWidth: '560px', margin: '0 auto', padding: '48px 24px' }}>
      <div style={{ marginBottom: '36px' }}>
        <h1 style={{ fontFamily: 'var(--font-head)', fontSize: '30px', fontWeight: 800 }}>
          Profile
        </h1>
        <p style={{ color: 'var(--muted)', marginTop: '4px' }}>
          Update your account information below.
        </p>
      </div>

      {/* Avatar card */}
      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        padding: '24px',
        display: 'flex',
        alignItems: 'center',
        gap: '20px',
        marginBottom: '24px',
      }}>
        <div style={{
          width: '60px', height: '60px', borderRadius: '50%',
          background: 'var(--accent)', display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          fontSize: '26px', flexShrink: 0,
        }}>🎸</div>
        <div>
          <div style={{ fontFamily: 'var(--font-head)', fontSize: '18px', fontWeight: 700 }}>
            {user.username}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--accent)', marginTop: '2px' }}>
            {user.role || 'Member'}
          </div>
          <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '2px' }}>
            Joined {user.created_at?.split(' ')[0]}
          </div>
        </div>
      </div>

      {/* Update form */}
      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        padding: '32px',
      }}>
        <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '16px', fontWeight: 700, marginBottom: '24px' }}>
          Edit Details
        </h2>

        {error   && <div className="error-msg">{error}</div>}
        {success && <div className="success-msg">{success}</div>}

        <form onSubmit={submit}>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '12px', color: 'var(--muted)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Username
            </label>
            <input name="username" value={form.username} onChange={handle} required />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', fontSize: '12px', color: 'var(--muted)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Email
            </label>
            <input name="email" type="email" value={form.email} onChange={handle} required />
          </div>

          <div style={{ marginBottom: '28px' }}>
            <label style={{ display: 'block', fontSize: '12px', color: 'var(--muted)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              New Password <span style={{ color: '#333' }}>(leave blank to keep current)</span>
            </label>
            <input name="password" type="password" value={form.password} onChange={handle} placeholder="Min. 6 characters" />
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Saving…' : 'Save Changes'}
            </button>
            <button type="button" className="btn-danger" onClick={onLogout}>
              Log Out
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
