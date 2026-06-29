import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, X, BookOpen } from 'lucide-react';

const init = [
  { id: 1, title: 'Mathematics Grade 10', subject: 'Mathematics', teacher: 'Dr. Ahmed Khan', students: 145, schedule: 'Mon/Wed/Fri 8:00 AM', status: 'Active', type: 'Live + Recorded' },
  { id: 2, title: 'Physics for FSc Part 1', subject: 'Physics', teacher: 'Prof. Sara Malik', students: 120, schedule: 'Tue/Thu 9:00 AM', status: 'Active', type: 'Live' },
  { id: 3, title: 'Chemistry Basics', subject: 'Chemistry', teacher: 'Ms. Zara Ali', students: 98, schedule: 'Mon/Wed 10:00 AM', status: 'Active', type: 'Recorded' },
  { id: 4, title: 'English Communication', subject: 'English', teacher: 'Ms. Hina Bashir', students: 87, schedule: 'Daily 11:00 AM', status: 'Active', type: 'Live + Recorded' },
  { id: 5, title: 'Computer Science A-Level', subject: 'CS', teacher: 'Dr. Nadia Hussain', students: 110, schedule: 'Mon/Thu 2:00 PM', status: 'Active', type: 'Live' },
  { id: 6, title: 'Biology for MBBS', subject: 'Biology', teacher: 'Mr. Usman Raza', students: 75, schedule: 'Tue/Fri 1:00 PM', status: 'Inactive', type: 'Recorded' },
];
const empty = { title: '', subject: '', teacher: '', schedule: '', type: 'Live', status: 'Active' };

export default function Courses() {
  const [courses, setCourses] = useState(init);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);

  const filtered = courses.filter(c => c.title.toLowerCase().includes(search.toLowerCase()) || c.subject.toLowerCase().includes(search.toLowerCase()));
  const openAdd = () => { setForm(empty); setEditId(null); setShowModal(true); };
  const openEdit = c => { setForm({ title: c.title, subject: c.subject, teacher: c.teacher, schedule: c.schedule, type: c.type, status: c.status }); setEditId(c.id); setShowModal(true); };
  const handleDelete = id => setCourses(c => c.filter(x => x.id !== id));
  const handleSave = () => {
    if (!form.title) return;
    if (editId) setCourses(c => c.map(x => x.id === editId ? { ...x, ...form } : x));
    else setCourses(c => [...c, { id: Date.now(), ...form, students: 0 }]);
    setShowModal(false);
  };

  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div><div className="page-title">Course Management</div><div className="page-desc">Manage all school courses and schedules</div></div>
          <button className="btn btn-primary" onClick={openAdd}><Plus size={15} />Add Course</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 24 }}>
        {[{ l: 'Total Courses', v: courses.length, c: '#f59e0b' }, { l: 'Active', v: courses.filter(x => x.status === 'Active').length, c: '#10b981' },
          { l: 'Total Students', v: courses.reduce((a, b) => a + b.students, 0), c: '#1e6fff' }, { l: 'Subjects', v: new Set(courses.map(c => c.subject)).size, c: '#7c3aed' }].map((x, i) => (
          <div key={i} className="card" style={{ textAlign: 'center', borderTop: `2px solid ${x.c}` }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: x.c }}>{x.v}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{x.l}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 18 }}>
        <div className="search-bar" style={{ flex: 1 }}><Search size={15} style={{ color: 'var(--text-muted)' }} /><input placeholder="Search courses..." value={search} onChange={e => setSearch(e.target.value)} /></div>
        <select className="form-select" style={{ width: 140 }}><option>All Subjects</option>{[...new Set(init.map(c => c.subject))].map(s => <option key={s}>{s}</option>)}</select>
      </div>

      <div className="table-wrapper">
        <table>
          <thead><tr><th>#</th><th>Course</th><th>Subject</th><th>Teacher</th><th>Students</th><th>Schedule</th><th>Type</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {filtered.map((c, i) => (
              <tr key={c.id}>
                <td style={{ color: 'var(--text-muted)' }}>{i + 1}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 34, height: 34, borderRadius: 9, background: 'rgba(245,158,11,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <BookOpen size={15} style={{ color: '#f59e0b' }} />
                    </div>
                    <span style={{ fontWeight: 600, fontSize: 13 }}>{c.title}</span>
                  </div>
                </td>
                <td><span className="badge badge-orange">{c.subject}</span></td>
                <td style={{ fontSize: 12 }}>{c.teacher}</td>
                <td style={{ fontWeight: 600 }}>{c.students}</td>
                <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{c.schedule}</td>
                <td><span className={`badge ${c.type.includes('Live') ? 'badge-blue' : 'badge-green'}`}>{c.type}</span></td>
                <td><span className={`badge ${c.status === 'Active' ? 'badge-green' : 'badge-red'}`}>{c.status}</span></td>
                <td><div style={{ display: 'flex', gap: 6 }}>
                  <button className="btn btn-secondary btn-sm btn-icon" onClick={() => openEdit(c)}><Edit2 size={13} /></button>
                  <button className="btn btn-danger btn-sm btn-icon" onClick={() => handleDelete(c.id)}><Trash2 size={13} /></button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><div className="modal-title">{editId ? 'Edit Course' : 'Add New Course'}</div>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button></div>
            {[['title','Course Title','e.g. Math Grade 10'],['subject','Subject','e.g. Mathematics'],['teacher','Teacher','e.g. Dr. Ahmed'],['schedule','Schedule','e.g. Mon/Wed 8:00 AM']].map(([k,l,ph]) => (
              <div className="form-group" key={k}><label className="form-label">{l}</label>
                <input className="form-input" placeholder={ph} value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} /></div>
            ))}
            <div className="grid-2">
              <div className="form-group"><label className="form-label">Type</label>
                <select className="form-select" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
                  <option>Live</option><option>Recorded</option><option>Live + Recorded</option></select></div>
              <div className="form-group"><label className="form-label">Status</label>
                <select className="form-select" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                  <option>Active</option><option>Inactive</option></select></div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>{editId ? 'Save' : 'Add Course'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
