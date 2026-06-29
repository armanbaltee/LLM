import { Download, Search, FileText } from 'lucide-react';

const notes = [
  { t: '10th Grade Math Formula Sheet', c: 'Mathematics', b: 'FBISE', type: 'PDF' },
  { t: 'Physics Part 1 Short Questions', c: 'Physics', b: 'Punjab Board', type: 'PDF' },
  { t: 'Chemistry Organic Reactions Summary', c: 'Chemistry', b: 'FBISE', type: 'PDF' },
  { t: 'Biology Diagram Labeling Practice', c: 'Biology', b: 'Federal Board', type: 'PDF' },
  { t: 'O-Level Physics Past Papers (2018-2023)', c: 'Physics', b: 'Cambridge', type: 'Zip' },
  { t: 'English Grammar Rules', c: 'English', b: 'General', type: 'PDF' },
];

export default function Notes() {
  return (
    <div style={{ paddingTop: 100, minHeight: '100vh', background: 'var(--bg-secondary)' }}>
      <div className="container" style={{ paddingBottom: 100 }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <h1 className="heading-lg">Free <span className="gradient-text">Study Notes & PDFs</span></h1>
          <p className="text-lead" style={{ fontSize: 16 }}>Download comprehensive notes and past papers for your board exams absolutely free.</p>
          
          <div style={{ maxWidth: 600, margin: '30px auto', display: 'flex', gap: 12 }}>
            <input type="text" placeholder="Search for notes (e.g., Physics, FBISE)..." style={{ flex: 1, padding: '16px 24px', borderRadius: 99, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: 16, outline: 'none' }} />
            <button className="btn btn-primary" style={{ padding: '0 32px' }}><Search size={20} /></button>
          </div>
        </div>

        <div className="grid-3">
          {notes.map((n, i) => (
            <div key={i} className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
                <div style={{ width: 56, height: 56, borderRadius: 16, background: n.type==='PDF' ? 'rgba(239,68,68,0.15)' : 'rgba(30,111,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <FileText size={28} style={{ color: n.type==='PDF' ? 'var(--red)' : 'var(--blue)' }} />
                </div>
                <div>
                  <h4 style={{ fontSize: 16, marginBottom: 6, lineHeight: 1.3 }}>{n.t}</h4>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{n.b} • {n.c}</div>
                </div>
              </div>
              <button className="btn btn-secondary" style={{ width: '100%', marginTop: 'auto' }}><Download size={18} /> Download {n.type}</button>
            </div>
          ))}
        </div>
        
        <div style={{ marginTop: 80, padding: 40, background: 'linear-gradient(135deg, rgba(30,111,255,0.1), rgba(124,58,237,0.1))', borderRadius: 24, border: '1px solid rgba(30,111,255,0.2)', textAlign: 'center' }}>
          <h3 style={{ fontSize: 24, marginBottom: 12 }}>Want Premium Notes & Video Lectures?</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>Enroll in our full courses to get access to interactive live classes, mock exams, and premium study materials.</p>
          <button className="btn btn-primary">Explore Premium Courses</button>
        </div>
      </div>
    </div>
  );
}
