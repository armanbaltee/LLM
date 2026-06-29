import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, X, BookOpen } from 'lucide-react';

const initialCourses = [
  { id: 1, title: 'Mathematics Grade 10', subject: 'Mathematics', teacher: 'Dr. Ahmed Khan', school: 'Islamabad Model Academy', students: 145, duration: '6 months', level: 'Intermediate', status: 'Active', price: 2500 },
  { id: 2, title: 'Physics for FSc', subject: 'Physics', teacher: 'Prof. Sara Malik', school: 'Lahore Excellence Center', students: 120, duration: '8 months', level: 'Advanced', status: 'Active', price: 3000 },
  { id: 3, title: 'Chemistry Basics', subject: 'Chemistry', teacher: 'Ms. Zara Ali', school: 'Karachi Smart School', students: 98, duration: '4 months', level: 'Beginner', status: 'Active', price: 2000 },
  { id: 4, title: 'English Communication', subject: 'English', teacher: 'Ms. Hina Bashir', school: 'Multan Education Center', students: 87, duration: '3 months', level: 'Beginner', status: 'Active', price: 1500 },
  { id: 5, title: 'Biology for MBBS', subject: 'Biology', teacher: 'Mr. Usman Raza', school: 'Peshawar Learning Hub', students: 75, duration: '10 months', level: 'Advanced', status: 'Active', price: 4000 },
  { id: 6, title: 'Computer Science A-Level', subject: 'CS', teacher: 'Dr. Nadia Hussain', school: 'Islamabad Model Academy', students: 110, duration: '12 months', level: 'Advanced', status: 'Active', price: 5000 },
  { id: 7, title: 'Urdu Literature', subject: 'Urdu', teacher: 'Mr. Tariq Shah', school: 'Rawalpindi Academy', students: 65, duration: '4 months', level: 'Intermediate', status: 'Inactive', price: 1200 },
];

const emptyForm = { title: '', subject: '', teacher: '', school: '', level: 'Beginner', status: 'Active', price: '' };

export default function CourseManagement() {
  const [courses, setCourses] = useState(initialCourses);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);

  const filtered = courses.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.subject.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => { setForm(emptyForm); setEditId(null); setShowModal(true); };
  const openEdit = (c) => { setForm({ title: c.title, subject: c.subject, teacher: c.teacher, school: c.school, level: c.level, status: c.status, price: c.price }); setEditId(c.id); setShowModal(true); };
  const handleDelete = (id) => setCourses(c => c.filter(x => x.id !== id));
  const handleSave = () => {
    if (!form.title) return;
    if (editId) setCourses(c => c.map(x => x.id === editId ? { ...x, ...form } : x));
    else setCourses(c => [...c, { id: Date.now(), ...form, students: 0, duration: 'TBD' }]);
    setShowModal(false);
  };

  const levelColor = { Beginner: 'badge-green', Intermediate: 'badge-blue', Advanced: 'badge-purple' };

  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div>
            <div className="page-title">Course Management</div>
            <div className="page-desc">Global course catalog across all schools</div>
          </div>
          <button className="btn btn-primary" onClick={openAdd}><Plus size={15} />Add Course</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total Courses', value: courses.length, color: '#f59e0b' },
          { label: 'Active Courses', value: courses.filter(c => c.status === 'Active').length, color: '#10b981' },
          { label: 'Total Enrollments', value: courses.reduce((a, b) => a + b.students, 0), color: '#1e6fff' },
          { label: 'Avg. Price', value: 'Rs ' + Math.round(courses.reduce((a, b) => a + b.price, 0) / courses.length).toLocaleString(), color: '#7c3aed' },
        ].map((c, i) => (
          <div key={i} className="card" style={{ textAlign: 'center', borderTop: `2px solid ${c.color}` }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: c.color }}>{c.value}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{c.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 18 }}>
        <div className="search-bar" style={{ flex: 1 }}>
          <Search size={15} style={{ color: 'var(--text-muted)' }} />
          <input placeholder="Search courses by title or subject..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="form-select" style={{ width: 140 }}>
          <option>All Levels</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option>
        </select>
        <select className="form-select" style={{ width: 140 }}>
          <option>All Subjects</option>
          {[...new Set(initialCourses.map(c => c.subject))].map(s => <option key={s}>{s}</option>)}
        </select>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>#</th><th>Course</th><th>Subject</th><th>Teacher</th><th>School</th><th>Students</th><th>Level</th><th>Price</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map((c, i) => (
              <tr key={c.id}>
                <td style={{ color: 'var(--text-muted)' }}>{i + 1}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(245,158,11,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <BookOpen size={16} style={{ color: '#f59e0b' }} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{c.title}</div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{c.duration}</div>
                    </div>
                  </div>
                </td>
                <td><span className="badge badge-orange">{c.subject}</span></td>
                <td style={{ fontSize: 12 }}>{c.teacher}</td>
                <td style={{ fontSize: 11, color: 'var(--text-secondary)', maxWidth: 160 }}>{c.school}</td>
                <td style={{ fontWeight: 600 }}>{c.students}</td>
                <td><span className={`badge ${levelColor[c.level]}`}>{c.level}</span></td>
                <td style={{ fontWeight: 600, color: 'var(--green)' }}>Rs {c.price.toLocaleString()}</td>
                <td><span className={`badge ${c.status === 'Active' ? 'badge-green' : 'badge-red'}`}>{c.status}</span></td>
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-secondary btn-sm btn-icon" onClick={() => openEdit(c)}><Edit2 size={13} /></button>
                    <button className="btn btn-danger btn-sm btn-icon" onClick={() => handleDelete(c.id)}><Trash2 size={13} /></button>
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
              <div className="modal-title">{editId ? 'Edit Course' : 'Add New Course'}</div>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button>
            </div>
            <div className="form-group">
              <label className="form-label">Course Title</label>
              <input className="form-input" placeholder="e.g. Mathematics Grade 10" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Subject</label>
                <input className="form-input" placeholder="e.g. Mathematics" value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Level</label>
                <select className="form-select" value={form.level} onChange={e => setForm(f => ({ ...f, level: e.target.value }))}>
                  <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Teacher</label>
              <input className="form-input" placeholder="e.g. Dr. Ahmed Khan" value={form.teacher} onChange={e => setForm(f => ({ ...f, teacher: e.target.value }))} />
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Price (Rs)</label>
                <input className="form-input" type="number" placeholder="e.g. 2500" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select className="form-select" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                  <option>Active</option><option>Inactive</option>
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>{editId ? 'Save Changes' : 'Add Course'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
