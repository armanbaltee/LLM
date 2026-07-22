import { useState } from 'react';
import { Download, Search, FileText } from 'lucide-react';
import BorderGlow from '../components/BorderGlow';

const notes = [
  { t: '10th Grade Math Formula Sheet', c: 'Mathematics', b: 'FBISE', type: 'PDF' },
  { t: 'Physics Part 1 Short Questions', c: 'Physics', b: 'Punjab Board', type: 'PDF' },
  { t: 'Chemistry Organic Reactions Summary', c: 'Chemistry', b: 'FBISE', type: 'PDF' },
  { t: 'Biology Diagram Labeling Practice', c: 'Biology', b: 'Federal Board', type: 'PDF' },
  { t: 'O-Level Physics Past Papers (2018-2023)', c: 'Physics', b: 'Cambridge', type: 'Zip' },
  { t: 'English Grammar Rules', c: 'English', b: 'General', type: 'PDF' },
];

export default function Notes() {
  const [searchText, setSearchText] = useState('');

  const filteredNotes = notes.filter(n => {
    return n.t.toLowerCase().includes(searchText.toLowerCase()) ||
           n.c.toLowerCase().includes(searchText.toLowerCase()) ||
           n.b.toLowerCase().includes(searchText.toLowerCase());
  });

  return (
    <div style={{ paddingTop: 100, minHeight: '100vh' }}>
      <div className="container" style={{ paddingBottom: 100 }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <h1 className="heading-lg">Free <span className="gradient-text">Study Notes & PDFs</span></h1>
          <p className="text-lead" style={{ fontSize: 16 }}>Download comprehensive notes and past papers for your board exams absolutely free.</p>

          <div style={{ maxWidth: 600, margin: '30px auto', overflow: 'visible' }}>
            <BorderGlow
              edgeSensitivity={20}
              glowColor="139 92 246"
              backgroundColor="rgba(255, 255, 255, 0.03)"
              borderRadius={99}
              glowRadius={30}
              glowIntensity={1.0}
              coneSpread={30}
              animated={true}
              colors={['#00d4ff', '#1e6fff', '#7c3aed']}
              style={{ overflow: 'visible' }}
            >
              <div style={{ display: 'flex', width: '100%', alignItems: 'center', padding: '4px 6px 4px 20px', gap: 12 }}>
                <input
                  type="text"
                  placeholder="Search for notes (e.g., Physics, FBISE)..."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  style={{ flex: 1, padding: '12px 0', background: 'transparent', border: 'none', color: '#fff', fontSize: 16, outline: 'none' }}
                />
                <button className="btn btn-primary" style={{ borderRadius: 99, height: 46, padding: '0 28px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Search size={20} />
                </button>
              </div>
            </BorderGlow>
          </div>
        </div>

        <div className="grid-3">
          {filteredNotes.map((n, i) => (
            <BorderGlow
              key={i}
              className="glass-card"
              edgeSensitivity={30}
              glowColor="190 90 60"
              backgroundColor="rgba(255, 255, 255, 0.04)"
              borderRadius={20}
              glowRadius={40}
              glowIntensity={1.0}
              coneSpread={25}
              animated={true}
              colors={['#00d4ff', '#1e6fff', '#7c3aed']}
              style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'visible' }}
            >
              <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
                <div style={{ width: 56, height: 56, borderRadius: 16, background: n.type === 'PDF' ? 'rgba(239,68,68,0.15)' : 'rgba(30,111,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <FileText size={28} style={{ color: n.type === 'PDF' ? 'var(--red)' : 'var(--blue)' }} />
                </div>
                <div>
                  <h4 style={{ fontSize: 16, marginBottom: 6, lineHeight: 1.3 }}>{n.t}</h4>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{n.b} • {n.c}</div>
                </div>
              </div>
              <button className="btn btn-primary" style={{ width: '100%', marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}><Download size={18} /> Download {n.type}</button>
            </BorderGlow>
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
