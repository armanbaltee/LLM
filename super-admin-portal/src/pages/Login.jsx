import { useState } from 'react';
import { Shield } from 'lucide-react';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('admin@academichub.pk');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 1000);
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <div className="login-logo-icon">
            <img src="/logo-icon.svg" alt="AH." style={{ width: '36px', height: '36px' }} />
          </div>
          <h1>Academic Hub</h1>
          <p>academichubpk.com</p>
        </div>

        <div style={{
          background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.3)',
          borderRadius: 'var(--radius-sm)', padding: '10px 14px', marginBottom: 24,
          display: 'flex', alignItems: 'center', gap: 10
        }}>
          <Shield size={16} style={{ color: '#a78bfa' }} />
          <span style={{ fontSize: 13, fontWeight: 600, color: '#a78bfa' }}>Super Admin Portal</span>
        </div>

        <div className="login-title">Welcome Back</div>
        <div className="login-sub">Sign in to access all portals and controls</div>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input className="form-input" type="email" value={email}
              onChange={e => setEmail(e.target.value)} placeholder="admin@academichub.pk" />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" value={password}
              onChange={e => setPassword(e.target.value)} placeholder="Enter your password" />
          </div>
          <button className="login-btn" type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In as Super Admin'}
          </button>
        </form>

        <div className="login-divider">Other Portals</div>
        <div className="portal-links">
          {['School Portal', 'Teacher Portal', 'Student Portal'].map(p => (
            <button key={p} className="portal-link-btn">{p}</button>
          ))}
          <button className="portal-link-btn" style={{ borderColor: 'rgba(30,111,255,0.3)', color: 'var(--blue-light)' }}>
            🌐 Main Website
          </button>
        </div>
      </div>
    </div>
  );
}
