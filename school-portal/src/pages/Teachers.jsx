import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, X, Star } from 'lucide-react';

const init = [
  { id: 1, name: 'Dr. Ahmed Khan', subject: 'Mathematics', email: 'ahmed@school.pk', phone: '0300-1234567', courses: 3, students: 145, rating: 4.9, status: 'Active' },
  { id: 2, name: 'Prof. Sara Malik', subject: 'Physics', email: 'sara@school.pk', phone: '0301-2345678', courses: 2, students: 120, rating: 4.8, status: 'Active' },
  { id: 3, name: 'Ms. Zara Ali', subject: 'Chemistry', email: 'zara@school.pk', phone: '0302-3456789', courses: 2, students: 98, rating: 4.7, status: 'Active' },
  { id: 4, name: 'Ms. Hina Bashir', subject: 'English', email: 'hina@school.pk', phone: '0303-4567890', courses: 2, students: 87, rating: 4.6, status: 'Active' },
  { id: 5, name: 'Dr. Nadia Hussain', subject: 'Computer Science', email: 'nadia@school.pk', phone: '0304-5678901', courses: 3, students: 110, rating: 4.9, status: 'Active' },
  { id: 6, name: 'Mr. Usman Raza', subject: 'Biology', email: 'usman@school.pk', phone: '0305-6789012', courses: 2, students: 75, rating: 4.5, status: 'Inactive' },
];
const empty = { name: '', subject: '', email: '', phone: '', status: 'Active' };

export default function Teachers() {
  const [teachers, setTeachers] = useState(init);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const filtered = teachers.filter(t => t.name.toLowerCase().includes(search.toLowerCase()) || t.subject.toLowerCase().includes(search.toLowerCase()));
  const openAdd = () => { setForm(empty); setEditId(null); setShowModal(true); };
  const openEdit = t => { setForm({ name: t.name, subject: t.subject, email: t.email, phone: t.phone, status: t.status }); setEditId(t.id); setShowModal(true); };
  const handleDelete = id => setTeachers(t => t.filter(x => x.id !== id));
  const handleSave = () => {
    if (!form.name) return;
    if (editId) setTeachers(t => t.map(x => x.id === editId ? { ...x, ...form } : x));
    else setTeachers(t => [...t, { id: Date.now(), ...form, courses: 0, students: 0, rating: 0 }]);
    setShowModal(false);
  };

  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div><div className="page-title">Teacher Management</div><div className="page-desc">Manage school teaching staff</div></div>
          <button className="btn btn-primary" onClick={openAdd}><Plus size={15} />Add Teacher</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 24 }}>
        {[{ l: 'Total Teachers', v: teachers.length, c: '#10b981' }, { l: 'Active', v: teachers.filter(t => t.status === 'Active').length, c: '#1e6fff' },
          { l: 'Total Students', v: teachers.reduce((a, b) => a + b.students, 0), c: '#00d4ff' }, { l: 'Avg Rating', v: (teachers.reduce((a, b) => a + b.rating, 0) / teachers.length).toFixed(1) + '★', c: '#f59e0b' }].map((x, i) => (
          <div key={i} className="card" style={{ textAlign: 'center', borderTop: `2px solid ${x.c}` }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: x.c }}>{x.v}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{x.l}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 18 }}>
        <div className="search-bar" style={{ flex: 1 }}><Search size={15} style={{ color: 'var(--text-muted)' }} /><input placeholder="Search teachers..." value={search} onChange={e => setSearch(e.target.value)} /></div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }}>
        {filtered.map(t => (
          <div key={t.id} className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: 'linear-gradient(135deg,#10b981,#1e6fff)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 800, color: '#fff' }}>
                {t.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700 }}>{t.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{t.subject}</div>
              </div>
              <span className={`badge ${t.status === 'Active' ? 'badge-green' : 'badge-red'}`}>{t.status}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 14, textAlign: 'center' }}>
              {[{ l: 'Courses', v: t.courses }, { l: 'Students', v: t.students }, { l: 'Rating', v: t.rating + '★' }].map(x => (
                <div key={x.l} style={{ background: 'var(--bg-primary)', borderRadius: 8, padding: '8px 4px' }}>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{x.v}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{x.l}</div>
                </div>
              ))}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>✉ {t.email}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 14 }}>📞 {t.phone}</div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={() => openEdit(t)}><Edit2 size={12} />Edit</button>
              <button className="btn btn-danger btn-sm btn-icon" onClick={() => handleDelete(t.id)}><Trash2 size={13} /></button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><div className="modal-title">{editId ? 'Edit Teacher' : 'Add Teacher'}</div>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button></div>
            {[['name','Full Name','Dr. Ahmed Khan'],['subject','Subject','Mathematics'],['email','Email','ahmed@school.pk'],['phone','Phone','0300-1234567']].map(([k,l,ph]) => (
              <div className="form-group" key={k}><label className="form-label">{l}</label>
                <input className="form-input" placeholder={ph} value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} /></div>
            ))}
            <div className="form-group"><label className="form-label">Status</label>
              <select className="form-select" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}><option>Active</option><option>Inactive</option></select></div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>{editId ? 'Save' : 'Add Teacher'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
