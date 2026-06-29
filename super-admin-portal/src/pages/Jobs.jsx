import { useState } from 'react';
import { Plus, Edit2, Trash2, X, Briefcase, MapPin, Clock } from 'lucide-react';

const initialJobs = [
  { id: 1, title: 'Mathematics Teacher', org: 'Islamabad Model Academy', location: 'Islamabad', type: 'Full-time', deadline: 'Jul 15, 2024', category: 'Teaching', status: 'Active' },
  { id: 2, title: 'PPSC Exam Preparation Course', org: 'AcademicHub', location: 'Online', type: 'Course', deadline: 'Ongoing', category: 'Competitive Exam', status: 'Active' },
  { id: 3, title: 'Physics Lab Assistant', org: 'Lahore Excellence Center', location: 'Lahore', type: 'Part-time', deadline: 'Jul 20, 2024', category: 'Teaching', status: 'Active' },
  { id: 4, title: 'ISSB Coaching Session', org: 'AcademicHub', location: 'Online', type: 'Workshop', deadline: 'Jul 25, 2024', category: 'Defense', status: 'Active' },
  { id: 5, title: 'Computer Science Lecturer', org: 'Karachi Smart School', location: 'Karachi', type: 'Full-time', deadline: 'Aug 1, 2024', category: 'Teaching', status: 'Draft' },
  { id: 6, title: 'FBISE Board Exam Notice 2024', org: 'FBISE', location: 'National', type: 'Notice', deadline: 'Aug 10, 2024', category: 'Board News', status: 'Active' },
];

const categories = ['Teaching', 'Competitive Exam', 'Defense', 'Board News', 'Academic Research'];
const emptyForm = { title: '', org: '', location: '', type: 'Full-time', deadline: '', category: categories[0], status: 'Active' };

export default function Jobs() {
  const [jobs, setJobs] = useState(initialJobs);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);

  const openAdd = () => { setForm(emptyForm); setEditId(null); setShowModal(true); };
  const openEdit = (j) => { setForm({ title: j.title, org: j.org, location: j.location, type: j.type, deadline: j.deadline, category: j.category, status: j.status }); setEditId(j.id); setShowModal(true); };
  const handleDelete = (id) => setJobs(j => j.filter(x => x.id !== id));
  const handleSave = () => {
    if (!form.title) return;
    if (editId) setJobs(j => j.map(x => x.id === editId ? { ...x, ...form } : x));
    else setJobs(j => [...j, { id: Date.now(), ...form }]);
    setShowModal(false);
  };

  const catColor = { Teaching: 'badge-blue', 'Competitive Exam': 'badge-purple', Defense: 'badge-orange', 'Board News': 'badge-green', 'Academic Research': 'badge-blue' };

  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div>
            <div className="page-title">Jobs & Academic News</div>
            <div className="page-desc">Latest job postings, exam notices and academic opportunities</div>
          </div>
          <button className="btn btn-primary" onClick={openAdd}><Plus size={15} />Add Posting</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total Postings', value: jobs.length, color: '#1e6fff' },
          { label: 'Active', value: jobs.filter(j => j.status === 'Active').length, color: '#10b981' },
          { label: 'Teaching Jobs', value: jobs.filter(j => j.category === 'Teaching').length, color: '#f59e0b' },
          { label: 'Exam Notices', value: jobs.filter(j => j.category === 'Board News').length, color: '#00d4ff' },
        ].map((c, i) => (
          <div key={i} className="card" style={{ textAlign: 'center', borderTop: `2px solid ${c.color}` }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: c.color }}>{c.value}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{c.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
        {jobs.map((j) => (
          <div key={j.id} className="card" style={{ borderLeft: `3px solid ${j.category === 'Board News' ? '#10b981' : j.category === 'Defense' ? '#f59e0b' : '#1e6fff'}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{j.title}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{j.org}</div>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button className="btn btn-secondary btn-sm btn-icon" onClick={() => openEdit(j)}><Edit2 size={12} /></button>
                <button className="btn btn-danger btn-sm btn-icon" onClick={() => handleDelete(j.id)}><Trash2 size={12} /></button>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--text-secondary)' }}>
                <MapPin size={12} />{j.location}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--text-secondary)' }}>
                <Clock size={12} />Deadline: {j.deadline}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
              <span className={`badge ${catColor[j.category] || 'badge-blue'}`}>{j.category}</span>
              <span className="badge badge-orange">{j.type}</span>
              <span className={`badge ${j.status === 'Active' ? 'badge-green' : 'badge-orange'}`}>{j.status}</span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">{editId ? 'Edit Posting' : 'New Job / Notice'}</div>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button>
            </div>
            {[['title', 'Title', 'e.g. Mathematics Teacher'], ['org', 'Organization', 'e.g. Islamabad Model Academy'], ['location', 'Location', 'e.g. Islamabad'], ['deadline', 'Deadline', 'e.g. Jul 15, 2024']].map(([k, l, ph]) => (
              <div className="form-group" key={k}>
                <label className="form-label">{l}</label>
                <input className="form-input" placeholder={ph} value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} />
              </div>
            ))}
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Type</label>
                <select className="form-select" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
                  {['Full-time', 'Part-time', 'Course', 'Workshop', 'Notice'].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="form-select" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                  {categories.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>{editId ? 'Save Changes' : 'Publish'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
