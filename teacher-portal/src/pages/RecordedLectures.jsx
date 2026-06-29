import { useState } from 'react';
import { Upload, Play, Edit2, Trash2, Search, Clock, FileText } from 'lucide-react';

const initRec = [
  { id: 1, title: 'Lec 1: Algebra Intro', course: '10th Grade Math', date: 'Jul 01, 2024', duration: '45 mins', views: 32, size: '245 MB' },
  { id: 2, title: 'Lec 2: Quadratic Equations', course: '10th Grade Math', date: 'Jul 03, 2024', duration: '52 mins', views: 28, size: '280 MB' },
  { id: 3, title: 'Lec 1: Limits', course: 'Advanced Calculus', date: 'Jun 28, 2024', duration: '60 mins', views: 40, size: '310 MB' },
];

export default function RecordedLectures() {
  const [search, setSearch] = useState('');
  
  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div><div className="page-title">Recorded Lectures</div><div className="page-desc">Manage and upload pre-recorded video lessons</div></div>
          <button className="btn btn-primary"><Upload size={15} />Upload Lecture</button>
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 24 }}>
        {[{ l: 'Total Lectures', v: '24', c: '#1e6fff' }, { l: 'Total Views', v: '856', c: '#10b981' },
          { l: 'Storage Used', v: '8.4 GB', c: '#f59e0b' }, { l: 'Avg Duration', v: '50m', c: '#7c3aed' }].map((x, i) => (
          <div key={i} className="card" style={{ textAlign: 'center', borderTop: `2px solid ${x.c}` }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: x.c }}>{x.v}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{x.l}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="flex-between" style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 16, fontWeight: 700 }}>Lecture Library</div>
          <div style={{ display: 'flex', gap: 12 }}>
            <select className="form-select" style={{ padding: '6px 12px' }}><option>All Courses</option><option>10th Grade Math</option></select>
            <div className="search-bar" style={{ padding: '6px 12px' }}><Search size={14}/><input placeholder="Search lectures..." style={{ fontSize: 12 }} /></div>
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead><tr><th>Title</th><th>Course</th><th>Date Added</th><th>Duration</th><th>Views</th><th>Size</th><th>Actions</th></tr></thead>
            <tbody>
              {initRec.map((r, i) => (
                <tr key={r.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(30,111,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Play size={14} style={{ color: 'var(--blue)' }} />
                      </div>
                      <span style={{ fontWeight: 600 }}>{r.title}</span>
                    </div>
                  </td>
                  <td><span className="badge badge-blue">{r.course}</span></td>
                  <td style={{ fontSize: 12 }}>{r.date}</td>
                  <td style={{ fontSize: 12 }}><Clock size={12} style={{ display: 'inline', marginRight: 4, color: 'var(--orange)' }}/>{r.duration}</td>
                  <td style={{ fontWeight: 600 }}>{r.views}</td>
                  <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{r.size}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-secondary btn-sm btn-icon"><Edit2 size={13} /></button>
                      <button className="btn btn-secondary btn-sm btn-icon"><FileText size={13} title="Add Notes" /></button>
                      <button className="btn btn-danger btn-sm btn-icon"><Trash2 size={13} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
