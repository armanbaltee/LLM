import { useState } from 'react';
import { Plus, Edit2, Trash2, X, Download, FileCheck, CheckCircle } from 'lucide-react';

const initAss = [
  { id: 1, title: 'Algebra Practice Set 1', course: '10th Grade Math', deadline: 'Jul 15, 2024', status: 'Active', submitted: 35, total: 45 },
  { id: 2, title: 'Quadratic Eq Problem Solving', course: '10th Grade Math', deadline: 'Jul 05, 2024', status: 'Grading', submitted: 42, total: 42 },
  { id: 3, title: 'Limits Assignment', course: 'Advanced Calculus', deadline: 'Jun 30, 2024', status: 'Completed', submitted: 38, total: 38 },
];

export default function Assignments() {
  const [assignments, setAssignments] = useState(initAss);
  const [showModal, setShowModal] = useState(false);
  
  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div><div className="page-title">Assignments</div><div className="page-desc">Create assignments and grade student submissions</div></div>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={15} />New Assignment</button>
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {assignments.map(a => (
          <div key={a.id} className="card" style={{ borderLeft: `3px solid ${a.status === 'Completed' ? '#10b981' : a.status === 'Active' ? '#1e6fff' : '#f59e0b'}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{a.title}</div>
              <span className={`badge ${a.status === 'Completed' ? 'badge-green' : a.status === 'Active' ? 'badge-blue' : 'badge-orange'}`}>{a.status}</span>
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16 }}>{a.course}</div>
            
            <div style={{ background: 'var(--bg-primary)', padding: 12, borderRadius: 8, marginBottom: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6 }}>
                <span style={{ color: 'var(--text-muted)' }}>Submission Rate</span>
                <span style={{ fontWeight: 600 }}>{Math.round((a.submitted/a.total)*100)}%</span>
              </div>
              <div className="progress-bar"><div className="progress-fill" style={{ width: `${(a.submitted/a.total)*100}%`, background: a.status === 'Completed' ? 'var(--green)' : 'var(--blue)' }} /></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginTop: 6, color: 'var(--text-muted)' }}>
                <span>{a.submitted} submitted</span><span>{a.total - a.submitted} pending</span>
              </div>
            </div>
            
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>Deadline: <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{a.deadline}</span></div>
            
            <div style={{ display: 'flex', gap: 8, borderTop: '1px solid var(--border)', paddingTop: 16 }}>
               {a.status === 'Grading' ? (
                 <button className="btn btn-primary btn-sm" style={{ flex: 1 }}><FileCheck size={12} /> Grade Now</button>
               ) : a.status === 'Completed' ? (
                 <button className="btn btn-secondary btn-sm" style={{ flex: 1 }}><CheckCircle size={12} /> View Results</button>
               ) : (
                 <button className="btn btn-secondary btn-sm" style={{ flex: 1 }}><Edit2 size={12} /> Edit</button>
               )}
               <button className="btn btn-secondary btn-sm btn-icon"><Download size={13} title="Download Submissions" /></button>
               <button className="btn btn-danger btn-sm btn-icon" onClick={() => setAssignments(x => x.filter(i => i.id !== a.id))}><Trash2 size={13} /></button>
            </div>
          </div>
        ))}
      </div>
      
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><div className="modal-title">New Assignment</div><button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button></div>
            <div className="form-group"><label className="form-label">Assignment Title</label><input className="form-input" placeholder="e.g. Algebra Practice Set 1" /></div>
            <div className="form-group"><label className="form-label">Course</label><select className="form-select"><option>10th Grade Math</option><option>Advanced Calculus</option></select></div>
            <div className="grid-2">
              <div className="form-group"><label className="form-label">Deadline</label><input className="form-input" type="date" /></div>
              <div className="form-group"><label className="form-label">Total Marks</label><input className="form-input" type="number" placeholder="50" /></div>
            </div>
            <div className="form-group"><label className="form-label">Instructions / Description</label><textarea className="form-textarea" placeholder="Enter assignment instructions..." /></div>
            <div className="form-group"><label className="form-label">Attach File (Optional)</label><input className="form-input" type="file" /></div>
            <div className="modal-footer"><button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button><button className="btn btn-primary" onClick={() => setShowModal(false)}>Publish Assignment</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
