import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, School, Users, GraduationCap, BookOpen,
  BarChart3, CreditCard, Newspaper, Briefcase, Settings,
  LogOut, Shield
} from 'lucide-react';

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { label: 'Schools', icon: School, path: '/schools', badge: '12' },
  { label: 'Teachers', icon: Users, path: '/teachers' },
  { label: 'Students', icon: GraduationCap, path: '/students' },
  { label: 'Courses', icon: BookOpen, path: '/courses' },
  { label: 'Reports', icon: BarChart3, path: '/reports' },
  { label: 'Subscriptions', icon: CreditCard, path: '/subscriptions' },
  { label: 'Blog & SEO', icon: Newspaper, path: '/blog' },
  { label: 'Jobs & News', icon: Briefcase, path: '/jobs' },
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
          <span className="logo-role">Super Admin</span>
        </div>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-section-label">Main Menu</div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <div
              key={item.path}
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => { navigate(item.path); setActivePage(item.label); }}
            >
              <Icon className="nav-icon" size={17} />
              {item.label}
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </div>
          );
        })}
      </div>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="user-avatar">SA</div>
          <div className="user-info">
            <div className="user-name">Super Admin</div>
            <div className="user-email">admin@academichub.pk</div>
          </div>
          <LogOut size={15} style={{ color: 'var(--text-muted)', marginLeft: 4, cursor: 'pointer' }} />
        </div>
      </div>
    </aside>
  );
}
