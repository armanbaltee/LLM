import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, X } from 'lucide-react';

const init = [
  { id: 1, name: 'Ali Hassan', grade: '10th', roll: 'ISL-001', parent: 'Hasan Ali', phone: '0300-1111111', score: 92, attendance: 96, status: 'Active' },
  { id: 2, name: 'Fatima Zahra', grade: '11th', roll: 'ISL-002', parent: 'Zahra Begum', phone: '0301-2222222', score: 88, attendance: 94, status: 'Active' },
  { id: 3, name: 'Omar Farooq', grade: '9th', roll: 'ISL-003', parent: 'Farooq Ahmed', phone: '0302-3333333', score: 75, attendance: 88, status: 'Active' },
  { id: 4, name: 'Ayesha Siddiqui', grade: '12th', roll: 'ISL-004', parent: 'Siddiqui Sb', phone: '0303-4444444', score: 95, attendance: 98, status: 'Active' },
  { id: 5, name: 'Bilal Ahmed', grade: '10th', roll: 'ISL-005', parent: 'Ahmed Khan', phone: '0304-5555555', score: 68, attendance: 80, status: 'Active' },
  { id: 6, name: 'Sana Tariq', grade: '11th', roll: 'ISL-006', parent: 'Tariq Bhai', phone: '0305-6666666', score: 82, attendance: 91, status: 'Active' },
  { id: 7, name: 'Zaid Malik', grade: '9th', roll: 'ISL-007', parent: 'Malik Sahib', phone: '0306-7777777', score: 71, attendance: 85, status: 'Inactive' },
  { id: 8, name: 'Mahnoor Iqbal', grade: '12th', roll: 'ISL-008', parent: 'Iqbal Sahib', phone: '0307-8888888', score: 90, attendance: 97, status: 'Active' },
];
const empty = { name: '', grade: '9th', roll: '', parent: '', phone: '', status: 'Active' };

export default function Students() {
  const [students, setStudents] = useState(init);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const filtered = students.filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.grade.toLowerCase().includes(search.toLowerCase()) || s.roll.toLowerCase().includes(search.toLowerCase()));
  const openAdd = () => { setForm(empty); setEditId(null); setShowModal(true); };
  const openEdit = s => { setForm({ name: s.name, grade: s.grade, roll: s.roll, parent: s.parent, phone: s.phone, status: s.status }); setEditId(s.id); setShowModal(true); };
  const handleDelete = id => setStudents(s => s.filter(x => x.id !== id));
  const handleSave = () => {
    if (!form.name) return;
    if (editId) setStudents(s => s.map(x => x.id === editId ? { ...x, ...form } : x));
    else setStudents(s => [...s, { id: Date.now(), ...form, score: 0, attendance: 0 }]);
    setShowModal(false);
  };
  const sc = v => v >= 80 ? '#10b981' : v >= 60 ? '#f59e0b' : '#ef4444';

  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div><div className="page-title">Student Management</div><div className="page-desc">All enrolled students – Islamabad Model Academy</div></div>
          <button className="btn btn-primary" onClick={openAdd}><Plus size={15} />Enroll Student</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 24 }}>
        {[{ l: 'Total Students', v: students.length, c: '#00d4ff' }, { l: 'Active', v: students.filter(s => s.status === 'Active').length, c: '#10b981' },
          { l: 'Avg Score', v: Math.round(students.reduce((a, b) => a + b.score, 0) / students.length) + '%', c: '#f59e0b' },
          { l: 'Avg Attendance', v: Math.round(students.reduce((a, b) => a + b.attendance, 0) / students.length) + '%', c: '#7c3aed' }].map((x, i) => (
          <div key={i} className="card" style={{ textAlign: 'center', borderTop: `2px solid ${x.c}` }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: x.c }}>{x.v}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{x.l}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 18 }}>
        <div className="search-bar" style={{ flex: 1 }}><Search size={15} style={{ color: 'var(--text-muted)' }} /><input placeholder="Search students by name, grade or roll number..." value={search} onChange={e => setSearch(e.target.value)} /></div>
        <select className="form-select" style={{ width: 130 }}><option>All Grades</option>{['9th','10th','11th','12th'].map(g => <option key={g}>{g}</option>)}</select>
      </div>

      <div className="table-wrapper">
        <table>
          <thead><tr><th>#</th><th>Student</th><th>Roll No.</th><th>Grade</th><th>Parent</th><th>Avg Score</th><th>Attendance</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {filtered.map((s, i) => (
              <tr key={s.id}>
                <td style={{ color: 'var(--text-muted)' }}>{i + 1}</td>
                <td><div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div className="avatar" style={{ background: 'linear-gradient(135deg,#00d4ff,#7c3aed)' }}>{s.name.split(' ').map(n => n[0]).join('').slice(0,2)}</div>
                  <div><div style={{ fontWeight: 600 }}>{s.name}</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{s.phone}</div></div>
                </div></td>
                <td style={{ fontWeight: 600, color: 'var(--blue-light)' }}>{s.roll}</td>
                <td><span className="badge badge-blue">{s.grade}</span></td>
                <td style={{ fontSize: 12 }}>{s.parent}</td>
                <td><div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div className="progress-bar" style={{ width: 50 }}><div className="progress-fill" style={{ width: `${s.score}%`, background: sc(s.score) }} /></div>
                  <span style={{ fontWeight: 600, color: sc(s.score) }}>{s.score}%</span>
                </div></td>
                <td><div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div className="progress-bar" style={{ width: 50 }}><div className="progress-fill" style={{ width: `${s.attendance}%` }} /></div>
                  <span style={{ fontWeight: 600 }}>{s.attendance}%</span>
                </div></td>
                <td><span className={`badge ${s.status === 'Active' ? 'badge-green' : 'badge-red'}`}>{s.status}</span></td>
                <td><div style={{ display: 'flex', gap: 6 }}>
                  <button className="btn btn-secondary btn-sm btn-icon" onClick={() => openEdit(s)}><Edit2 size={13} /></button>
                  <button className="btn btn-danger btn-sm btn-icon" onClick={() => handleDelete(s.id)}><Trash2 size={13} /></button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><div className="modal-title">{editId ? 'Edit Student' : 'Enroll Student'}</div>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button></div>
            <div className="grid-2">
              {[['name','Full Name','Ali Hassan'],['roll','Roll Number','ISL-001'],['parent','Parent Name','Hasan Ali'],['phone','Parent Phone','0300-1111111']].map(([k,l,ph]) => (
                <div className="form-group" key={k}><label className="form-label">{l}</label>
                  <input className="form-input" placeholder={ph} value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} /></div>
              ))}
            </div>
            <div className="grid-2">
              <div className="form-group"><label className="form-label">Grade</label>
                <select className="form-select" value={form.grade} onChange={e => setForm(f => ({ ...f, grade: e.target.value }))}>{['9th','10th','11th','12th'].map(g => <option key={g}>{g}</option>)}</select></div>
              <div className="form-group"><label className="form-label">Status</label>
                <select className="form-select" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}><option>Active</option><option>Inactive</option></select></div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>{editId ? 'Save' : 'Enroll'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
