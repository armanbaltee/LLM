import { useState } from 'react';
import { Save, School, MapPin, Phone, Mail } from 'lucide-react';

export default function SchoolSettings() {
  const [profile, setProfile] = useState({ name: 'Islamabad Model Academy', address: 'F-8 Markaz, Islamabad', phone: '051-111-222-333', email: 'admin@islamabadschool.pk', principal: 'Dr. Tariq Mahmood' });
  const [theme, setTheme] = useState('dark');
  
  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div><div className="page-title">School Settings</div><div className="page-desc">Manage school profile and preferences</div></div>
          <button className="btn btn-primary"><Save size={15} />Save Changes</button>
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
            <School size={18} style={{ color: 'var(--blue)' }} /><div style={{ fontSize: 15, fontWeight: 700 }}>School Profile</div>
          </div>
          <div style={{ display: 'flex', gap: 20, marginBottom: 24, alignItems: 'center' }}>
            <div style={{ width: 80, height: 80, borderRadius: 16, background: 'linear-gradient(135deg,var(--blue),var(--cyan))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 800, color: '#fff' }}>IS</div>
            <div>
              <button className="btn btn-secondary btn-sm" style={{ marginBottom: 8 }}>Upload Logo</button>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Recommended size: 200x200px</div>
            </div>
          </div>
          {[['name','School Name'],['principal','Principal Name'],['address','Address'],['phone','Phone Number'],['email','Email Address']].map(([k,l]) => (
            <div className="form-group" key={k}><label className="form-label">{l}</label><input className="form-input" value={profile[k]} onChange={e => setProfile(p => ({...p, [k]: e.target.value}))} /></div>
          ))}
        </div>
        
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
            <MapPin size={18} style={{ color: 'var(--cyan)' }} /><div style={{ fontSize: 15, fontWeight: 700 }}>Portal Preferences</div>
          </div>
          <div className="form-group"><label className="form-label">Theme Mode</label>
            <select className="form-select" value={theme} onChange={e => setTheme(e.target.value)}><option value="dark">Dark Mode (Default)</option><option value="light">Light Mode</option></select>
          </div>
          
          <div style={{ marginTop: 32, borderTop: '1px solid var(--border)', paddingTop: 24 }}>
            <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Subscription Plan</div>
            <div style={{ padding: 16, background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.3)', borderRadius: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <div><span className="badge badge-purple" style={{ marginBottom: 4 }}>Premium Plan</span><div style={{ fontSize: 18, fontWeight: 800 }}>Rs 59,990 / yr</div></div>
                <button className="btn btn-primary btn-sm" style={{ background: '#7c3aed' }}>Upgrade</button>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Next billing date: Jan 10, 2025</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
