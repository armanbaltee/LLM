import { useState } from 'react';
import { Search, CheckCircle, XCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const classes = ['10th Grade Math - Section A', '10th Grade Math - Section B', '11th Grade Physics', '12th Grade Chemistry'];
const initStudents = [
  { id: 1, name: 'Ali Hassan', roll: 'ISL-001', present: true },
  { id: 2, name: 'Fatima Zahra', roll: 'ISL-002', present: true },
  { id: 3, name: 'Omar Farooq', roll: 'ISL-003', present: false },
  { id: 4, name: 'Ayesha Siddiqui', roll: 'ISL-004', present: true },
  { id: 5, name: 'Bilal Ahmed', roll: 'ISL-005', present: false },
  { id: 6, name: 'Sana Tariq', roll: 'ISL-006', present: true },
];
const chartData = [
  { day: 'Mon', present: 95, absent: 5 }, { day: 'Tue', present: 92, absent: 8 },
  { day: 'Wed', present: 98, absent: 2 }, { day: 'Thu', present: 90, absent: 10 }, { day: 'Fri', present: 94, absent: 6 },
];

export default function Attendance() {
  const [students, setStudents] = useState(initStudents);
  const [selectedClass, setSelectedClass] = useState(classes[0]);
  const toggle = (id) => setStudents(s => s.map(x => x.id === id ? { ...x, present: !x.present } : x));
  
  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div><div className="page-title">Attendance Overview</div><div className="page-desc">School-wide attendance and class-wise tracking</div></div>
          <button className="btn btn-primary">Download Report</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 14, marginBottom: 24 }}>
        {[{ l: 'Today Average', v: '94%', c: '#10b981' }, { l: 'Total Present', v: '921', c: '#1e6fff' },
          { l: 'Total Absent', v: '59', c: '#ef4444' }, { l: 'On Leave', v: '12', c: '#f59e0b' }].map((x, i) => (
          <div key={i} className="card" style={{ textAlign: 'center', borderTop: `2px solid ${x.c}` }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: x.c }}>{x.v}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{x.l}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
        <div className="chart-card">
          <div className="chart-title">Weekly Attendance Trend</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={chartData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="day" /><YAxis />
              <Tooltip contentStyle={{ background: '#12121f', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, color: '#fff' }} />
              <Bar dataKey="present" stackId="a" fill="#10b981" radius={[0,0,4,4]} />
              <Bar dataKey="absent" stackId="a" fill="#ef4444" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
            <div style={{ fontSize: 16, fontWeight: 700 }}>Mark Class Attendance</div>
            <select className="form-select" style={{ width: 220, padding: '6px 10px' }} value={selectedClass} onChange={e => setSelectedClass(e.target.value)}>
              {classes.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 16 }}>Date: {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
          
          <div style={{ display: 'grid', gap: 8, maxHeight: 180, overflowY: 'auto', paddingRight: 8 }}>
            {students.map(s => (
              <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'var(--bg-secondary)', borderRadius: 8 }}>
                <div><div style={{ fontWeight: 600 }}>{s.name}</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{s.roll}</div></div>
                <button onClick={() => toggle(s.id)} style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}>
                  {s.present ? <CheckCircle size={22} style={{ color: 'var(--green)' }} /> : <XCircle size={22} style={{ color: 'var(--red)' }} />}
                </button>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}><button className="btn btn-primary btn-sm">Save Attendance</button></div>
        </div>
      </div>
    </div>
  );
}
