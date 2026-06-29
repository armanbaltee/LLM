import { useState } from 'react';
import { Save, User, Bell, Shield } from 'lucide-react';

export default function Settings() {
  const [profile, setProfile] = useState({ name: 'Ali Hassan', roll: 'ISL-001', email: 'student@school.pk', phone: '0300-1111111', grade: '10th (Science)' });

  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div><div className="page-title">My Settings</div><div className="page-desc">Manage your student profile</div></div>
          <button className="btn btn-primary" style={{ background: 'var(--cyan)' }}><Save size={16} />Save Changes</button>
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
            <User size={20} style={{ color: 'var(--cyan)' }} /><div style={{ fontSize: 18, fontWeight: 800 }}>Profile Details</div>
          </div>
          <div style={{ display: 'flex', gap: 20, marginBottom: 28, alignItems: 'center' }}>
            <div style={{ width: 80, height: 80, borderRadius: 20, background: 'linear-gradient(135deg,var(--cyan),var(--purple))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 900, color: '#fff' }}>AH</div>
            <div>
              <button className="btn btn-secondary btn-sm" style={{ marginBottom: 8 }}>Update Avatar</button>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Make it look like you!</div>
            </div>
          </div>
          {[['name','Full Name'],['roll','Roll Number (Read Only)'],['grade','Class/Grade'],['email','Email Address'],['phone','Phone Number']].map(([k,l]) => (
            <div className="form-group" key={k}><label className="form-label">{l}</label><input className="form-input" value={profile[k]} onChange={e => setProfile(p => ({...p, [k]: e.target.value}))} disabled={k==='roll'} style={{ opacity: k==='roll' ? 0.6 : 1 }} /></div>
          ))}
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
              <Shield size={20} style={{ color: 'var(--purple)' }} /><div style={{ fontSize: 18, fontWeight: 800 }}>Security</div>
            </div>
            <div className="form-group"><label className="form-label">New Password</label><input className="form-input" type="password" /></div>
            <button className="btn btn-secondary btn-sm">Update Password</button>
          </div>
          
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
              <Bell size={20} style={{ color: 'var(--pink)' }} /><div style={{ fontSize: 18, fontWeight: 800 }}>Notifications</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div><div style={{ fontWeight: 700, fontSize: 14 }}>Class Reminders</div><div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Notify me 10 mins before a live class</div></div>
              <input type="checkbox" defaultChecked />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0' }}>
              <div><div style={{ fontWeight: 700, fontSize: 14 }}>Assignment Alerts</div><div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Notify me 1 day before an assignment is due</div></div>
              <input type="checkbox" defaultChecked />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
