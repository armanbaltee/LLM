import { useNavigate } from 'react-router-dom';
import { BookOpen, Video, FileText, CheckCircle, Clock, Award, Sparkles, BookCopy } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const perfData = [
  { test: 'T1', score: 65 }, { test: 'T2', score: 72 }, { test: 'T3', score: 68 }, { test: 'T4', score: 85 }, { test: 'T5', score: 82 }, { test: 'T6', score: 90 }
];

const schedule = [
  { title: 'Live: Algebra Revision', time: '10:00 AM - 11:00 AM', subject: 'Math', type: 'Live' },
  { title: 'Submit: Physics Lab Report', time: 'Before 11:59 PM', subject: 'Physics', type: 'Deadline' },
  { title: 'Quiz: Organic Chemistry', time: '02:00 PM', subject: 'Chemistry', type: 'Test' },
];

const enrolled = [
  { title: '10th Grade Mathematics', progress: 65, next: 'Chapter 5: Quadratics' },
  { title: 'Physics FSc Part 1', progress: 42, next: 'Newton\'s Laws' },
];

export default function Dashboard({ setActivePage }) {
  const navigate = useNavigate();
  return (
    <div>
      <div className="page-header">
        <div className="page-title">Ready to learn, Ali? 🚀</div>
        <div className="page-desc">Here is your academic overview and today's schedule</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20, marginBottom: 32 }}>
        {[
          { label: 'Overall Attendance', value: '92%', icon: CheckCircle, color: '#00d4ff' },
          { label: 'Average Score', value: '84%', icon: Award, color: '#7c3aed' },
          { label: 'Pending Assignments', value: '2', icon: FileText, color: '#f59e0b' },
          { label: 'Study Hours (Week)', value: '18h', icon: Clock, color: '#ec4899' },
        ].map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="stat-card" style={{ '--accent': s.color }}>
              <div className="stat-icon" style={{ background: `${s.color}15` }}><Icon size={24} style={{ color: s.color }} /></div>
              <div>
                <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24, marginBottom: 32 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {/* AI Banner */}
          <div className="card" style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.1), rgba(124,58,237,0.1))', border: '1px solid rgba(124,58,237,0.3)', padding: 24, display: 'flex', alignItems: 'center', gap: 20 }}>
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'linear-gradient(135deg,var(--cyan),var(--purple))', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px rgba(0,212,255,0.4)' }}><Sparkles size={28} color="#fff" /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>Need help with Math homework?</div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>I noticed you have an assignment due tonight. I can help explain quadratic equations step-by-step.</div>
            </div>
            <button className="btn btn-primary" style={{ background: 'linear-gradient(135deg, #7c3aed, #00d4ff)' }}>Ask AI Tutor</button>
          </div>

          <div className="chart-card">
            <div className="chart-title">Test Performance Progress</div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={perfData}>
                <defs><linearGradient id="gC" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#00d4ff" stopOpacity={0.4} /><stop offset="95%" stopColor="#00d4ff" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="test" /><YAxis domain={[50, 100]} />
                <Tooltip contentStyle={{ background: '#12121f', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: '#fff' }} />
                <Area type="monotone" dataKey="score" stroke="#00d4ff" fill="url(#gC)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="card">
            <div className="section-title" style={{ marginBottom: 16 }}>Today's Schedule</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {schedule.map((s, i) => (
                <div key={i} style={{ display: 'flex', gap: 12, padding: 12, background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 12 }}>
                  <div style={{ marginTop: 2 }}>{s.type === 'Live' ? <Video size={16} color="var(--red)"/> : s.type === 'Test' ? <FileText size={16} color="var(--cyan)"/> : <Clock size={16} color="var(--orange)"/>}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>{s.title}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>{s.time} • <span style={{ color: 'var(--purple)', fontWeight: 600 }}>{s.subject}</span></div>
                  </div>
                </div>
              ))}
            </div>
            <button className="btn btn-secondary btn-sm" style={{ width: '100%', marginTop: 16 }}>View Full Timetable</button>
          </div>
          
          <div className="card">
             <div className="section-title" style={{ marginBottom: 16 }}>Continue Learning</div>
             <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
               {enrolled.map((e, i) => (
                 <div key={i}>
                   <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}><span style={{ fontSize: 13, fontWeight: 700 }}>{e.title}</span><span style={{ fontSize: 12, fontWeight: 700, color: 'var(--cyan)' }}>{e.progress}%</span></div>
                   <div className="progress-bar" style={{ marginBottom: 6 }}><div className="progress-fill" style={{ width: `${e.progress}%` }} /></div>
                   <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Up next: {e.next}</div>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>

      <div className="ai-fab"><Sparkles size={28} /></div>
    </div>
  );
}
