import { useState } from 'react';
import { BookOpen, Users, Clock, Edit2, Play, FileText, Download, Trash2 } from 'lucide-react';

const courses = [
  { id: 1, title: '10th Grade Mathematics - Section A', students: 45, schedule: 'Mon/Wed/Fri 08:00 AM', status: 'Active', progress: 65, avg: 74 },
  { id: 2, title: '10th Grade Mathematics - Section B', students: 42, schedule: 'Tue/Thu/Sat 08:00 AM', status: 'Active', progress: 58, avg: 71 },
  { id: 3, title: 'Advanced Calculus (FSc Part 2)', students: 38, schedule: 'Mon/Wed 10:00 AM', status: 'Active', progress: 82, avg: 78 },
];

const materials = [
  { title: 'Chapter 5: Quadratic Equations (Notes)', type: 'PDF', size: '2.4 MB', date: 'Jul 01' },
  { title: 'Algebra Basics Practice Sheet', type: 'Doc', size: '1.1 MB', date: 'Jun 28' },
  { title: 'Mid-term Revision Guide', type: 'PDF', size: '4.5 MB', date: 'Jun 25' },
];

export default function MyCourses() {
  const [activeCourse, setActiveCourse] = useState(courses[0]);

  return (
    <div>
      <div className="page-header">
        <div className="page-title">My Courses</div>
        <div className="page-desc">Manage your assigned classes, upload notes and track progress</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 28 }}>
        {courses.map(c => (
          <div key={c.id} className="card" style={{ cursor: 'pointer', border: c.id === activeCourse.id ? '1px solid var(--green)' : '1px solid var(--border)' }} onClick={() => setActiveCourse(c)}>
            <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(16,185,129,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><BookOpen size={18} style={{ color: 'var(--green)' }} /></div>
              <div><div style={{ fontWeight: 700, fontSize: 14 }}>{c.title}</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{c.schedule}</div></div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}><Users size={12} style={{ display: 'inline', marginRight: 4 }} />{c.students} Students</div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Avg: <span style={{ fontWeight: 700, color: 'var(--blue-light)' }}>{c.avg}%</span></div>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 4 }}><span>Syllabus Covered</span><span>{c.progress}%</span></div>
              <div className="progress-bar"><div className="progress-fill" style={{ width: `${c.progress}%`, background: 'var(--green)' }} /></div>
            </div>
          </div>
        ))}
      </div>

      {activeCourse && (
        <div>
          <div className="section-header">
            <div className="section-title">Course Details: {activeCourse.title}</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-secondary btn-sm">Upload Material</button>
              <button className="btn btn-primary btn-sm" style={{ background: '#ef4444', boxShadow: 'none' }}><Play size={14} /> Start Live Class</button>
            </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
            <div className="card">
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Course Materials & Notes</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {materials.map((m, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: 'var(--bg-secondary)', borderRadius: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <FileText size={18} style={{ color: m.type === 'PDF' ? '#ef4444' : '#1e6fff' }} />
                      <div><div style={{ fontSize: 13, fontWeight: 600 }}>{m.title}</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{m.type} • {m.size}</div></div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{m.date}</span>
                      <button className="btn btn-secondary btn-sm btn-icon"><Download size={13} /></button>
                      <button className="btn btn-danger btn-sm btn-icon"><Trash2 size={13} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="card">
               <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Upcoming Schedule</div>
               <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                 {[
                   { t: 'Live Lecture: Quadratic Eq', d: 'Today, 08:00 AM', status: 'Next' },
                   { t: 'Quiz 2 Review', d: 'Wed, 08:00 AM', status: 'Scheduled' },
                   { t: 'Live Lecture: Matrices', d: 'Fri, 08:00 AM', status: 'Scheduled' }
                 ].map((s, i) => (
                   <div key={i} style={{ display: 'flex', gap: 12, padding: 10, borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
                     <div style={{ width: 8, height: 8, borderRadius: '50%', background: s.status === 'Next' ? 'var(--green)' : 'var(--text-muted)', marginTop: 4 }} />
                     <div>
                       <div style={{ fontSize: 13, fontWeight: s.status === 'Next' ? 700 : 500, color: s.status === 'Next' ? 'var(--green)' : 'var(--text-primary)' }}>{s.t}</div>
                       <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}><Clock size={10} style={{ display: 'inline', marginRight: 4 }}/>{s.d}</div>
                     </div>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
