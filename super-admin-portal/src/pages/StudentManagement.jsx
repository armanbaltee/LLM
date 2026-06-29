import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, X, TrendingUp } from 'lucide-react';

const initialStudents = [
  { id: 1, name: 'Ali Hassan', grade: '10th', school: 'Islamabad Model Academy', score: 92, attendance: 96, status: 'Active', enrolled: 'Jan 2024' },
  { id: 2, name: 'Fatima Zahra', grade: '11th', school: 'Lahore Excellence Center', score: 88, attendance: 94, status: 'Active', enrolled: 'Feb 2024' },
  { id: 3, name: 'Omar Farooq', grade: '9th', school: 'Karachi Smart School', score: 75, attendance: 88, status: 'Active', enrolled: 'Mar 2024' },
  { id: 4, name: 'Ayesha Siddiqui', grade: '12th', school: 'Peshawar Learning Hub', score: 95, attendance: 98, status: 'Active', enrolled: 'Jan 2024' },
  { id: 5, name: 'Bilal Ahmed', grade: '10th', school: 'Multan Education Center', score: 68, attendance: 80, status: 'Active', enrolled: 'Apr 2024' },
  { id: 6, name: 'Sana Tariq', grade: '11th', school: 'Islamabad Model Academy', score: 82, attendance: 91, status: 'Active', enrolled: 'Feb 2024' },
  { id: 7, name: 'Zaid Malik', grade: '9th', school: 'Rawalpindi Academy', score: 71, attendance: 85, status: 'Inactive', enrolled: 'Mar 2024' },
  { id: 8, name: 'Mahnoor Iqbal', grade: '12th', school: 'Lahore Excellence Center', score: 90, attendance: 97, status: 'Active', enrolled: 'Jan 2024' },
  { id: 9, name: 'Hamza Butt', grade: '10th', school: 'Faisalabad Science Hub', score: 63, attendance: 76, status: 'Active', enrolled: 'May 2024' },
  { id: 10, name: 'Nimra Awan', grade: '11th', school: 'Quetta Digital School', score: 78, attendance: 89, status: 'Active', enrolled: 'Apr 2024' },
];

const emptyForm = { name: '', grade: '9th', school: '', status: 'Active' };

export default function StudentManagement() {
  const [students, setStudents] = useState(initialStudents);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.school.toLowerCase().includes(search.toLowerCase()) ||
    s.grade.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => { setForm(emptyForm); setEditId(null); setShowModal(true); };
  const openEdit = (s) => { setForm({ name: s.name, grade: s.grade, school: s.school, status: s.status }); setEditId(s.id); setShowModal(true); };
  const handleDelete = (id) => setStudents(s => s.filter(x => x.id !== id));
  const handleSave = () => {
    if (!form.name) return;
    if (editId) setStudents(s => s.map(x => x.id === editId ? { ...x, ...form } : x));
    else setStudents(s => [...s, { id: Date.now(), ...form, score: 0, attendance: 0, enrolled: 'Now' }]);
    setShowModal(false);
  };

  const getScoreColor = (score) => score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444';

  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div>
            <div className="page-title">Student Management</div>
            <div className="page-desc">All enrolled students across the platform</div>
          </div>
          <button className="btn btn-primary" onClick={openAdd}><Plus size={15} />Add Student</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total Students', value: students.length, color: '#00d4ff' },
          { label: 'Active', value: students.filter(s => s.status === 'Active').length, color: '#10b981' },
          { label: 'Avg. Score', value: Math.round(students.reduce((a, b) => a + b.score, 0) / students.length) + '%', color: '#f59e0b' },
          { label: 'Avg. Attendance', value: Math.round(students.reduce((a, b) => a + b.attendance, 0) / students.length) + '%', color: '#7c3aed' },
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
          <input placeholder="Search students by name, grade or school..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="form-select" style={{ width: 140 }}>
          <option>All Grades</option>
          {['9th', '10th', '11th', '12th'].map(g => <option key={g}>{g}</option>)}
        </select>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>#</th><th>Student</th><th>Grade</th><th>School</th><th>Avg. Score</th><th>Attendance</th><th>Status</th><th>Enrolled</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map((s, i) => (
              <tr key={s.id}>
                <td style={{ color: 'var(--text-muted)' }}>{i + 1}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div className="avatar" style={{ background: 'linear-gradient(135deg, #00d4ff, #7c3aed)' }}>{s.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</div>
                    <span style={{ fontWeight: 600 }}>{s.name}</span>
                  </div>
                </td>
                <td><span className="badge badge-blue">{s.grade}</span></td>
                <td style={{ fontSize: 12 }}>{s.school}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div className="progress-bar" style={{ width: 60 }}>
                      <div className="progress-fill" style={{ width: `${s.score}%`, background: getScoreColor(s.score) }} />
                    </div>
                    <span style={{ fontWeight: 600, color: getScoreColor(s.score) }}>{s.score}%</span>
                  </div>
                </td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div className="progress-bar" style={{ width: 60 }}>
                      <div className="progress-fill" style={{ width: `${s.attendance}%` }} />
                    </div>
                    <span style={{ fontWeight: 600 }}>{s.attendance}%</span>
                  </div>
                </td>
                <td><span className={`badge ${s.status === 'Active' ? 'badge-green' : 'badge-red'}`}>{s.status}</span></td>
                <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{s.enrolled}</td>
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-secondary btn-sm btn-icon" onClick={() => openEdit(s)}><Edit2 size={13} /></button>
                    <button className="btn btn-danger btn-sm btn-icon" onClick={() => handleDelete(s.id)}><Trash2 size={13} /></button>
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
              <div className="modal-title">{editId ? 'Edit Student' : 'Add New Student'}</div>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button>
            </div>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-input" placeholder="e.g. Ali Hassan" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Grade</label>
                <select className="form-select" value={form.grade} onChange={e => setForm(f => ({ ...f, grade: e.target.value }))}>
                  {['9th', '10th', '11th', '12th'].map(g => <option key={g}>{g}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select className="form-select" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                  <option>Active</option><option>Inactive</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">School</label>
              <input className="form-input" placeholder="e.g. Islamabad Model Academy" value={form.school} onChange={e => setForm(f => ({ ...f, school: e.target.value }))} />
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>{editId ? 'Save Changes' : 'Add Student'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
