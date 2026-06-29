import { Trophy, Medal, Star } from 'lucide-react';

const lb = [
  { rank: 1, name: 'Ali Hassan', score: 98, trend: 'up' },
  { rank: 2, name: 'Ayesha Siddiqui', score: 95, trend: 'same' },
  { rank: 3, name: 'Mahnoor Iqbal', score: 90, trend: 'up' },
  { rank: 4, name: 'Fatima Zahra', score: 88, trend: 'down' },
  { rank: 5, name: 'Sana Tariq', score: 82, trend: 'same' },
  { rank: 6, name: 'Omar Farooq', score: 75, trend: 'up' },
  { rank: 7, name: 'Bilal Ahmed', score: 68, trend: 'down' },
];

export default function Leaderboard() {
  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div><div className="page-title">Class Leaderboard</div><div className="page-desc">Top performing students based on quizzes and exams</div></div>
          <select className="form-select" style={{ width: 220 }}><option>10th Grade Math</option><option>Advanced Calculus</option></select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 28 }}>
        {lb.slice(0, 3).map((s, i) => (
          <div key={i} className="card" style={{ textAlign: 'center', position: 'relative', borderTop: `3px solid ${i===0 ? '#f59e0b' : i===1 ? '#94a3b8' : '#cd7f32'}` }}>
            {i === 0 && <div style={{ position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)' }}><Trophy size={28} style={{ color: '#f59e0b' }} /></div>}
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--bg-secondary)', border: `2px solid ${i===0 ? '#f59e0b' : i===1 ? '#94a3b8' : '#cd7f32'}`, margin: '16px auto', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 800 }}>
              {s.name.charAt(0)}
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{s.name}</div>
            <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 12 }}>Rank #{s.rank}</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--blue-light)' }}>{s.score}<span style={{ fontSize: 12, color: 'var(--text-muted)' }}> pts</span></div>
          </div>
        ))}
      </div>

      <div className="card">
        <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Overall Rankings</div>
        <div className="table-wrapper">
          <table>
            <thead><tr><th>Rank</th><th>Student Name</th><th>Total Score</th><th>Trend</th></tr></thead>
            <tbody>
              {lb.map(s => (
                <tr key={s.rank} style={{ background: s.rank === 1 ? 'rgba(245,158,11,0.05)' : 'transparent' }}>
                  <td>
                    {s.rank <= 3 ? <Medal size={20} style={{ color: s.rank===1 ? '#f59e0b' : s.rank===2 ? '#94a3b8' : '#cd7f32' }} /> : <span style={{ fontWeight: 600, color: 'var(--text-muted)', paddingLeft: 6 }}>#{s.rank}</span>}
                  </td>
                  <td style={{ fontWeight: 600 }}>{s.name}</td>
                  <td><div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Star size={14} style={{ color: 'var(--orange)' }}/> {s.score}</div></td>
                  <td>
                    {s.trend === 'up' ? <span style={{ color: 'var(--green)' }}>▲</span> : s.trend === 'down' ? <span style={{ color: 'var(--red)' }}>▼</span> : <span style={{ color: 'var(--text-muted)' }}>−</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
