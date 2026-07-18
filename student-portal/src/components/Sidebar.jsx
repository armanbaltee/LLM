import { useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Video, PlaySquare, BookCopy, PenTool, FileCheck, MessageSquare, Settings, LogOut } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { label: 'My Courses', icon: BookOpen, path: '/courses' },
  { label: 'Live Classes', icon: Video, path: '/live', badge: 'Live' },
  { label: 'Recorded Lectures', icon: PlaySquare, path: '/recorded' },
  { label: 'Study Materials', icon: BookCopy, path: '/materials' },
  { label: 'Online Tests', icon: PenTool, path: '/tests', badge: 'New' },
  { label: 'Assignments', icon: FileCheck, path: '/assignments', badge: '1' },
  { label: 'Discussion Forum', icon: MessageSquare, path: '/forum' },
  { label: 'Settings', icon: Settings, path: '/settings' },
];

export default function Sidebar({ activePage, setActivePage }) {
  const navigate = useNavigate();
  const location = useLocation();
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <img src="/logo-icon.svg" alt="AH." style={{ width: '26px', height: '26px' }} />
        </div>
        <div className="logo-text">
          <span className="logo-name">Academic Hub</span>
          <span className="logo-role">Student Portal</span>
        </div>
      </div>
      <div className="sidebar-section">
        <div className="sidebar-section-label">Learning Space</div>
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <div key={item.path} className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => { navigate(item.path); setActivePage(item.label); }}>
              <Icon className="nav-icon" size={18} strokeWidth={isActive ? 2.5 : 2} />{item.label}
              {item.badge && <span className="nav-badge" style={{ background: item.badge === 'Live' ? 'var(--red)' : item.badge === 'New' ? 'var(--purple)' : 'var(--cyan)' }}>{item.badge}</span>}
            </div>
          );
        })}
      </div>
      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="user-avatar" style={{ background: 'linear-gradient(135deg,var(--cyan),var(--purple))' }}>AH</div>
          <div style={{ flex: 1 }}>
            <div className="user-name">Ali Hassan</div>
            <div className="user-email">Class 10th (Science)</div>
          </div>
          <LogOut size={16} style={{ color: 'var(--text-muted)', cursor: 'pointer' }} />
        </div>
      </div>
    </aside>
  );
}
