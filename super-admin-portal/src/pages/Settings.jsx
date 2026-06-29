import { useState } from 'react';
import { Save, Globe, Bell, Shield, Smartphone, Mail } from 'lucide-react';

export default function Settings() {
  const [toggles, setToggles] = useState({ maintenance: false, notifications: true, twoFA: true, whatsapp: true, emailAlerts: true, smsAlerts: false });
  const [site, setSite] = useState({ name: 'AcademicHub', domain: 'academichubpk.com', whatsapp: '+92-300-0000000', supportEmail: 'support@academichub.pk' });
  const toggle = (key) => setToggles(t => ({ ...t, [key]: !t[key] }));

  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div>
            <div className="page-title">Platform Settings</div>
            <div className="page-desc">Configure global settings for AcademicHub</div>
          </div>
          <button className="btn btn-primary"><Save size={15} />Save All Changes</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {/* Site Configuration */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
            <Globe size={18} style={{ color: 'var(--blue)' }} />
            <div style={{ fontSize: 15, fontWeight: 700 }}>Site Configuration</div>
          </div>
          {[
            { key: 'name', label: 'Platform Name', placeholder: 'AcademicHub' },
            { key: 'domain', label: 'Domain', placeholder: 'academichubpk.com' },
            { key: 'whatsapp', label: 'WhatsApp Support', placeholder: '+92-300-0000000' },
            { key: 'supportEmail', label: 'Support Email', placeholder: 'support@academichub.pk' },
          ].map(({ key, label, placeholder }) => (
            <div className="form-group" key={key}>
              <label className="form-label">{label}</label>
              <input className="form-input" placeholder={placeholder} value={site[key]} onChange={e => setSite(s => ({ ...s, [key]: e.target.value }))} />
            </div>
          ))}
        </div>

        {/* Notification Settings */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
            <Bell size={18} style={{ color: 'var(--cyan)' }} />
            <div style={{ fontSize: 15, fontWeight: 700 }}>Notifications & Alerts</div>
          </div>
          {[
            { key: 'notifications', label: 'Push Notifications', desc: 'Send push notifications to students' },
            { key: 'emailAlerts', label: 'Email Alerts', desc: 'Send email updates for results and deadlines' },
            { key: 'smsAlerts', label: 'SMS Alerts', desc: 'Send SMS for important announcements' },
            { key: 'whatsapp', label: 'WhatsApp Integration', desc: 'Enable WhatsApp support button on site' },
          ].map(({ key, label, desc }) => (
            <div className="settings-row" key={key}>
              <div className="settings-row-info">
                <h4>{label}</h4>
                <p>{desc}</p>
              </div>
              <div className={`toggle ${toggles[key] ? 'on' : ''}`} onClick={() => toggle(key)} />
            </div>
          ))}
        </div>

        {/* Security Settings */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
            <Shield size={18} style={{ color: 'var(--purple)' }} />
            <div style={{ fontSize: 15, fontWeight: 700 }}>Security</div>
          </div>
          {[
            { key: 'twoFA', label: 'Two-Factor Authentication', desc: 'Require 2FA for admin accounts' },
            { key: 'maintenance', label: 'Maintenance Mode', desc: 'Put site in maintenance mode (students cannot login)' },
          ].map(({ key, label, desc }) => (
            <div className="settings-row" key={key}>
              <div className="settings-row-info">
                <h4>{label}</h4>
                <p>{desc}</p>
              </div>
              <div className={`toggle ${toggles[key] ? 'on' : ''}`} onClick={() => toggle(key)} />
            </div>
          ))}
          <div className="form-group" style={{ marginTop: 16 }}>
            <label className="form-label">Admin Password</label>
            <input className="form-input" type="password" placeholder="Enter new password" />
          </div>
          <button className="btn btn-secondary btn-sm">Change Password</button>
        </div>

        {/* Portal Access */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 22 }}>
            <Smartphone size={18} style={{ color: 'var(--green)' }} />
            <div style={{ fontSize: 15, fontWeight: 700 }}>Portal Access URLs</div>
          </div>
          {[
            { label: 'Super Admin Portal', url: 'admin.academichubpk.com', color: '#7c3aed' },
            { label: 'School Portal', url: 'school.academichubpk.com', color: '#1e6fff' },
            { label: 'Teacher Portal', url: 'teacher.academichubpk.com', color: '#10b981' },
            { label: 'Student Portal', url: 'student.academichubpk.com', color: '#00d4ff' },
          ].map(({ label, url, color }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '11px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{label}</div>
                <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 2 }}>{url}</div>
              </div>
              <span className="badge" style={{ background: `${color}22`, color }}>Active</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
