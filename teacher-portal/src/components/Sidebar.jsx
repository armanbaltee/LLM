import { useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, BookOpen, ClipboardList, HelpCircle, FileText, Video, PlaySquare, FileCheck, Trophy, Settings, LogOut } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { label: 'My Courses', icon: BookOpen, path: '/courses' },
  { label: 'Student Attendance', icon: ClipboardList, path: '/attendance' },
  { label: 'Quiz Manager', icon: HelpCircle, path: '/quizzes' },
  { label: 'Exam Manager', icon: FileText, path: '/exams' },
  { label: 'Live Class', icon: Video, path: '/live', badge: 'Live' },
  { label: 'Recorded Lectures', icon: PlaySquare, path: '/recorded' },
  { label: 'Assignments', icon: FileCheck, path: '/assignments', badge: '3' },
  { label: 'Leaderboard', icon: Trophy, path: '/leaderboard' },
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
          <span className="logo-role">Teacher Portal</span>
        </div>
      </div>
      <div className="sidebar-section">
        <div className="sidebar-section-label">Menu</div>
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <div key={item.path} className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => { navigate(item.path); setActivePage(item.label); }}>
              <Icon className="nav-icon" size={17} />{item.label}
              {item.badge && <span className="nav-badge" style={{ background: item.badge === 'Live' ? 'var(--red)' : 'var(--green)' }}>{item.badge}</span>}
            </div>
          );
        })}
      </div>
      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="user-avatar" style={{ background: 'linear-gradient(135deg,#10b981,#1e6fff)' }}>DK</div>
          <div style={{ flex: 1 }}>
            <div className="user-name">Dr. Ahmed Khan</div>
            <div className="user-email">ahmed@school.pk</div>
          </div>
          <LogOut size={15} style={{ color: 'var(--text-muted)', cursor: 'pointer' }} />
        </div>
      </div>
    </aside>
  );
}
