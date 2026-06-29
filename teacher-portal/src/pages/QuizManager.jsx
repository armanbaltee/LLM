import { useState } from 'react';
import { Plus, Edit2, Trash2, X, HelpCircle, Check, PlayCircle } from 'lucide-react';

const initQuizzes = [
  { id: 1, title: 'Algebra Basics', course: '10th Grade Math', questions: 15, duration: '20 mins', status: 'Active', submissions: 42, avg: 85 },
  { id: 2, title: 'Quadratic Equations', course: '10th Grade Math', questions: 20, duration: '30 mins', status: 'Active', submissions: 38, avg: 72 },
  { id: 3, title: 'Derivatives Quiz', course: 'Advanced Calculus', questions: 10, duration: '15 mins', status: 'Draft', submissions: 0, avg: 0 },
];

export default function QuizManager() {
  const [quizzes, setQuizzes] = useState(initQuizzes);
  const [showModal, setShowModal] = useState(false);
  
  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div><div className="page-title">Quiz Manager</div><div className="page-desc">Create MCQ quizzes and mock tests</div></div>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}><Plus size={15} />Create Quiz</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {quizzes.map(q => (
          <div key={q.id} className="card" style={{ borderLeft: `3px solid ${q.status === 'Active' ? '#10b981' : '#f59e0b'}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{q.title}</div>
              <span className={`badge ${q.status === 'Active' ? 'badge-green' : 'badge-orange'}`}>{q.status}</span>
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16 }}>{q.course}</div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}><HelpCircle size={14} style={{ color: 'var(--blue)' }}/> {q.questions} Questions</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}><PlayCircle size={14} style={{ color: 'var(--purple)' }}/> {q.duration}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}><Check size={14} style={{ color: 'var(--green)' }}/> {q.submissions} Subs</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>Avg: <span style={{ fontWeight: 700 }}>{q.avg}%</span></div>
            </div>
            
            <div style={{ display: 'flex', gap: 8, borderTop: '1px solid var(--border)', paddingTop: 16 }}>
               <button className="btn btn-secondary btn-sm" style={{ flex: 1 }}><Edit2 size={12} /> Edit</button>
               <button className="btn btn-secondary btn-sm" style={{ flex: 1 }}>Results</button>
               <button className="btn btn-danger btn-sm btn-icon" onClick={() => setQuizzes(x => x.filter(i => i.id !== q.id))}><Trash2 size={13} /></button>
            </div>
          </div>
        ))}
      </div>
      
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><div className="modal-title">Create New Quiz</div><button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button></div>
            <div className="form-group"><label className="form-label">Quiz Title</label><input className="form-input" placeholder="e.g. Algebra Basics" /></div>
            <div className="form-group"><label className="form-label">Course</label><select className="form-select"><option>10th Grade Math</option><option>Advanced Calculus</option></select></div>
            <div className="grid-2">
              <div className="form-group"><label className="form-label">Duration (mins)</label><input className="form-input" type="number" placeholder="20" /></div>
              <div className="form-group"><label className="form-label">Status</label><select className="form-select"><option>Draft</option><option>Active</option></select></div>
            </div>
            <div className="modal-footer"><button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button><button className="btn btn-primary">Proceed to Questions</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
