import { useState } from 'react';
import { FileText, Edit2, Download, Search } from 'lucide-react';

const initExams = [
  { id: 1, title: 'Mid-term Mathematics', course: '10th Grade Math', date: 'Jul 10, 2024', status: 'Grading', submissions: 45, graded: 25 },
  { id: 2, title: 'Calculus Final Exam', course: 'Advanced Calculus', date: 'Jun 20, 2024', status: 'Completed', submissions: 38, graded: 38 },
];

export default function ExamManager() {
  
  
  return (
    <div>
      <div className="page-header">
        <div className="page-title">Exam Manager</div>
        <div className="page-desc">Enter marks and view results for major exams</div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 24 }}>
        {[{ l: 'Exams Completed', v: '1', c: '#10b981' }, { l: 'Pending Grading', v: '1', c: '#f59e0b' },
          { l: 'Avg Exam Score', v: '78%', c: '#1e6fff' }, { l: 'Total Scripts graded', v: '63', c: '#7c3aed' }].map((x, i) => (
          <div key={i} className="card" style={{ textAlign: 'center', borderTop: `2px solid ${x.c}` }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: x.c }}>{x.v}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{x.l}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="flex-between" style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 16, fontWeight: 700 }}>Assigned Exams</div>
          <div className="search-bar" style={{ padding: '6px 12px' }}><Search size={14}/><input placeholder="Search exams..." style={{ fontSize: 12 }} /></div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead><tr><th>Exam Title</th><th>Course</th><th>Date</th><th>Status</th><th>Progress</th><th>Actions</th></tr></thead>
            <tbody>
              {initExams.map((e, i) => (
                <tr key={e.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <FileText size={16} style={{ color: 'var(--purple)' }} />
                      <span style={{ fontWeight: 600 }}>{e.title}</span>
                    </div>
                  </td>
                  <td><span className="badge badge-blue">{e.course}</span></td>
                  <td style={{ fontSize: 12 }}>{e.date}</td>
                  <td><span className={`badge ${e.status === 'Completed' ? 'badge-green' : 'badge-orange'}`}>{e.status}</span></td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="progress-bar" style={{ width: 60 }}><div className="progress-fill" style={{ width: `${(e.graded/e.submissions)*100}%`, background: e.status === 'Completed' ? 'var(--green)' : 'var(--orange)' }} /></div>
                      <span style={{ fontSize: 11, fontWeight: 600 }}>{e.graded}/{e.submissions}</span>
                    </div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-secondary btn-sm"><Edit2 size={12} /> Enter Marks</button>
                      <button className="btn btn-secondary btn-sm btn-icon"><Download size={13} /></button>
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
