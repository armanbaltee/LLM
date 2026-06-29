import { Bell, Search } from 'lucide-react';
export default function TopNav({ activePage }) {
  return (
    <header className="topnav">
      <div>
        <div className="topnav-title">{activePage}</div>
        <div style={{ fontSize: 11, color: 'var(--green)', fontWeight: 600 }}>👨‍🏫 Teacher Workspace</div>
      </div>
      <div style={{ flex: 1, maxWidth: 320, marginLeft: 32 }}>
        <div className="search-bar">
          <Search size={15} style={{ color: 'var(--text-muted)' }} />
          <input placeholder="Search courses, students, resources..." />
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div className="icon-btn notif-dot"><Bell size={17} /></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '7px 14px' }}>
          <div className="user-avatar" style={{ width: 28, height: 28, fontSize: 11 }}>DK</div>
          <span style={{ fontSize: 13, fontWeight: 600 }}>Dr. Ahmed</span>
        </div>
      </div>
    </header>
  );
}
