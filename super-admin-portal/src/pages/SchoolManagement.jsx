import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, Eye, MapPin, Users, X } from 'lucide-react';

const initialSchools = [
  { id: 1, name: 'Islamabad Model Academy', city: 'Islamabad', students: 980, teachers: 42, courses: 18, status: 'Active', plan: 'Premium', joined: 'Jan 2024' },
  { id: 2, name: 'Lahore Excellence Center', city: 'Lahore', students: 850, teachers: 38, courses: 15, status: 'Active', plan: 'Premium', joined: 'Feb 2024' },
  { id: 3, name: 'Karachi Smart School', city: 'Karachi', students: 790, teachers: 35, courses: 14, status: 'Active', plan: 'Standard', joined: 'Mar 2024' },
  { id: 4, name: 'Peshawar Learning Hub', city: 'Peshawar', students: 620, teachers: 28, courses: 12, status: 'Active', plan: 'Standard', joined: 'Apr 2024' },
  { id: 5, name: 'Multan Education Center', city: 'Multan', students: 540, teachers: 24, courses: 10, status: 'Trial', plan: 'Basic', joined: 'May 2024' },
  { id: 6, name: 'Rawalpindi Academy', city: 'Rawalpindi', students: 480, teachers: 21, courses: 9, status: 'Active', plan: 'Standard', joined: 'Mar 2024' },
  { id: 7, name: 'Faisalabad Science Hub', city: 'Faisalabad', students: 390, teachers: 18, courses: 8, status: 'Inactive', plan: 'Basic', joined: 'Jun 2024' },
  { id: 8, name: 'Quetta Digital School', city: 'Quetta', students: 310, teachers: 15, courses: 7, status: 'Active', plan: 'Basic', joined: 'May 2024' },
];

const emptyForm = { name: '', city: '', plan: 'Basic', status: 'Active' };

export default function SchoolManagement() {
  const [schools, setSchools] = useState(initialSchools);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);

  const filtered = schools.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.city.toLowerCase().includes(search.toLowerCase())
  );

  const openAdd = () => { setForm(emptyForm); setEditId(null); setShowModal(true); };
  const openEdit = (s) => { setForm({ name: s.name, city: s.city, plan: s.plan, status: s.status }); setEditId(s.id); setShowModal(true); };
  const handleDelete = (id) => setSchools(s => s.filter(x => x.id !== id));
  const handleSave = () => {
    if (!form.name || !form.city) return;
    if (editId) {
      setSchools(s => s.map(x => x.id === editId ? { ...x, ...form } : x));
    } else {
      setSchools(s => [...s, { id: Date.now(), ...form, students: 0, teachers: 0, courses: 0, joined: 'Now' }]);
    }
    setShowModal(false);
  };

  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div>
            <div className="page-title">School Management</div>
            <div className="page-desc">Manage all registered schools on the platform</div>
          </div>
          <button className="btn btn-primary" onClick={openAdd}><Plus size={15} />Add School</button>
        </div>
      </div>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total Schools', value: schools.length, color: '#1e6fff' },
          { label: 'Active', value: schools.filter(s => s.status === 'Active').length, color: '#10b981' },
          { label: 'Trial', value: schools.filter(s => s.status === 'Trial').length, color: '#f59e0b' },
          { label: 'Inactive', value: schools.filter(s => s.status === 'Inactive').length, color: '#ef4444' },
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
          <input placeholder="Search schools by name or city..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="form-select" style={{ width: 140 }}>
          <option>All Status</option><option>Active</option><option>Trial</option><option>Inactive</option>
        </select>
        <select className="form-select" style={{ width: 140 }}>
          <option>All Plans</option><option>Premium</option><option>Standard</option><option>Basic</option>
        </select>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>#</th><th>School Name</th><th>City</th><th>Students</th>
              <th>Teachers</th><th>Courses</th><th>Plan</th><th>Status</th><th>Joined</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s, i) => (
              <tr key={s.id}>
                <td style={{ color: 'var(--text-muted)' }}>{i + 1}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div className="avatar" style={{ fontSize: 12, background: 'linear-gradient(135deg, #1e6fff, #00d4ff)' }}>{s.name[0]}</div>
                    <span style={{ fontWeight: 600 }}>{s.name}</span>
                  </div>
                </td>
                <td><div style={{ display: 'flex', alignItems: 'center', gap: 5 }}><MapPin size={12} style={{ color: 'var(--text-muted)' }} />{s.city}</div></td>
                <td>{s.students.toLocaleString()}</td>
                <td>{s.teachers}</td>
                <td>{s.courses}</td>
                <td><span className={`badge ${s.plan === 'Premium' ? 'badge-purple' : s.plan === 'Standard' ? 'badge-blue' : 'badge-orange'}`}>{s.plan}</span></td>
                <td><span className={`badge ${s.status === 'Active' ? 'badge-green' : s.status === 'Trial' ? 'badge-orange' : 'badge-red'}`}>{s.status}</span></td>
                <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{s.joined}</td>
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
              <div className="modal-title">{editId ? 'Edit School' : 'Add New School'}</div>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button>
            </div>
            <div className="form-group">
              <label className="form-label">School Name</label>
              <input className="form-input" placeholder="e.g. Islamabad Model Academy"
                value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">City</label>
              <input className="form-input" placeholder="e.g. Islamabad"
                value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} />
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Plan</label>
                <select className="form-select" value={form.plan} onChange={e => setForm(f => ({ ...f, plan: e.target.value }))}>
                  <option>Basic</option><option>Standard</option><option>Premium</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select className="form-select" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                  <option>Active</option><option>Trial</option><option>Inactive</option>
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>{editId ? 'Save Changes' : 'Add School'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
