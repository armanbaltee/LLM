import { BookCopy, Download, Search, FileText } from 'lucide-react';

const mats = [
  { id: 1, title: 'Chapter 5: Quadratic Equations (Notes)', course: '10th Grade Math', type: 'PDF', size: '2.4 MB' },
  { id: 2, title: 'Algebra Basics Practice Sheet', course: '10th Grade Math', type: 'Doc', size: '1.1 MB' },
  { id: 3, title: 'Newton\'s Laws Summary', course: 'Physics', type: 'PDF', size: '4.5 MB' },
  { id: 4, title: 'Past Papers (2018-2023)', course: 'Math', type: 'Zip', size: '15 MB' },
];

export default function StudyMaterials() {
  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div><div className="page-title">Study Materials</div><div className="page-desc">Download notes, past papers and worksheets</div></div>
          <div className="search-bar"><Search size={14}/><input placeholder="Search materials..." /></div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
        {mats.map(m => (
          <div key={m.id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: m.type==='PDF' ? 'rgba(239,68,68,0.1)' : 'rgba(30,111,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FileText size={24} style={{ color: m.type==='PDF' ? 'var(--red)' : 'var(--blue)' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.3, marginBottom: 6 }}>{m.title}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{m.type} • {m.size}</div>
              </div>
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 20, flex: 1 }}>Course: {m.course}</div>
            <button className="btn btn-secondary btn-sm" style={{ width: '100%' }}><Download size={14} /> Download File</button>
          </div>
        ))}
      </div>
    </div>
  );
}
