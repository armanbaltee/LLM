import { useState } from 'react';
import { Plus, Edit2, Trash2, X, Calendar as CalendarIcon, Clock } from 'lucide-react';

const initExams = [
  { id: 1, title: 'Mid Term Mathematics', class: '10th Grade', subject: 'Mathematics', date: 'Jul 10, 2024', time: '09:00 AM - 11:30 AM', room: 'Hall A', status: 'Upcoming' },
  { id: 2, title: 'Physics Practical Test', class: '11th Grade', subject: 'Physics', date: 'Jul 12, 2024', time: '10:00 AM - 12:00 PM', room: 'Lab 1', status: 'Upcoming' },
  { id: 3, title: 'Chemistry Quiz 3', class: '12th Grade', subject: 'Chemistry', date: 'Jul 05, 2024', time: '08:30 AM - 09:15 AM', room: 'Room 102', status: 'Completed' },
  { id: 4, title: 'English Essay Writing', class: '9th Grade', subject: 'English', date: 'Jul 15, 2024', time: '11:00 AM - 01:00 PM', room: 'Room 205', status: 'Upcoming' },
];

export default function ExamSchedule() {
  const [exams, setExams] = useState(initExams);
  const [showModal, setShowModal] = useState(false);
  const empty = { title: '', class: '', subject: '', date: '', time: '', room: '', status: 'Upcoming' };
  const [form, setForm] = useState(empty);
  
  const handleSave = () => {
    if (!form.title) return;
    setExams(e => [...e, { id: Date.now(), ...form }]);
    setShowModal(false);
  };
  
  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div><div className="page-title">Exam Schedule</div><div className="page-desc">Manage school exam timetables</div></div>
          <button className="btn btn-primary" onClick={() => { setForm(empty); setShowModal(true); }}><Plus size={15} />Add Exam</button>
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {exams.map(e => (
          <div key={e.id} className="card" style={{ borderLeft: `3px solid ${e.status === 'Completed' ? '#10b981' : '#1e6fff'}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{e.title}</div>
              <span className={`badge ${e.status === 'Completed' ? 'badge-green' : 'badge-blue'}`}>{e.status}</span>
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12 }}>{e.class} • {e.subject}</div>
            
            <div style={{ display: 'grid', gap: 8, marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}><CalendarIcon size={14} style={{ color: 'var(--blue)' }} /> {e.date}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}><Clock size={14} style={{ color: 'var(--orange)' }} /> {e.time}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12 }}><span style={{ color: 'var(--purple)', fontWeight: 800, paddingLeft: 2 }}>📍</span> {e.room}</div>
            </div>
            
            <div style={{ display: 'flex', gap: 8, borderTop: '1px solid var(--border)', paddingTop: 16 }}>
               <button className="btn btn-secondary btn-sm" style={{ flex: 1 }}>Edit</button>
               <button className="btn btn-danger btn-sm btn-icon" onClick={() => setExams(x => x.filter(a => a.id !== e.id))}><Trash2 size={13} /></button>
            </div>
          </div>
        ))}
      </div>
      
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><div className="modal-title">Schedule New Exam</div>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button></div>
            <div className="form-group"><label className="form-label">Exam Title</label>
              <input className="form-input" placeholder="e.g. Mid Term Math" value={form.title} onChange={e => setForm(f => ({...f, title: e.target.value}))} /></div>
            <div className="grid-2">
              <div className="form-group"><label className="form-label">Class</label><input className="form-input" value={form.class} onChange={e => setForm(f => ({...f, class: e.target.value}))} /></div>
              <div className="form-group"><label className="form-label">Subject</label><input className="form-input" value={form.subject} onChange={e => setForm(f => ({...f, subject: e.target.value}))} /></div>
            </div>
            <div className="grid-2">
              <div className="form-group"><label className="form-label">Date</label><input className="form-input" type="date" value={form.date} onChange={e => setForm(f => ({...f, date: e.target.value}))} /></div>
              <div className="form-group"><label className="form-label">Time</label><input className="form-input" placeholder="09:00 AM - 11:00 AM" value={form.time} onChange={e => setForm(f => ({...f, time: e.target.value}))} /></div>
            </div>
            <div className="form-group"><label className="form-label">Room / Hall</label><input className="form-input" value={form.room} onChange={e => setForm(f => ({...f, room: e.target.value}))} /></div>
            <div className="modal-footer"><button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button><button className="btn btn-primary" onClick={handleSave}>Save Exam</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
