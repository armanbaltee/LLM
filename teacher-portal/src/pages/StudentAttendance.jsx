import { useState } from 'react';
import { Search, CheckCircle, XCircle } from 'lucide-react';

const initStudents = [
  { id: 1, name: 'Ali Hassan', roll: 'ISL-001', present: true },
  { id: 2, name: 'Fatima Zahra', roll: 'ISL-002', present: true },
  { id: 3, name: 'Omar Farooq', roll: 'ISL-003', present: false },
  { id: 4, name: 'Ayesha Siddiqui', roll: 'ISL-004', present: true },
  { id: 5, name: 'Bilal Ahmed', roll: 'ISL-005', present: false },
  { id: 6, name: 'Sana Tariq', roll: 'ISL-006', present: true },
  { id: 7, name: 'Zaid Malik', roll: 'ISL-007', present: true },
  { id: 8, name: 'Mahnoor Iqbal', roll: 'ISL-008', present: true },
];

export default function StudentAttendance() {
  const [students, setStudents] = useState(initStudents);
  const [selectedClass, setSelectedClass] = useState('10th Grade Math - Sec A');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const toggle = (id) => setStudents(s => s.map(x => x.id === id ? { ...x, present: !x.present } : x));
  const markAll = (val) => setStudents(s => s.map(x => ({ ...x, present: val })));

  return (
    <div>
      <div className="page-header">
        <div className="page-title">Student Attendance</div>
        <div className="page-desc">Mark and view daily attendance for your classes</div>
      </div>

      <div className="card" style={{ marginBottom: 24, padding: 16 }}>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <div style={{ flex: 1 }}>
            <label className="form-label">Select Class</label>
            <select className="form-select" value={selectedClass} onChange={e => setSelectedClass(e.target.value)}>
              <option>10th Grade Math - Sec A</option><option>10th Grade Math - Sec B</option><option>Advanced Calculus (FSc Part 2)</option>
            </select>
          </div>
          <div><label className="form-label">Date</label><input className="form-input" type="date" value={date} onChange={e => setDate(e.target.value)} /></div>
          <div style={{ marginTop: 24 }}><button className="btn btn-primary">Load Record</button></div>
        </div>
      </div>

      <div className="card">
        <div className="flex-between" style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <div style={{ fontSize: 16, fontWeight: 700 }}>Attendance List: {selectedClass}</div>
            <div className="search-bar" style={{ padding: '6px 12px' }}><Search size={14}/><input placeholder="Search student..." style={{ fontSize: 12 }} /></div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-secondary btn-sm" onClick={() => markAll(true)}>Mark All Present</button>
            <button className="btn btn-secondary btn-sm" onClick={() => markAll(false)}>Mark All Absent</button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 24 }}>
          {students.map(s => (
            <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: s.present ? 'rgba(16,185,129,0.05)' : 'rgba(239,68,68,0.05)', border: `1px solid ${s.present ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)'}`, borderRadius: 8, cursor: 'pointer' }} onClick={() => toggle(s.id)}>
              <div><div style={{ fontWeight: 600, fontSize: 13 }}>{s.name}</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{s.roll}</div></div>
              <div>{s.present ? <CheckCircle size={24} style={{ color: 'var(--green)' }} /> : <XCircle size={24} style={{ color: 'var(--red)' }} />}</div>
            </div>
          ))}
        </div>

        <div className="flex-between" style={{ borderTop: '1px solid var(--border)', paddingTop: 16 }}>
          <div style={{ display: 'flex', gap: 24 }}>
            <div><span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Present:</span> <span style={{ fontWeight: 700, color: 'var(--green)' }}>{students.filter(s => s.present).length}</span></div>
            <div><span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Absent:</span> <span style={{ fontWeight: 700, color: 'var(--red)' }}>{students.filter(s => !s.present).length}</span></div>
          </div>
          <button className="btn btn-primary">Save Attendance</button>
        </div>
      </div>
    </div>
  );
}
