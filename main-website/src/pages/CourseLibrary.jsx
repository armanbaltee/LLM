import { useState } from 'react';
import { Star, Video, BookOpen, Search } from 'lucide-react';
import BorderGlow from '../components/BorderGlow';

const courses = [
  { t: '10th Grade Full Syllabus (FBISE)', i: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800', s: 'Science', r: 4.8 },
  { t: 'FSc Pre-Medical Part 1', i: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800', s: 'Medical', r: 4.9 },
  { t: 'O-Level Mathematics (D)', i: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=800', s: 'Cambridge', r: 4.7 },
  { t: '9th Grade Computer Science', i: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800', s: 'Computer', r: 4.6 },
  { t: 'FSc Pre-Engineering Part 2', i: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800', s: 'Engineering', r: 4.8 },
  { t: 'A-Level Physics', i: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?auto=format&fit=crop&q=80&w=800', s: 'Cambridge', r: 4.9 },
];

export default function CourseLibrary() {
  const [searchText, setSearchText] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredCourses = courses.filter(c => {
    const matchesSearch = c.t.toLowerCase().includes(searchText.toLowerCase()) || 
                          c.s.toLowerCase().includes(searchText.toLowerCase());
    if (activeCategory === 'All') return matchesSearch;
    
    // Normalize categories to match course tags
    const categoryMap = {
      'Matric (Science)': 'Science',
      'Matric (Arts)': 'Arts',
      'FSc Pre-Medical': 'Medical',
      'FSc Pre-Engineering': 'Engineering',
      'ICS': 'Computer',
      'O/A Levels': 'Cambridge'
    };
    const targetTag = categoryMap[activeCategory];
    return matchesSearch && c.s === targetTag;
  });

  return (
    <div style={{ paddingTop: 100, minHeight: '100vh' }}>
      <div className="container" style={{ paddingBottom: 100 }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <h1 className="heading-lg">Course <span className="gradient-text">Library</span></h1>
          <p className="text-lead" style={{ fontSize: 16 }}>Find the perfect course for your board and grade level.</p>
          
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
                  placeholder="Search courses..."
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
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            {['All', 'Matric (Science)', 'Matric (Arts)', 'FSc Pre-Medical', 'FSc Pre-Engineering', 'ICS', 'O/A Levels'].map((cat) => (
               <button 
                 key={cat} 
                 onClick={() => setActiveCategory(cat)}
                 className={`btn ${activeCategory === cat ? 'btn-primary' : 'btn-secondary'}`} 
                 style={{ padding: '8px 20px', fontSize: 14 }}
               >
                 {cat}
               </button>
            ))}
          </div>
        </div>

        <div className="grid-3">
          {filteredCourses.map((c, i) => (
            <div key={i} className="course-card">
              <img src={c.i} alt={c.t} className="course-img" />
              <div className="course-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
                  <span className="badge badge-purple">{c.s}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 14, fontWeight: 700 }}><Star size={16} fill="var(--orange)" color="var(--orange)" /> {c.r}</span>
                </div>
                <h3 style={{ fontSize: 20, marginBottom: 16 }}>{c.t}</h3>
                <div style={{ display: 'flex', gap: 16, color: 'var(--text-secondary)', fontSize: 13, marginBottom: 24 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Video size={16} /> Live + Recorded</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><BookOpen size={16} /> PDF Notes</span>
                </div>
                <button className="btn btn-primary" style={{ width: '100%' }}>View Details</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
