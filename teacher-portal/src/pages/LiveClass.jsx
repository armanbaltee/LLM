import { useState } from 'react';
import { Video, Mic, MicOff, VideoOff, Settings, MessageSquare, Share2, Users, MonitorUp } from 'lucide-react';

export default function LiveClass() {
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);

  return (
    <div style={{ height: 'calc(100vh - 120px)', display: 'flex', flexDirection: 'column' }}>
      <div className="page-header" style={{ marginBottom: 16 }}>
        <div className="flex-between">
          <div><div className="page-title" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>Live Session: 10th Grade Math <span className="badge badge-red" style={{ background: '#ef4444', color: '#fff', animation: 'pulse 2s infinite' }}>● LIVE</span></div></div>
          <div style={{ display: 'flex', gap: 10 }}>
            <div className="card" style={{ padding: '6px 12px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}><Users size={15}/> 42 Online</div>
            <button className="btn btn-danger">End Class</button>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 20, flex: 1, minHeight: 0 }}>
        {/* Main Video Area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ flex: 1, background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
            {camOn ? (
              <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=1000" alt="Teacher Cam" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} />
            ) : (
              <div style={{ width: 100, height: 100, borderRadius: '50%', background: 'linear-gradient(135deg,var(--blue),var(--green))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, fontWeight: 700, color: '#fff' }}>DK</div>
            )}
            <div style={{ position: 'absolute', bottom: 20, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 12, background: 'rgba(0,0,0,0.6)', padding: '10px 20px', borderRadius: 99, backdropFilter: 'blur(10px)' }}>
              <button className="btn btn-icon" style={{ background: micOn ? 'rgba(255,255,255,0.1)' : '#ef4444', color: '#fff', borderRadius: '50%', width: 44, height: 44, border: 'none', cursor: 'pointer' }} onClick={() => setMicOn(!micOn)}>
                {micOn ? <Mic size={20} /> : <MicOff size={20} />}
              </button>
              <button className="btn btn-icon" style={{ background: camOn ? 'rgba(255,255,255,0.1)' : '#ef4444', color: '#fff', borderRadius: '50%', width: 44, height: 44, border: 'none', cursor: 'pointer' }} onClick={() => setCamOn(!camOn)}>
                {camOn ? <Video size={20} /> : <VideoOff size={20} />}
              </button>
              <button className="btn btn-icon" style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', borderRadius: '50%', width: 44, height: 44, border: 'none', cursor: 'pointer' }}>
                <MonitorUp size={20} />
              </button>
              <button className="btn btn-icon" style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', borderRadius: '50%', width: 44, height: 44, border: 'none', cursor: 'pointer' }}>
                <Settings size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar Chat */}
        <div className="card" style={{ width: 340, display: 'flex', flexDirection: 'column', padding: 0 }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10, fontWeight: 600 }}>
            <MessageSquare size={16} /> Class Chat
          </div>
          <div style={{ flex: 1, padding: 20, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[{ n: 'Ali Hassan', m: 'Sir, can you repeat the last step?', t: '10:14 AM' }, { n: 'Fatima Zahra', m: 'Yes, it was a bit confusing.', t: '10:15 AM' }, { n: 'Omar', m: 'I understood it, it\'s just cross multiplication.', t: '10:16 AM' }].map((c, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--blue-light)' }}>{c.n}</span>
                  <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>{c.t}</span>
                </div>
                <div style={{ fontSize: 13, background: 'var(--bg-primary)', padding: '8px 12px', borderRadius: '0 8px 8px 8px', display: 'inline-block' }}>{c.m}</div>
              </div>
            ))}
          </div>
          <div style={{ padding: 16, borderTop: '1px solid var(--border)' }}>
            <div className="search-bar" style={{ borderRadius: 99 }}>
              <input placeholder="Type a message to the class..." style={{ fontSize: 13 }} />
              <button className="btn btn-primary btn-icon" style={{ borderRadius: '50%', width: 32, height: 32, padding: 0, minWidth: 0 }}><Share2 size={14} /></button>
            </div>
          </div>
        </div>
      </div>
      <style>{`@keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.5; } 100% { opacity: 1; } }`}</style>
    </div>
  );
}
