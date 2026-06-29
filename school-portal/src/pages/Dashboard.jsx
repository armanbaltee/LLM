import { useNavigate } from 'react-router-dom';
import { Users, BookOpen, GraduationCap, Calendar, TrendingUp, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const stats = [
  { label: 'Total Students', value: '980', icon: GraduationCap, color: '#00d4ff', bg: 'rgba(0,212,255,0.12)', change: '+24 this month' },
  { label: 'Active Teachers', value: '42', icon: Users, color: '#10b981', bg: 'rgba(16,185,129,0.12)', change: '+2 this month' },
  { label: 'Active Courses', value: '18', icon: BookOpen, color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', change: '+3 new' },
  { label: 'Upcoming Exams', value: '6', icon: Calendar, color: '#7c3aed', bg: 'rgba(124,58,237,0.12)', change: 'Next: Jul 10' },
];

const enrollData = [
  { month: 'Jan', students: 820 }, { month: 'Feb', students: 845 }, { month: 'Mar', students: 870 },
  { month: 'Apr', students: 900 }, { month: 'May', students: 940 }, { month: 'Jun', students: 980 },
];

const subjectPerf = [
  { subject: 'Math', avg: 74 }, { subject: 'Physics', avg: 68 }, { subject: 'Chemistry', avg: 72 },
  { subject: 'Biology', avg: 81 }, { subject: 'English', avg: 85 }, { subject: 'CS', avg: 89 },
];

const recentActivity = [
  { type: 'success', text: 'Dr. Ahmed uploaded Math notes', time: '5 min ago' },
  { type: 'info', text: 'New student Ali Hassan enrolled', time: '18 min ago' },
  { type: 'warning', text: 'Physics exam results pending review', time: '1 hr ago' },
  { type: 'success', text: 'Monthly attendance report generated', time: '2 hrs ago' },
  { type: 'info', text: '12 new quiz submissions received', time: '3 hrs ago' },
];

const tStyle = { background: '#12121f', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, color: '#e8eaf0' };

export default function Dashboard({ setActivePage }) {
  const navigate = useNavigate();
  return (
    <div>
      <div className="page-header">
        <div className="page-title">School Dashboard</div>
        <div className="page-desc">Islamabad Model Academy — Overview & Performance</div>
      </div>

      {/* Stats */}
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

      {/* Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 28 }}>
        {[
          { label: 'Add Course', emoji: '📚', path: '/courses', color: '#f59e0b' },
          { label: 'Add Teacher', emoji: '👨‍🏫', path: '/teachers', color: '#10b981' },
          { label: 'Add Student', emoji: '🎓', path: '/students', color: '#00d4ff' },
          { label: 'New Exam', emoji: '📝', path: '/exams', color: '#7c3aed' },
        ].map(q => (
          <div key={q.label} className="card" style={{ textAlign: 'center', cursor: 'pointer', borderTop: `2px solid ${q.color}`, padding: 16 }}
            onClick={() => { navigate(q.path); setActivePage(q.label.split(' ')[1] || q.label); }}>
            <div style={{ fontSize: 26, marginBottom: 8 }}>{q.emoji}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: q.color }}>{q.label}</div>
          </div>
        ))}
      </div>

      {/* Charts + Activity */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 320px', gap: 20, marginBottom: 28 }}>
        <div className="chart-card">
          <div className="chart-title">Student Enrollment Trend</div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={enrollData}>
              <defs><linearGradient id="gS" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#1e6fff" stopOpacity={0.3} /><stop offset="95%" stopColor="#1e6fff" stopOpacity={0} />
              </linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis domain={[780, 1000]} />
              <Tooltip contentStyle={tStyle} />
              <Area type="monotone" dataKey="students" stroke="#1e6fff" fill="url(#gS)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <div className="chart-title">Avg. Score by Subject</div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={subjectPerf}>
              <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="subject" /><YAxis domain={[0, 100]} />
              <Tooltip contentStyle={tStyle} />
              <Bar dataKey="avg" fill="#10b981" radius={[4, 4, 0, 0]} name="Avg %" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card" style={{ padding: 20 }}>
          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 16 }}>Recent Activity</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {recentActivity.map((a, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <div style={{ marginTop: 2 }}>
                  {a.type === 'success' ? <CheckCircle size={14} style={{ color: 'var(--green)' }} /> :
                   a.type === 'warning' ? <AlertCircle size={14} style={{ color: 'var(--orange)' }} /> :
                   <Clock size={14} style={{ color: 'var(--blue-light)' }} />}
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 500 }}>{a.text}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Attendance Overview */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 18 }}>
        {[
          { subject: 'Mathematics', present: 91, absent: 9, teacher: 'Dr. Ahmed Khan' },
          { subject: 'Physics', present: 87, absent: 13, teacher: 'Prof. Sara Malik' },
          { subject: 'Chemistry', present: 93, absent: 7, teacher: 'Ms. Zara Ali' },
        ].map((s, i) => (
          <div key={i} className="card">
            <div style={{ fontWeight: 700, marginBottom: 4 }}>{s.subject}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 14 }}>{s.teacher}</div>
            <div style={{ display: 'flex', gap: 16, marginBottom: 10 }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--green)' }}>{s.present}%</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Present</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--red)' }}>{s.absent}%</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Absent</div>
              </div>
            </div>
            <div className="progress-bar"><div className="progress-fill" style={{ width: `${s.present}%` }} /></div>
          </div>
        ))}
      </div>
    </div>
  );
}
