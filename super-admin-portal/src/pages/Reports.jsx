import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const enrollmentTrend = [
  { month: 'Jan', students: 6200, teachers: 280, revenue: 3100000 },
  { month: 'Feb', students: 6580, teachers: 290, revenue: 3290000 },
  { month: 'Mar', students: 7100, teachers: 300, revenue: 3550000 },
  { month: 'Apr', students: 7420, teachers: 305, revenue: 3710000 },
  { month: 'May', students: 8100, teachers: 308, revenue: 4050000 },
  { month: 'Jun', students: 8740, teachers: 312, revenue: 4370000 },
];

const subjectData = [
  { name: 'Mathematics', value: 28 },
  { name: 'Physics', value: 20 },
  { name: 'Chemistry', value: 18 },
  { name: 'Biology', value: 15 },
  { name: 'English', value: 12 },
  { name: 'Others', value: 7 },
];
const COLORS = ['#1e6fff', '#00d4ff', '#10b981', '#f59e0b', '#7c3aed', '#ef4444'];

const examScores = [
  { subject: 'Math', avg: 74, top: 96 },
  { subject: 'Physics', avg: 68, top: 94 },
  { subject: 'Chemistry', avg: 72, top: 92 },
  { subject: 'Biology', avg: 78, top: 97 },
  { subject: 'English', avg: 81, top: 98 },
  { subject: 'CS', avg: 85, top: 99 },
];

const cityData = [
  { city: 'Islamabad', students: 1800 },
  { city: 'Lahore', students: 1650 },
  { city: 'Karachi', students: 1400 },
  { city: 'Peshawar', students: 980 },
  { city: 'Multan', students: 840 },
  { city: 'Others', students: 2070 },
];

const tooltipStyle = { background: '#12121f', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, color: '#e8eaf0' };

export default function Reports() {
  return (
    <div>
      <div className="page-header">
        <div className="page-title">Reports & Analytics</div>
        <div className="page-desc">Platform-wide performance metrics and insights</div>
      </div>

      {/* KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 28 }}>
        {[
          { label: 'Total Revenue (2024)', value: 'Rs 22.1M', sub: '+34% YoY', color: '#10b981' },
          { label: 'Avg. Exam Score', value: '74.2%', sub: '+1.8% this month', color: '#1e6fff' },
          { label: 'Course Completion', value: '68%', sub: 'Target: 80%', color: '#f59e0b' },
          { label: 'Student Retention', value: '91%', sub: 'Excellent', color: '#00d4ff' },
        ].map((k, i) => (
          <div key={i} className="card" style={{ borderTop: `2px solid ${k.color}` }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: k.color, marginBottom: 4 }}>{k.value}</div>
            <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 3 }}>{k.label}</div>
            <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 20 }}>
        <div className="chart-card">
          <div className="chart-title">Student & Revenue Growth</div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={enrollmentTrend}>
              <defs>
                <linearGradient id="gBlue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1e6fff" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#1e6fff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend />
              <Area type="monotone" dataKey="students" stroke="#1e6fff" fill="url(#gBlue)" strokeWidth={2} name="Students" />
              <Area type="monotone" dataKey="teachers" stroke="#10b981" fill="none" strokeWidth={2} strokeDasharray="4 4" name="Teachers" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <div className="chart-title">Courses by Subject</div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={subjectData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                {subjectData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4, marginTop: 8 }}>
            {subjectData.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--text-secondary)' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: COLORS[i] }} />
                {s.name} ({s.value}%)
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="chart-card">
          <div className="chart-title">Average Exam Scores by Subject</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={examScores} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" domain={[0, 100]} />
              <YAxis dataKey="subject" type="category" width={65} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="avg" fill="#1e6fff" radius={[0, 4, 4, 0]} name="Avg Score" />
              <Bar dataKey="top" fill="#00d4ff" radius={[0, 4, 4, 0]} name="Top Score" opacity={0.5} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <div className="chart-title">Students by City</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={cityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="city" />
              <YAxis />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="students" radius={[4, 4, 0, 0]} name="Students">
                {cityData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
