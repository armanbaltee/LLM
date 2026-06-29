import { FileCheck, UploadCloud, CheckCircle } from 'lucide-react';

const assignments = [
  { id: 1, title: 'Algebra Practice Set 1', course: '10th Grade Math', deadline: 'Jul 15, 2024', status: 'Pending' },
  { id: 2, title: 'Physics Lab Report', course: 'Physics Part 1', deadline: 'Today, 11:59 PM', status: 'Pending' },
  { id: 3, title: 'English Essay: My Dream', course: 'English Communication', deadline: 'Jun 30, 2024', status: 'Submitted', grade: 'A' },
];

export default function Assignments() {
  return (
    <div>
      <div className="page-header">
        <div className="page-title">Assignments</div>
        <div className="page-desc">View pending tasks and upload your work</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {assignments.map(a => (
          <div key={a.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 32px' }}>
            <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
              <div style={{ width: 56, height: 56, borderRadius: 16, background: a.status === 'Submitted' ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FileCheck size={28} style={{ color: a.status === 'Submitted' ? 'var(--green)' : 'var(--orange)' }} />
              </div>
              <div>
                <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 6 }}>{a.title}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Course: {a.course}</div>
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>Deadline</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: a.deadline.includes('Today') ? 'var(--red)' : 'var(--text-primary)' }}>{a.deadline}</div>
              </div>
              
              <div style={{ width: 140 }}>
                {a.status === 'Pending' ? (
                  <button className="btn btn-primary" style={{ width: '100%' }}><UploadCloud size={16} /> Upload Work</button>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--green)', fontWeight: 700 }}>
                    <CheckCircle size={18} /> Submitted <span className="badge badge-green" style={{ marginLeft: 8 }}>Grade: {a.grade}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
