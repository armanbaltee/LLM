import { useNavigate } from 'react-router-dom';
import { BookOpen, Users, Video, Clock, CheckCircle, FileText, Send, ClipboardList } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const stats = [
  { label: 'My Courses', value: '3', icon: BookOpen, color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', change: 'Grade 10 Math' },
  { label: 'Total Students', value: '145', icon: Users, color: '#00d4ff', bg: 'rgba(0,212,255,0.12)', change: '+5 this month' },
  { label: 'Pending Assignments', value: '18', icon: FileText, color: '#ef4444', bg: 'rgba(239,68,68,0.12)', change: 'Requires grading' },
  { label: 'Next Live Class', value: '10:00 AM', icon: Video, color: '#10b981', bg: 'rgba(16,185,129,0.12)', change: 'In 45 minutes' },
];

const perfData = [
  { week: 'W1', avg: 72 }, { week: 'W2', avg: 74 }, { week: 'W3', avg: 71 }, { week: 'W4', avg: 78 }, { week: 'W5', avg: 82 }, { week: 'W6', avg: 85 }
];

const tasks = [
  { text: 'Mark attendance for 10th Grade Math', time: 'Today, 8:00 AM', done: true },
  { text: 'Start Live Session: Algebra Basics', time: 'Today, 10:00 AM', done: false },
  { text: 'Grade Mid-term Quizzes (18 left)', time: 'Today, 2:00 PM', done: false },
  { text: 'Upload recorded lecture for Sec B', time: 'Tomorrow', done: false },
];

export default function Dashboard({ setActivePage }) {
  const navigate = useNavigate();
  return (
    <div>
      <div className="page-header">
        <div className="page-title">Welcome back, Dr. Ahmed 👋</div>
        <div className="page-desc">Here is what's happening with your classes today.</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 28 }}>
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="stat-card" style={{ '--accent': s.color }}>
              <div className="stat-icon" style={{ background: s.bg }}><Icon size={20} style={{ color: s.color }} /></div>
              <div>
                <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
                <div className="stat-label">{s.label}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 5 }}>{s.change}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 28 }}>
        <div className="chart-card">
          <div className="flex-between" style={{ marginBottom: 18 }}>
            <div className="chart-title" style={{ margin: 0 }}>Class Average Performance Trend</div>
            <select className="form-select" style={{ width: 'auto', padding: '4px 10px', fontSize: 12 }}><option>10th Grade Math</option></select>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={perfData}>
              <defs><linearGradient id="gT" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.3} /><stop offset="95%" stopColor="#10b981" stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="week" /><YAxis domain={[60, 100]} />
              <Tooltip contentStyle={{ background: '#12121f', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, color: '#fff' }} />
              <Area type="monotone" dataKey="avg" stroke="#10b981" fill="url(#gT)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Today's To-Do List</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {tasks.map((t, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', padding: 10, background: 'var(--bg-secondary)', borderRadius: 8, opacity: t.done ? 0.6 : 1 }}>
                <div style={{ marginTop: 2 }}>{t.done ? <CheckCircle size={16} style={{ color: 'var(--green)' }} /> : <div style={{ width: 14, height: 14, border: '1.5px solid var(--text-muted)', borderRadius: '50%' }} />}</div>
                <div><div style={{ fontSize: 13, fontWeight: 500, textDecoration: t.done ? 'line-through' : 'none' }}>{t.text}</div><div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{t.time}</div></div>
              </div>
            ))}
          </div>
          <button className="btn btn-secondary btn-sm" style={{ width: '100%', marginTop: 16 }}>View All Tasks</button>
        </div>
      </div>

      <div className="section-header"><div className="section-title">Quick Actions</div></div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
        {[
          { label: 'Start Live Class', icon: Video, color: '#ef4444', path: '/live' },
          { label: 'Mark Attendance', icon: ClipboardList, color: '#10b981', path: '/attendance' },
          { label: 'Create Quiz', icon: FileText, color: '#00d4ff', path: '/quizzes' },
          { label: 'Message Students', icon: Send, color: '#1e6fff', path: '/dashboard' },
        ].map(q => {
          const Icon = q.icon;
          return (
            <div key={q.label} className="card" style={{ textAlign: 'center', cursor: 'pointer', padding: 18 }} onClick={() => { navigate(q.path); setActivePage(q.label); }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: `${q.color}15`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}><Icon size={20} style={{ color: q.color }} /></div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{q.label}</div>
            </div>
          )
        })}
      </div>
    </div>
  );
}
