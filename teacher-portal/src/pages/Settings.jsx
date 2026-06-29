import { useState } from 'react';
import { Save, User, Lock, Bell } from 'lucide-react';

export default function Settings() {
  const [profile, setProfile] = useState({ name: 'Dr. Ahmed Khan', email: 'ahmed@school.pk', phone: '0300-1234567', subject: 'Mathematics' });

  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div><div className="page-title">Account Settings</div><div className="page-desc">Manage your profile and preferences</div></div>
          <button className="btn btn-primary"><Save size={15} />Save Changes</button>
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
            <User size={18} style={{ color: 'var(--green)' }} /><div style={{ fontSize: 15, fontWeight: 700 }}>Profile Information</div>
          </div>
          <div style={{ display: 'flex', gap: 20, marginBottom: 24, alignItems: 'center' }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg,var(--green),var(--blue))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 800, color: '#fff' }}>DK</div>
            <div>
              <button className="btn btn-secondary btn-sm" style={{ marginBottom: 8 }}>Change Photo</button>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>JPG, GIF or PNG. Max size of 800K</div>
            </div>
          </div>
          {[['name','Full Name'],['subject','Specialization'],['email','Email Address'],['phone','Phone Number']].map(([k,l]) => (
            <div className="form-group" key={k}><label className="form-label">{l}</label><input className="form-input" value={profile[k]} onChange={e => setProfile(p => ({...p, [k]: e.target.value}))} /></div>
          ))}
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
              <Lock size={18} style={{ color: 'var(--blue-light)' }} /><div style={{ fontSize: 15, fontWeight: 700 }}>Security</div>
            </div>
            <div className="form-group"><label className="form-label">Current Password</label><input className="form-input" type="password" /></div>
            <div className="form-group"><label className="form-label">New Password</label><input className="form-input" type="password" /></div>
            <button className="btn btn-secondary btn-sm mt-2">Update Password</button>
          </div>
          
          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
              <Bell size={18} style={{ color: 'var(--orange)' }} /><div style={{ fontSize: 15, fontWeight: 700 }}>Notifications</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <div><div style={{ fontWeight: 600, fontSize: 13 }}>Email Alerts</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Get notified when a student submits an assignment</div></div>
              <input type="checkbox" defaultChecked />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0' }}>
              <div><div style={{ fontWeight: 600, fontSize: 13 }}>In-app Reminders</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>15 mins before a live class starts</div></div>
              <input type="checkbox" defaultChecked />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
