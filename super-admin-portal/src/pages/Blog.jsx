import { useState } from 'react';
import { Plus, Edit2, Trash2, X, Eye } from 'lucide-react';

const initialPosts = [
  { id: 1, title: 'How to Prepare for Board Exams 2024', category: 'Study Tips', author: 'Admin', date: 'Jun 20, 2024', views: 4200, status: 'Published' },
  { id: 2, title: 'Top 10 Study Tips for Pakistani Students', category: 'Study Tips', author: 'Admin', date: 'Jun 15, 2024', views: 3800, status: 'Published' },
  { id: 3, title: 'FBISE Result 2024 – Complete Guide', category: 'Board Results', author: 'Admin', date: 'Jun 10, 2024', views: 8500, status: 'Published' },
  { id: 4, title: 'How to Score 90%+ in Matric', category: 'Academic Help', author: 'Admin', date: 'Jun 5, 2024', views: 5100, status: 'Published' },
  { id: 5, title: 'ISSB Preparation Tips for CSS', category: 'Competitive Exams', author: 'Admin', date: 'May 28, 2024', views: 3100, status: 'Published' },
  { id: 6, title: 'Best Online Learning Apps in Pakistan', category: 'Tech & Learning', author: 'Admin', date: 'May 20, 2024', views: 2700, status: 'Draft' },
];

const categories = ['Study Tips', 'Board Results', 'Academic Help', 'Competitive Exams', 'Tech & Learning'];
const emptyForm = { title: '', category: categories[0], status: 'Draft' };

export default function Blog() {
  const [posts, setPosts] = useState(initialPosts);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);

  const openAdd = () => { setForm(emptyForm); setEditId(null); setShowModal(true); };
  const openEdit = (p) => { setForm({ title: p.title, category: p.category, status: p.status }); setEditId(p.id); setShowModal(true); };
  const handleDelete = (id) => setPosts(p => p.filter(x => x.id !== id));
  const handleSave = () => {
    if (!form.title) return;
    if (editId) setPosts(p => p.map(x => x.id === editId ? { ...x, ...form } : x));
    else setPosts(p => [...p, { id: Date.now(), ...form, author: 'Admin', date: 'Now', views: 0 }]);
    setShowModal(false);
  };

  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div>
            <div className="page-title">Blog & SEO</div>
            <div className="page-desc">Manage blog posts to drive organic traffic</div>
          </div>
          <button className="btn btn-primary" onClick={openAdd}><Plus size={15} />New Post</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {[
          { label: 'Total Posts', value: posts.length, color: '#1e6fff' },
          { label: 'Published', value: posts.filter(p => p.status === 'Published').length, color: '#10b981' },
          { label: 'Drafts', value: posts.filter(p => p.status === 'Draft').length, color: '#f59e0b' },
          { label: 'Total Views', value: posts.reduce((a, b) => a + b.views, 0).toLocaleString(), color: '#00d4ff' },
        ].map((c, i) => (
          <div key={i} className="card" style={{ textAlign: 'center', borderTop: `2px solid ${c.color}` }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: c.color }}>{c.value}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{c.label}</div>
          </div>
        ))}
      </div>

      <div className="table-wrapper">
        <table>
          <thead><tr><th>#</th><th>Title</th><th>Category</th><th>Author</th><th>Date</th><th>Views</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {posts.map((p, i) => (
              <tr key={p.id}>
                <td style={{ color: 'var(--text-muted)' }}>{i + 1}</td>
                <td style={{ fontWeight: 600, maxWidth: 280 }}>{p.title}</td>
                <td><span className="badge badge-blue">{p.category}</span></td>
                <td style={{ fontSize: 12 }}>{p.author}</td>
                <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{p.date}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <Eye size={12} style={{ color: 'var(--text-muted)' }} />
                    {p.views.toLocaleString()}
                  </div>
                </td>
                <td><span className={`badge ${p.status === 'Published' ? 'badge-green' : 'badge-orange'}`}>{p.status}</span></td>
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-secondary btn-sm btn-icon" onClick={() => openEdit(p)}><Edit2 size={13} /></button>
                    <button className="btn btn-danger btn-sm btn-icon" onClick={() => handleDelete(p.id)}><Trash2 size={13} /></button>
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
              <div className="modal-title">{editId ? 'Edit Post' : 'New Blog Post'}</div>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button>
            </div>
            <div className="form-group">
              <label className="form-label">Post Title</label>
              <input className="form-input" placeholder="e.g. How to Prepare for Board Exams" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
            </div>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="form-select" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                  {categories.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select className="form-select" value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                  <option>Draft</option><option>Published</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Content (Markdown)</label>
              <textarea className="form-textarea" rows={4} placeholder="Write your blog post content here..." />
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>{editId ? 'Save Changes' : 'Publish Post'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
