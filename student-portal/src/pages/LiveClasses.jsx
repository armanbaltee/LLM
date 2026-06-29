import { useState } from 'react';
import { Video, MicOff, Camera, MessageSquare, Send, Hand, Users, Sparkles } from 'lucide-react';

export default function LiveClasses() {
  return (
    <div style={{ height: 'calc(100vh - 120px)', display: 'flex', flexDirection: 'column' }}>
      <div className="page-header" style={{ marginBottom: 20 }}>
        <div className="flex-between">
          <div><div className="page-title" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>10th Grade Math: Algebra Revision <span className="badge badge-red" style={{ background: '#ef4444', color: '#fff', animation: 'pulse 2s infinite', fontSize: 12, padding: '4px 10px' }}>● LIVE NOW</span></div></div>
          <div style={{ display: 'flex', gap: 12 }}>
            <div className="card" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 700, background: 'rgba(0,0,0,0.3)' }}><Users size={16}/> 42 Students</div>
            <button className="btn btn-danger" style={{ fontWeight: 800 }}>Leave Class</button>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 24, flex: 1, minHeight: 0 }}>
        {/* Main Video Area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card" style={{ flex: 1, background: '#05050a', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', padding: 0, border: '1px solid rgba(255,255,255,0.1)' }}>
            <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=1000" alt="Teacher Board" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }} />
            
            <div style={{ position: 'absolute', top: 20, left: 20, background: 'rgba(0,0,0,0.6)', padding: '6px 12px', borderRadius: 8, backdropFilter: 'blur(8px)', fontSize: 13, fontWeight: 700 }}>
              👨‍🏫 Dr. Ahmed Khan
            </div>

            <div style={{ position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 16, background: 'rgba(14,14,26,0.8)', padding: '12px 24px', borderRadius: 99, backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 10px 40px rgba(0,0,0,0.5)' }}>
              <button className="btn btn-icon" style={{ background: '#ef4444', color: '#fff', borderRadius: '50%', width: 50, height: 50, border: 'none', cursor: 'pointer' }} title="Microphone muted"><MicOff size={22} /></button>
              <button className="btn btn-icon" style={{ background: '#ef4444', color: '#fff', borderRadius: '50%', width: 50, height: 50, border: 'none', cursor: 'pointer' }} title="Camera off"><Camera size={22} /></button>
              <button className="btn btn-icon" style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', borderRadius: '50%', width: 50, height: 50, border: 'none', cursor: 'pointer', transition: 'all 0.2s' }} title="Raise Hand">
                <Hand size={22} />
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar Chat & AI */}
        <div style={{ width: 360, display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* AI Tutor Assistant inline for live class */}
          <div className="card" style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.1), rgba(236,72,153,0.1))', padding: 20, border: '1px solid rgba(236,72,153,0.2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12, fontWeight: 800, color: '#f472b6' }}><Sparkles size={18}/> Live AI Assistant</div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>Confused about a concept? Ask AI to explain what the teacher just said in simpler terms without interrupting the class.</div>
            <button className="btn btn-primary btn-sm" style={{ width: '100%', marginTop: 12, background: 'linear-gradient(135deg, var(--purple), var(--pink))' }}>Ask AI</button>
          </div>

          <div className="card" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '18px 24px', background: 'rgba(0,0,0,0.2)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 12, fontWeight: 700, fontSize: 15 }}>
              <MessageSquare size={18} color="var(--cyan)" /> Class Discussion
            </div>
            <div style={{ flex: 1, padding: 24, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 20 }}>
              {[{ n: 'You', m: 'Sir, can you repeat the last step?', t: '10:14 AM', self: true }, { n: 'Dr. Ahmed (Teacher)', m: 'Sure, we just move the constant to the right side.', t: '10:15 AM', tchr: true }, { n: 'Omar', m: 'Ah, understood. Thanks.', t: '10:16 AM' }].map((c, i) => (
                <div key={i} style={{ alignSelf: c.self ? 'flex-end' : 'flex-start', maxWidth: '85%' }}>
                  <div style={{ display: 'flex', justifyContent: c.self ? 'flex-end' : 'flex-start', marginBottom: 6, gap: 8 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: c.self ? 'var(--cyan)' : c.tchr ? 'var(--green)' : 'var(--text-muted)' }}>{c.n}</span>
                  </div>
                  <div style={{ fontSize: 14, background: c.self ? 'linear-gradient(135deg, var(--cyan), var(--blue))' : 'rgba(255,255,255,0.05)', padding: '12px 16px', borderRadius: c.self ? '16px 16px 0 16px' : '0 16px 16px 16px', color: c.self ? '#fff' : 'var(--text-primary)', border: c.self ? 'none' : '1px solid rgba(255,255,255,0.1)' }}>{c.m}</div>
                </div>
              ))}
            </div>
            <div style={{ padding: 16, borderTop: '1px solid var(--border)', background: 'rgba(0,0,0,0.2)' }}>
              <div className="search-bar" style={{ borderRadius: 99, background: 'var(--bg-card)' }}>
                <input placeholder="Type a message..." style={{ fontSize: 14 }} />
                <button className="btn btn-primary btn-icon" style={{ borderRadius: '50%', width: 36, height: 36, padding: 0, minWidth: 0, background: 'var(--cyan)' }}><Send size={16} /></button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes pulse { 0% { opacity: 1; box-shadow: 0 0 0 0 rgba(239,68,68,0.7); } 70% { opacity: 0.8; box-shadow: 0 0 0 10px rgba(239,68,68,0); } 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(239,68,68,0); } }`}</style>
    </div>
  );
}
