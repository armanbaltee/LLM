import { useState } from 'react';
import { Plus, X, Megaphone, Trash2 } from 'lucide-react';

const initAnn = [
  { id: 1, title: 'Summer Vacations 2024', text: 'The school will remain closed for summer vacations from July 20 to August 15. All students are advised to collect their holiday homework before July 18.', target: 'All', date: 'Jun 25, 2024' },
  { id: 2, Math: 'Fee Submission Deadline', text: 'Last date for fee submission for the month of July is July 5th. Late fees will apply after this date.', target: 'Parents', date: 'Jun 28, 2024' },
  { id: 3, title: 'Staff Meeting', text: 'A mandatory staff meeting is scheduled for tomorrow at 2:00 PM in the main hall.', target: 'Teachers', date: 'Jun 27, 2024' },
];

export default function Announcements() {
  const [anns, setAnns] = useState(initAnn);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', text: '', target: 'All' });
  
  const handleSave = () => {
    if(!form.title) return;
    setAnns(a => [{ id: Date.now(), ...form, date: 'Just now' }, ...a]);
    setShowModal(false);
  };

  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div><div className="page-title">Announcements</div><div className="page-desc">Post notices for students, teachers, or parents</div></div>
          <button className="btn btn-primary" onClick={() => { setForm({ title: '', text: '', target: 'All' }); setShowModal(true); }}><Plus size={15} />New Announcement</button>
        </div>
      </div>
      
      <div style={{ display: 'grid', gap: 16 }}>
        {anns.map(a => (
          <div key={a.id} className="card" style={{ display: 'flex', gap: 16, padding: '20px 24px' }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(30,111,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Megaphone size={20} style={{ color: 'var(--blue)' }} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <div style={{ fontSize: 16, fontWeight: 700 }}>{a.title}</div>
                <button className="btn btn-danger btn-sm btn-icon" onClick={() => setAnns(x => x.filter(i => i.id !== a.id))}><Trash2 size={13} /></button>
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 12, lineHeight: 1.5 }}>{a.text}</div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <span className="badge badge-blue">To: {a.target}</span>
                <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Posted on {a.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><div className="modal-title">New Announcement</div><button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button></div>
            <div className="form-group"><label className="form-label">Title</label><input className="form-input" value={form.title} onChange={e => setForm(f => ({...f, title: e.target.value}))} /></div>
            <div className="form-group"><label className="form-label">Target Audience</label>
              <select className="form-select" value={form.target} onChange={e => setForm(f => ({...f, target: e.target.value}))}><option>All</option><option>Teachers</option><option>Students</option><option>Parents</option></select>
            </div>
            <div className="form-group"><label className="form-label">Message</label><textarea className="form-textarea" value={form.text} onChange={e => setForm(f => ({...f, text: e.target.value}))} /></div>
            <div className="modal-footer"><button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button><button className="btn btn-primary" onClick={handleSave}>Post Announcement</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
