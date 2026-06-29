import { PenTool, CheckCircle, Lock, PlayCircle } from 'lucide-react';

const tests = [
  { id: 1, title: 'Algebra Basics Quiz', course: '10th Grade Math', questions: 15, duration: '20 mins', status: 'Available', score: null },
  { id: 2, title: 'Quadratic Equations Mid-term', course: '10th Grade Math', questions: 20, duration: '30 mins', status: 'Available', score: null },
  { id: 3, title: 'Newton\'s Laws', course: 'Physics Part 1', questions: 15, duration: '20 mins', status: 'Completed', score: 85 },
  { id: 4, title: 'Mock Exam: Final', course: '10th Grade Math', questions: 50, duration: '60 mins', status: 'Locked', score: null },
];

export default function OnlineTests() {
  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div><div className="page-title">Online Tests</div><div className="page-desc">Take quizzes, view scores, and track progress</div></div>
          <div style={{ display: 'flex', gap: 10 }}>
            <div className="card" style={{ padding: '8px 16px', fontWeight: 700, fontSize: 14 }}>Avg Score: <span style={{ color: 'var(--cyan)' }}>84%</span></div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}>
        {tests.map(t => (
          <div key={t.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: t.status === 'Locked' ? 0.6 : 1, borderLeft: `4px solid ${t.status === 'Available' ? 'var(--purple)' : t.status === 'Completed' ? 'var(--green)' : 'var(--text-muted)'}` }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 8 }}>{t.title}</div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16 }}>{t.course}</div>
              <div style={{ display: 'flex', gap: 16, fontSize: 12, color: 'var(--text-muted)' }}>
                <span>{t.questions} Questions</span><span>{t.duration}</span>
              </div>
            </div>
            
            <div style={{ textAlign: 'right' }}>
              {t.status === 'Available' && <button className="btn btn-primary" style={{ background: 'linear-gradient(135deg,var(--purple),var(--cyan))' }}><PlayCircle size={16} /> Start Quiz</button>}
              {t.status === 'Completed' && (
                <div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>Your Score</div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: 'var(--green)' }}>{t.score}%</div>
                  <button className="btn btn-secondary btn-sm" style={{ marginTop: 8 }}><CheckCircle size={14} /> View Details</button>
                </div>
              )}
              {t.status === 'Locked' && <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)', fontWeight: 600 }}><Lock size={16} /> Unlock later</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
