import { useState } from 'react';
export default function Login({ onLogin }) {
  const [email, setEmail] = useState('school@islamabad.pk');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const handleLogin = (e) => {
    e.preventDefault(); setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 900);
  };
  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <div className="login-logo-icon">
            <img src="/logo-icon.svg" alt="AH." style={{ width: '36px', height: '36px' }} />
          </div>
          <h1>Academic Hub</h1>
          <p>School Admin Portal</p>
        </div>
        <div style={{ background: 'rgba(30,111,255,0.1)', border: '1px solid rgba(30,111,255,0.3)', borderRadius: 'var(--radius-sm)', padding: '10px 14px', marginBottom: 24, display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 18 }}>🏫</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--blue-light)' }}>School Administration Portal</span>
        </div>
        <div className="login-title">School Login</div>
        <div className="login-sub" style={{ marginBottom: 24 }}>Manage your school's courses, teachers & students</div>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">School Email</label>
            <input className="form-input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="school@example.pk" />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password" />
          </div>
          <button className="login-btn" type="submit" disabled={loading}>{loading ? 'Signing in...' : 'Sign In'}</button>
        </form>
        <div style={{ marginTop: 18, textAlign: 'center', fontSize: 12, color: 'var(--text-muted)' }}>
          Need help? Contact <span style={{ color: 'var(--blue-light)', cursor: 'pointer' }}>support@academichub.pk</span>
        </div>
      </div>
    </div>
  );
}
