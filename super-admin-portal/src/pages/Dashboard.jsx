import { useNavigate } from 'react-router-dom';
import { TrendingUp, TrendingDown, School, Users, GraduationCap, BookOpen, DollarSign, Activity } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const stats = [
  { label: 'Total Schools', value: '24', change: '+3', up: true, icon: School, color: '#1e6fff', bg: 'rgba(30,111,255,0.12)' },
  { label: 'Total Teachers', value: '312', change: '+18', up: true, icon: Users, color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
  { label: 'Total Students', value: '8,740', change: '+245', up: true, icon: GraduationCap, color: '#00d4ff', bg: 'rgba(0,212,255,0.12)' },
  { label: 'Active Courses', value: '186', change: '+12', up: true, icon: BookOpen, color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
  { label: 'Monthly Revenue', value: 'Rs 4.2M', change: '+8.3%', up: true, icon: DollarSign, color: '#7c3aed', bg: 'rgba(124,58,237,0.12)' },
  { label: 'Active Sessions', value: '1,284', change: '-32', up: false, icon: Activity, color: '#ef4444', bg: 'rgba(239,68,68,0.12)' },
  { label: 'Subscriptions', value: '3,190', change: '+89', up: true, icon: DollarSign, color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
  { label: 'Avg. Score', value: '74.2%', change: '+1.8%', up: true, icon: TrendingUp, color: '#00d4ff', bg: 'rgba(0,212,255,0.12)' },
];

const enrollmentData = [
  { month: 'Jan', students: 6200, revenue: 3100000 },
  { month: 'Feb', students: 6580, revenue: 3290000 },
  { month: 'Mar', students: 7100, revenue: 3550000 },
  { month: 'Apr', students: 7420, revenue: 3710000 },
  { month: 'May', students: 8100, revenue: 4050000 },
  { month: 'Jun', students: 8740, revenue: 4370000 },
];

const topSchools = [
  { name: 'Islamabad Model Academy', students: 980, teachers: 42, status: 'Active' },
  { name: 'Lahore Excellence Center', students: 850, teachers: 38, status: 'Active' },
  { name: 'Karachi Smart School', students: 790, teachers: 35, status: 'Active' },
  { name: 'Peshawar Learning Hub', students: 620, teachers: 28, status: 'Active' },
  { name: 'Multan Education Center', students: 540, teachers: 24, status: 'Trial' },
];

const portalCards = [
  { label: 'School Portal', desc: 'Manage schools, courses & staff', emoji: '🏫', path: '/schools', color: '#1e6fff' },
  { label: 'Teacher Portal', desc: 'Classes, quizzes & attendance', emoji: '👨‍🏫', path: '/teachers', color: '#10b981' },
  { label: 'Student Portal', desc: 'Enrolments, results & progress', emoji: '🎓', path: '/students', color: '#00d4ff' },
];

export default function Dashboard({ setActivePage }) {
  const navigate = useNavigate();
  return (
    <div>
      <div className="page-header">
        <div className="page-title">Super Admin Dashboard</div>
        <div className="page-desc">Complete overview of AcademicHub platform — all portals, schools & metrics</div>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="stat-card" style={{ '--accent': s.color }}>
              <div className="stat-icon" style={{ background: s.bg }}>
                <Icon size={20} style={{ color: s.color }} />
              </div>
              <div className="stat-body">
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
                <div className={`stat-change ${s.up ? 'up' : 'down'}`}>
                  {s.up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                  {s.change} this month
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Portal Access */}
      <div className="section-header"><div className="section-title">Quick Portal Access</div></div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18, marginBottom: 28 }}>
        {portalCards.map((p) => (
          <div key={p.label} className="card" style={{ cursor: 'pointer', textAlign: 'center', borderTop: `3px solid ${p.color}` }}
            onClick={() => { navigate(p.path); setActivePage(p.label.split(' ')[0]); }}>
            <div style={{ fontSize: 36, marginBottom: 12 }}>{p.emoji}</div>
            <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 5 }}>{p.label}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{p.desc}</div>
            <div style={{ marginTop: 14 }}>
              <span className="btn btn-primary btn-sm">Open Portal →</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 28 }}>
        <div className="chart-card">
          <div className="chart-title">Student Enrollment Trend</div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={enrollmentData}>
              <defs>
                <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1e6fff" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#1e6fff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip contentStyle={{ background: '#12121f', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8 }} labelStyle={{ color: '#e8eaf0' }} />
              <Area type="monotone" dataKey="students" stroke="#1e6fff" fill="url(#grad1)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="chart-card">
          <div className="chart-title">Monthly Revenue (Rs)</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={enrollmentData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip contentStyle={{ background: '#12121f', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8 }} labelStyle={{ color: '#e8eaf0' }} />
              <Bar dataKey="revenue" fill="#7c3aed" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Schools */}
      <div className="section-header">
        <div className="section-title">Top Performing Schools</div>
        <button className="btn btn-secondary btn-sm" onClick={() => { navigate('/schools'); setActivePage('Schools'); }}>View All</button>
      </div>
      <div className="table-wrapper">
        <table>
          <thead><tr><th>School Name</th><th>Students</th><th>Teachers</th><th>Status</th><th>Fill Rate</th></tr></thead>
          <tbody>
            {topSchools.map((s, i) => (
              <tr key={i}>
                <td><div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div className="avatar" style={{ fontSize: 11 }}>{s.name[0]}</div>
                  <span style={{ fontWeight: 600 }}>{s.name}</span>
                </div></td>
                <td>{s.students.toLocaleString()}</td>
                <td>{s.teachers}</td>
                <td><span className={`badge ${s.status === 'Active' ? 'badge-green' : 'badge-orange'}`}>{s.status}</span></td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div className="progress-bar" style={{ flex: 1 }}>
                      <div className="progress-fill" style={{ width: `${Math.round(s.students / 10)}%` }} />
                    </div>
                    <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{Math.round(s.students / 10)}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
