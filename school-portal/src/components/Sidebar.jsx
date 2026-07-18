import { useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Users, GraduationCap, ClipboardList, Calendar, Megaphone, Settings, LogOut } from 'lucide-react';

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { label: 'Courses', icon: BookOpen, path: '/courses' },
  { label: 'Teachers', icon: Users, path: '/teachers' },
  { label: 'Students', icon: GraduationCap, path: '/students' },
  { label: 'Attendance', icon: ClipboardList, path: '/attendance' },
  { label: 'Exam Schedule', icon: Calendar, path: '/exams' },
  { label: 'Announcements', icon: Megaphone, path: '/announcements' },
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
          <span className="logo-role">School Portal</span>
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
            </div>
          );
        })}
      </div>
      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="user-avatar" style={{ background: 'linear-gradient(135deg,#1e6fff,#00d4ff)' }}>IS</div>
          <div style={{ flex: 1 }}>
            <div className="user-name">Islamabad School</div>
            <div className="user-email">admin@islamabadschool.pk</div>
          </div>
          <LogOut size={15} style={{ color: 'var(--text-muted)', cursor: 'pointer' }} />
        </div>
      </div>
    </aside>
  );
}
