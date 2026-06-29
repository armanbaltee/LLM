import { useState } from 'react';
import { MessageSquare, Heart, Share2, Search, Plus } from 'lucide-react';

const threads = [
  { id: 1, author: 'Ali Hassan', title: 'How to memorize quadratic formulas easily?', tags: ['Math', 'Tips'], time: '2 hours ago', likes: 12, replies: 5 },
  { id: 2, author: 'Fatima Zahra', title: 'Need help with Physics assignment question 3', tags: ['Physics', 'Help'], time: '5 hours ago', likes: 8, replies: 14 },
  { id: 3, author: 'Dr. Ahmed Khan (Teacher)', title: 'Mid-term syllabus breakdown', tags: ['Announcement', 'Math'], time: '1 day ago', likes: 45, replies: 2 },
];

export default function DiscussionForum() {
  return (
    <div>
      <div className="page-header">
        <div className="flex-between">
          <div><div className="page-title">Discussion Forum</div><div className="page-desc">Ask questions, share notes, and help classmates</div></div>
          <button className="btn btn-primary" style={{ background: 'var(--cyan)' }}><Plus size={16} /> New Discussion</button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 24, marginBottom: 32 }}>
        <div className="search-bar" style={{ flex: 1, padding: '12px 20px', borderRadius: 16 }}><Search size={16}/><input placeholder="Search discussions..." /></div>
        <select className="form-select" style={{ width: 200, borderRadius: 16 }}><option>All Topics</option><option>Math</option><option>Physics</option></select>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {threads.map(t => (
          <div key={t.id} className="card" style={{ padding: '24px 32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 8, color: 'var(--text-primary)' }}>{t.title}</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {t.tags.map(tag => <span key={tag} className="badge badge-purple" style={{ background: 'rgba(124,58,237,0.1)' }}>{tag}</span>)}
                </div>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{t.time}</div>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700 }}>{t.author.charAt(0)}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Posted by <span style={{ fontWeight: 600, color: t.author.includes('Teacher') ? 'var(--green)' : 'var(--text-primary)' }}>{t.author}</span></div>
              </div>
              
              <div style={{ display: 'flex', gap: 20 }}>
                <button className="btn btn-icon" style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, cursor: 'pointer' }}><Heart size={16} /> {t.likes}</button>
                <button className="btn btn-icon" style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, cursor: 'pointer' }}><MessageSquare size={16} /> {t.replies}</button>
                <button className="btn btn-icon" style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, cursor: 'pointer' }}><Share2 size={16} /> Share</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
