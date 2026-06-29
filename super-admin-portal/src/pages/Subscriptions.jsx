import { useState } from 'react';
import { Check, Users, Zap, Crown } from 'lucide-react';

const plans = [
  {
    id: 1, name: 'Basic', icon: '📘', price: { monthly: 999, yearly: 9990 },
    color: '#10b981', students: 100, teachers: 5, courses: 10,
    features: ['Up to 100 Students', '5 Teachers', '10 Courses', 'Basic Analytics', 'Email Support'],
    subscribers: 840,
  },
  {
    id: 2, name: 'Standard', icon: '📗', price: { monthly: 2499, yearly: 24990 },
    color: '#1e6fff', students: 500, teachers: 20, courses: 50,
    features: ['Up to 500 Students', '20 Teachers', '50 Courses', 'Advanced Analytics', 'Live Classes', 'Priority Support'],
    subscribers: 1520, popular: true,
  },
  {
    id: 3, name: 'Premium', icon: '👑', price: { monthly: 5999, yearly: 59990 },
    color: '#7c3aed', students: 99999, teachers: 99999, courses: 99999,
    features: ['Unlimited Students', 'Unlimited Teachers', 'Unlimited Courses', 'Full Analytics', 'Live & Recorded Classes', 'AI Assistant', '24/7 Support', 'Custom Branding'],
    subscribers: 830,
  },
];

const subscribers = [
  { school: 'Islamabad Model Academy', plan: 'Premium', amount: 'Rs 59,990', billing: 'Yearly', since: 'Jan 2024', status: 'Active' },
  { school: 'Lahore Excellence Center', plan: 'Premium', amount: 'Rs 59,990', billing: 'Yearly', since: 'Feb 2024', status: 'Active' },
  { school: 'Karachi Smart School', plan: 'Standard', amount: 'Rs 2,499', billing: 'Monthly', since: 'Mar 2024', status: 'Active' },
  { school: 'Rawalpindi Academy', plan: 'Standard', amount: 'Rs 24,990', billing: 'Yearly', since: 'Mar 2024', status: 'Active' },
  { school: 'Multan Education Center', plan: 'Basic', amount: 'Rs 999', billing: 'Monthly', since: 'May 2024', status: 'Trial' },
  { school: 'Quetta Digital School', plan: 'Basic', amount: 'Rs 9,990', billing: 'Yearly', since: 'May 2024', status: 'Active' },
];

export default function Subscriptions() {
  const [billing, setBilling] = useState('monthly');

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Subscription Plans</div>
        <div className="page-desc">Manage plans and school subscriptions</div>
      </div>

      {/* Revenue Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 28 }}>
        {[
          { label: 'Total Subscribers', value: '3,190', color: '#1e6fff' },
          { label: 'Monthly Revenue', value: 'Rs 4.2M', color: '#10b981' },
          { label: 'Annual Revenue', value: 'Rs 48.6M', color: '#f59e0b' },
          { label: 'Churn Rate', value: '2.4%', color: '#ef4444' },
        ].map((c, i) => (
          <div key={i} className="card" style={{ textAlign: 'center', borderTop: `2px solid ${c.color}` }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: c.color }}>{c.value}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{c.label}</div>
          </div>
        ))}
      </div>

      {/* Billing Toggle */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 28 }}>
        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 10, padding: 4, display: 'flex', gap: 4 }}>
          {['monthly', 'yearly'].map(b => (
            <button key={b} onClick={() => setBilling(b)}
              style={{ padding: '8px 24px', borderRadius: 7, border: 'none', cursor: 'pointer', fontFamily: 'inherit', fontWeight: 700, fontSize: 13, transition: 'all 0.2s',
                background: billing === b ? 'var(--blue)' : 'transparent',
                color: billing === b ? '#fff' : 'var(--text-secondary)' }}>
              {b.charAt(0).toUpperCase() + b.slice(1)} {b === 'yearly' && <span style={{ color: '#10b981', fontSize: 11 }}>Save 17%</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Plan Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 32 }}>
        {plans.map(p => (
          <div key={p.id} className="card" style={{ position: 'relative', borderTop: `3px solid ${p.color}`, textAlign: 'center' }}>
            {p.popular && (
              <div style={{ position: 'absolute', top: -13, left: '50%', transform: 'translateX(-50%)',
                background: p.color, color: '#fff', fontSize: 11, fontWeight: 700, padding: '3px 14px', borderRadius: 99 }}>
                MOST POPULAR
              </div>
            )}
            <div style={{ fontSize: 32, marginBottom: 8 }}>{p.icon}</div>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>{p.name}</div>
            <div style={{ fontSize: 32, fontWeight: 900, color: p.color, marginBottom: 4 }}>
              Rs {(billing === 'monthly' ? p.price.monthly : p.price.yearly).toLocaleString()}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 16 }}>per school / {billing === 'monthly' ? 'month' : 'year'}</div>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 16 }}>
              {p.subscribers.toLocaleString()} schools subscribed
            </div>
            <div style={{ textAlign: 'left', marginBottom: 20 }}>
              {p.features.map((f, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, padding: '5px 0', color: 'var(--text-primary)' }}>
                  <Check size={14} style={{ color: p.color, flexShrink: 0 }} />{f}
                </div>
              ))}
            </div>
            <button className="btn btn-primary" style={{ width: '100%', background: p.color, boxShadow: 'none' }}>Edit Plan</button>
          </div>
        ))}
      </div>

      {/* Subscribers Table */}
      <div className="section-header"><div className="section-title">Recent Subscriptions</div></div>
      <div className="table-wrapper">
        <table>
          <thead><tr><th>School</th><th>Plan</th><th>Amount</th><th>Billing</th><th>Since</th><th>Status</th></tr></thead>
          <tbody>
            {subscribers.map((s, i) => (
              <tr key={i}>
                <td style={{ fontWeight: 600 }}>{s.school}</td>
                <td><span className={`badge ${s.plan === 'Premium' ? 'badge-purple' : s.plan === 'Standard' ? 'badge-blue' : 'badge-orange'}`}>{s.plan}</span></td>
                <td style={{ fontWeight: 600, color: 'var(--green)' }}>{s.amount}</td>
                <td><span className="badge badge-blue">{s.billing}</span></td>
                <td style={{ color: 'var(--text-muted)', fontSize: 12 }}>{s.since}</td>
                <td><span className={`badge ${s.status === 'Active' ? 'badge-green' : 'badge-orange'}`}>{s.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
