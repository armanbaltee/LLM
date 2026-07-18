import { useState } from 'react';
export default function Login({ onLogin }) {
  const [email, setEmail] = useState('student@school.pk');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const handleLogin = (e) => {
    e.preventDefault(); setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 1200);
  };
  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">
          <div className="login-logo-icon">
            <img src="/logo-icon.svg" alt="AH." style={{ width: '36px', height: '36px' }} />
          </div>
          <h1>Academic Hub</h1>
          <p>Student Learning Portal</p>
        </div>
        <div style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.3)', borderRadius: 'var(--radius-sm)', padding: '12px 16px', marginBottom: 28, display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 20 }}>🎓</span>
          <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--cyan)' }}>Welcome back to class!</span>
        </div>
        <div className="login-title">Student Login</div>
        <div className="login-sub" style={{ marginBottom: 28 }}>Access your courses, notes and live classes</div>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label className="form-label">Roll Number / Email</label>
            <input className="form-input" type="text" value={email} onChange={e => setEmail(e.target.value)} placeholder="ISL-001" />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input className="form-input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password" />
          </div>
          <button className="login-btn" type="submit" disabled={loading}>{loading ? 'Authenticating...' : 'Start Learning'}</button>
        </form>
        <div style={{ marginTop: 24, textAlign: 'center', fontSize: 13, color: 'var(--text-muted)' }}>
          Forgot your password? <span style={{ color: 'var(--cyan)', cursor: 'pointer', fontWeight: 600 }}>Reset it here</span>
        </div>
      </div>
    </div>
  );
}
