import { Bell, Search, Sparkles } from 'lucide-react';
export default function TopNav({ activePage }) {
  return (
    <header className="topnav">
      <div>
        <div className="topnav-title">{activePage}</div>
        <div style={{ fontSize: 12, color: 'var(--cyan)', fontWeight: 700, letterSpacing: 0.5 }}>🎓 Keep up the good work!</div>
      </div>
      <div style={{ flex: 1, maxWidth: 380, marginLeft: 32 }}>
        <div className="search-bar">
          <Search size={16} style={{ color: 'var(--text-muted)' }} />
          <input placeholder="Search courses, notes, or ask AI..." />
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <button className="btn btn-secondary btn-sm" style={{ gap: 6, padding: '8px 14px', borderRadius: 99, background: 'rgba(124,58,237,0.15)', borderColor: 'rgba(124,58,237,0.3)', color: '#c4b5fd' }}>
          <Sparkles size={14} /> AI Tutor
        </button>
        <div className="icon-btn notif-dot"><Bell size={18} /></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 99, padding: '6px 16px 6px 6px' }}>
          <div className="user-avatar" style={{ width: 32, height: 32, fontSize: 12 }}>AH</div>
          <span style={{ fontSize: 13, fontWeight: 700 }}>Ali Hassan</span>
        </div>
      </div>
    </header>
  );
}
