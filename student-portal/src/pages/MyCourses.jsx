import { useState } from 'react';
import { PlayCircle, FileText, CheckCircle, Video } from 'lucide-react';

const courses = [
  { id: 1, title: '10th Grade Mathematics', teacher: 'Dr. Ahmed Khan', progress: 65, totalModules: 12, completedModules: 8, next: 'Quadratic Equations' },
  { id: 2, title: 'Physics (FSc Part 1)', teacher: 'Prof. Sara Malik', progress: 42, totalModules: 15, completedModules: 6, next: 'Newton\'s Laws of Motion' },
  { id: 3, title: 'English Communication', teacher: 'Ms. Hina Bashir', progress: 88, totalModules: 8, completedModules: 7, next: 'Essay Writing Final' },
];

export default function MyCourses() {
  const [activeCourse, setActiveCourse] = useState(courses[0]);

  return (
    <div>
      <div className="page-header">
        <div className="page-title">My Courses</div>
        <div className="page-desc">Resume learning where you left off</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20, marginBottom: 32 }}>
        {courses.map(c => (
          <div key={c.id} className="card" style={{ cursor: 'pointer', border: c.id === activeCourse.id ? '2px solid var(--cyan)' : '1px solid var(--border)', background: c.id === activeCourse.id ? 'rgba(0,212,255,0.03)' : 'var(--bg-card)' }} onClick={() => setActiveCourse(c)}>
            <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 4 }}>{c.title}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 20 }}>by {c.teacher}</div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 8, fontWeight: 700 }}><span>Course Progress</span><span style={{ color: 'var(--cyan)' }}>{c.progress}%</span></div>
            <div className="progress-bar" style={{ marginBottom: 12 }}><div className="progress-fill" style={{ width: `${c.progress}%` }} /></div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{c.completedModules} of {c.totalModules} modules completed</div>
          </div>
        ))}
      </div>

      {activeCourse && (
        <div className="card" style={{ padding: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <div>
              <div style={{ fontSize: 24, fontWeight: 800, marginBottom: 6 }}>{activeCourse.title} Curriculum</div>
              <div style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Instructor: {activeCourse.teacher}</div>
            </div>
            <button className="btn btn-primary" style={{ padding: '12px 24px', fontSize: 15 }}><PlayCircle size={18} /> Resume: {activeCourse.next}</button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              { t: 'Module 1: Algebra Basics', d: '3 Lessons • 2 Quizzes', status: 'done' },
              { t: 'Module 2: Linear Equations', d: '4 Lessons • 1 Quiz', status: 'done' },
              { t: 'Module 3: Quadratic Equations', d: '5 Lessons • 1 Assignment', status: 'current' },
              { t: 'Module 4: Geometry Introduction', d: '3 Lessons', status: 'locked' },
            ].map((m, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 20, background: 'rgba(0,0,0,0.2)', border: m.status === 'current' ? '1px solid var(--cyan)' : '1px solid rgba(255,255,255,0.05)', borderRadius: 16, opacity: m.status === 'locked' ? 0.5 : 1 }}>
                <div style={{ width: 48, height: 48, borderRadius: '50%', background: m.status === 'done' ? 'rgba(16,185,129,0.1)' : m.status === 'current' ? 'rgba(0,212,255,0.1)' : 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {m.status === 'done' ? <CheckCircle size={24} style={{ color: 'var(--green)' }} /> : m.status === 'current' ? <PlayCircle size={24} style={{ color: 'var(--cyan)' }} /> : <span style={{ fontWeight: 700, color: 'var(--text-muted)' }}>{i+1}</span>}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: m.status === 'current' ? 'var(--cyan)' : 'var(--text-primary)' }}>{m.t}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>{m.d}</div>
                </div>
                {m.status !== 'locked' && (
                  <div style={{ display: 'flex', gap: 10 }}>
                     <button className="btn btn-secondary btn-sm"><Video size={14}/> Lessons</button>
                     <button className="btn btn-secondary btn-sm"><FileText size={14}/> Materials</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
