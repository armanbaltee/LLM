import { Play, Search, Clock, CheckCircle } from 'lucide-react';

const lectures = [
  { id: 1, title: 'Lec 1: Algebra Basics', course: '10th Grade Math', date: 'Jul 01', duration: '45 mins', completed: true },
  { id: 2, title: 'Lec 2: Quadratic Equations', course: '10th Grade Math', date: 'Jul 03', duration: '52 mins', completed: false },
  { id: 3, title: 'Lec 1: Newton\'s Laws', course: 'Physics Part 1', date: 'Jun 28', duration: '60 mins', completed: true },
  { id: 4, title: 'Lec 3: Word Problems', course: '10th Grade Math', date: 'Jul 05', duration: '35 mins', completed: false },
];

export default function RecordedLectures() {
  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div><div className="page-title">Recorded Lectures</div><div className="page-desc">Watch missed classes or review previous topics</div></div>
          <div className="search-bar"><Search size={14}/><input placeholder="Search lectures..." /></div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
        {lectures.map(l => (
          <div key={l.id} className="card" style={{ padding: 0 }}>
            <div style={{ height: 160, background: '#000', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800" alt="Video thumbnail" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5 }} />
              <button className="btn btn-primary btn-icon" style={{ position: 'relative', width: 48, height: 48, borderRadius: '50%', background: 'var(--cyan)' }}><Play size={24} fill="#fff" /></button>
              <div style={{ position: 'absolute', bottom: 12, right: 12, background: 'rgba(0,0,0,0.8)', padding: '4px 8px', borderRadius: 6, fontSize: 11, fontWeight: 700 }}>
                {l.duration}
              </div>
            </div>
            <div style={{ padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div style={{ fontSize: 16, fontWeight: 800 }}>{l.title}</div>
                {l.completed && <CheckCircle size={16} color="var(--green)" />}
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16 }}>{l.course}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, color: 'var(--text-muted)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Clock size={14} /> Added on {l.date}</div>
                <button className="btn btn-secondary btn-sm" style={{ padding: '6px 12px' }}>{l.completed ? 'Watch Again' : 'Watch Now'}</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
