import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, X, Star } from 'lucide-react';

const initialTeachers = [
  { id: 1, name: 'Dr. Ahmed Khan', subject: 'Mathematics', school: 'Islamabad Model Academy', students: 180, rating: 4.9, courses: 4, status: 'Active', joined: 'Jan 2024' },
  { id: 2, name: 'Prof. Sara Malik', subject: 'Physics', school: 'Lahore Excellence Center', students: 145, rating: 4.8, courses: 3, status: 'Active', joined: 'Feb 2024' },
  { id: 3, name: 'Ms. Zara Ali', subject: 'Chemistry', school: 'Karachi Smart School', students: 130, rating: 4.7, courses: 3, status: 'Active', joined: 'Mar 2024' },
  { id: 4, name: 'Mr. Usman Raza', subject: 'Biology', school: 'Peshawar Learning Hub', students: 110, rating: 4.6, courses: 2, status: 'Active', joined: 'Apr 2024' },
  { id: 5, name: 'Ms. Hina Bashir', subject: 'English', school: 'Multan Education Center', students: 95, rating: 4.5, courses: 2, status: 'Active', joined: 'May 2024' },
  { id: 6, name: 'Mr. Tariq Shah', subject: 'Urdu', school: 'Rawalpindi Academy', students: 88, rating: 4.4, courses: 2, status: 'Inactive', joined: 'Jun 2024' },
  { id: 7, name: 'Dr. Nadia Hussain', subject: 'Computer Science', school: 'Islamabad Model Academy', students: 200, rating: 4.9, courses: 5, status: 'Active', joined: 'Jan 2024' },
];

const emptyForm = { name: '', subject: '', school: '', status: 'Active' };

export default function TeacherManagement() {
  const [teachers, setTeachers] = useState(initialTeachers);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);

  const filtered = teachers.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.subject.toLowerCase().includes(search.toLowerCase()) ||
    t.school.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => { setForm(emptyForm); setEditId(null); setShowModal(true); };
  const openEdit = (t) => { setForm({ name: t.name, subject: t.subject, school: t.school, status: t.status }); setEditId(t.id); setShowModal(true); };
  const handleDelete = (id) => setTeachers(t => t.filter(x => x.id !== id));
  const handleSave = () => {
    if (!form.name) return;
    if (editId) {
      setTeachers(t => t.map(x => x.id === editId ? { ...x, ...form } : x));
    } else {
      setTeachers(t => [...t, { id: Date.now(), ...form, students: 0, rating: 0, courses: 0, joined: 'Now' }]);
    }
    setShowModal(false);
  };

  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div>
            <div className="page-title">Teacher Management</div>
            <div className="page-desc">All teachers across all registered schools</div>
          </div>
          <button className="btn btn-primary" onClick={openAdd}><Plus size={15} />Add Teacher</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total Teachers', value: teachers.length, color: '#10b981' },
          { label: 'Active', value: teachers.filter(t => t.status === 'Active').length, color: '#1e6fff' },
          { label: 'Total Students Taught', value: teachers.reduce((a, b) => a + b.students, 0), color: '#00d4ff' },
          { label: 'Avg. Rating', value: (teachers.reduce((a, b) => a + b.rating, 0) / teachers.length).toFixed(1) + '★', color: '#f59e0b' },
        ].map((c, i) => (
          <div key={i} className="card" style={{ textAlign: 'center', borderTop: `2px solid ${c.color}` }}>
            <div style={{ fontSize: 28, fontWeight: 800, color: c.color }}>{c.value}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{c.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 18 }}>
        <div className="search-bar" style={{ flex: 1 }}>
          <Search size={15} style={{ color: 'var(--text-muted)' }} />
          <input placeholder="Search by name, subject or school..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="form-select" style={{ width: 160 }}>
          <option>All Schools</option>
          {[...new Set(initialTeachers.map(t => t.school))].map(s => <option key={s}>{s}</option>)}
        </select>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>#</th><th>Teacher</th><th>Subject</th><th>School</th><th>Students</th><th>Courses</th><th>Rating</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map((t, i) => (
              <tr key={t.id}>
                <td style={{ color: 'var(--text-muted)' }}>{i + 1}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div className="avatar" style={{ background: 'linear-gradient(135deg, #10b981, #1e6fff)' }}>{t.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</div>
                    <div>
                      <div style={{ fontWeight: 600 }}>{t.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Joined {t.joined}</div>
                    </div>
                  </div>
                </td>
                <td><span className="badge badge-blue">{t.subject}</span></td>
                <td style={{ fontSize: 12 }}>{t.school}</td>
                <td>{t.students}</td>
                <td>{t.courses}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Star size={12} style={{ color: '#f59e0b' }} fill="#f59e0b" />
                    <span style={{ fontWeight: 600 }}>{t.rating}</span>
                  </div>
                </td>
                <td><span className={`badge ${t.status === 'Active' ? 'badge-green' : 'badge-red'}`}>{t.status}</span></td>
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-secondary btn-sm btn-icon" onClick={() => openEdit(t)}><Edit2 size={13} /></button>
                    <button className="btn btn-danger btn-sm btn-icon" onClick={() => handleDelete(t.id)}><Trash2 size={13} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title">{editId ? 'Edit Teacher' : 'Add New Teacher'}</div>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button>
            </div>
            {[['name', 'Full Name', 'e.g. Dr. Ahmed Khan'], ['subject', 'Subject', 'e.g. Mathematics'], ['school', 'School', 'e.g. Islamabad Model Academy']].map(([key, label, ph]) => (
              <div className="form-group" key={key}>
                <label className="form-label">{label}</label>
                <input className="form-input" placeholder={ph} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
              </div>
            ))}
            <div className="form-group">
              <label className="form-label">Status</label>
              <select className="form-select" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                <option>Active</option><option>Inactive</option>
              </select>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>{editId ? 'Save Changes' : 'Add Teacher'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
