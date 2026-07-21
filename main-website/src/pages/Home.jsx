import { Play, ArrowRight, CheckCircle, Users, BookOpen, Star, Sparkles, MessageSquare, Video } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import BorderGlow from '../components/BorderGlow';
import TextPressure from '../components/TextPressure';
import CursorGrid from '../components/CursorGrid';

const TYPEWRITER_TEXT = 'Academic Excellence';
const TYPE_SPEED   = 80;   // ms per character while typing
const DELETE_SPEED = 40;   // ms per character while deleting
const PAUSE_AFTER  = 2200; // ms pause when fully typed
const PAUSE_BEFORE = 600;  // ms pause before retyping

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false);

  // ── Typewriter ──────────────────────────────────────
  const [displayed, setDisplayed] = useState('');
  const [phase, setPhase]         = useState('typing'); // 'typing' | 'pausing' | 'deleting' | 'waiting'
  const timeoutRef = useRef(null);

  useEffect(() => {
    const schedule = (fn, delay) => { timeoutRef.current = setTimeout(fn, delay); };

    if (phase === 'typing') {
      if (displayed.length < TYPEWRITER_TEXT.length) {
        schedule(() => setDisplayed(TYPEWRITER_TEXT.slice(0, displayed.length + 1)), TYPE_SPEED);
      } else {
        schedule(() => setPhase('pausing'), PAUSE_AFTER);
      }
    } else if (phase === 'pausing') {
      schedule(() => setPhase('deleting'), 0);
    } else if (phase === 'deleting') {
      if (displayed.length > 0) {
        schedule(() => setDisplayed(prev => prev.slice(0, -1)), DELETE_SPEED);
      } else {
        schedule(() => setPhase('waiting'), PAUSE_BEFORE);
      }
    } else if (phase === 'waiting') {
      schedule(() => setPhase('typing'), 0);
    }

    return () => clearTimeout(timeoutRef.current);
  }, [displayed, phase]);
  // ────────────────────────────────────────────────────

  return (
    <>
      {/* Hero Section */}
      <section className="section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: 140, justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <CursorGrid
            cellSize={55}
            color="#8b5cf6"
            radius={180}
            falloff="smooth"
            holdTime={350}
            fadeDuration={600}
            lineWidth={1}
            maxOpacity={0.7}
            fillOpacity={0.08}
            gridOpacity={0.02}
            cellRadius={6}
            clickPulse={true}
            pulseSpeed={800}
          />
        </div>
        <div className="hero-bg" style={{ zIndex: 1 }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 2, maxWidth: 800, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className="badge badge-cyan" style={{ marginBottom: 24, fontSize: 13, padding: '8px 16px' }}><Sparkles size={14} /> Top Online LMS in Pakistan</div>
          
          <div style={{ position: 'relative', width: '100%', maxWidth: '800px', height: '130px', margin: '0 auto 20px' }}>
            <TextPressure
              text="ACADEMIC HUB"
              flex={true}
              alpha={true}
              stroke={false}
              width={true}
              weight={true}
              italic={true}
              textColor="#ffffff"
              minFontSize={36}
              flexFactor={0.70}
            />
          </div>

          <h1 className="heading-xl">Your Gateway to <br />
            <span className="gradient-text-animated typewriter-text">{displayed}</span>
            <span className="typewriter-cursor">|</span>
          </h1>
          <p className="text-lead" style={{ margin: '0 auto 32px', maxWidth: 640 }}>Master your subjects with premium live classes, recorded lectures, and comprehensive notes. Join thousands of students scoring top grades across Pakistan.</p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
            <a href="#enroll" className="btn btn-primary" style={{ padding: '16px 36px', fontSize: 18 }}>Start Learning <ArrowRight size={20} /></a>
            <Link to="/courses" className="btn btn-secondary" style={{ padding: '16px 36px', fontSize: 18 }}><Play size={20} /> View Courses</Link>
          </div>

          <div style={{ display: 'flex', gap: 48, justifyContent: 'center', marginTop: 64, borderTop: '1px solid var(--border)', paddingTop: 32, width: '100%', maxWidth: 600 }}>
            <div><div style={{ fontSize: 32, fontWeight: 900, color: 'var(--cyan)' }}>25k+</div><div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>Active Students</div></div>
            <div><div style={{ fontSize: 32, fontWeight: 900, color: 'var(--blue)' }}>120+</div><div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>Expert Teachers</div></div>
            <div><div style={{ fontSize: 32, fontWeight: 900, color: 'var(--purple)' }}>4.9/5</div><div style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 }}>Average Rating</div></div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="section" id="enroll">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 60, maxWidth: 600, margin: '0 auto 60px' }}>
            <h2 className="heading-lg">Featured <span className="gradient-text">Programs</span></h2>
            <p className="text-lead" style={{ fontSize: 16 }}>Browse our most popular courses for FBISE, Punjab Board, and A/O Levels.</p>
          </div>

          <div className="grid-3">
            {[
              { t: '10th Grade Full Syllabus (FBISE)', i: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800', s: 'Science Group', r: 4.8 },
              { t: 'FSc Pre-Medical Part 1', i: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800', s: 'Medical', r: 4.9 },
              { t: 'O-Level Mathematics (D)', i: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=800', s: 'Cambridge', r: 4.7 }
            ].map((c, i) => (
              <BorderGlow
                key={i}
                className="course-card"
                edgeSensitivity={30}
                glowColor="190 90 60"
                backgroundColor="rgba(255, 255, 255, 0.04)"
                borderRadius={20}
                glowRadius={40}
                glowIntensity={1.0}
                coneSpread={25}
                animated={true}
                colors={['#00d4ff', '#1e6fff', '#7c3aed']}
                style={{ overflow: 'visible' }}
              >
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
                  <button className="btn btn-primary" style={{ width: '100%' }}>Enroll Now</button>
                </div>
              </BorderGlow>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/courses" className="btn btn-outline" style={{ padding: '12px 32px' }}>Explore All Courses</Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section" id="about" style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div>
              <h2 className="heading-lg">Why Study with <span className="gradient-text">AcademicHub?</span></h2>
              <p className="text-lead">We understand the challenges students face in Pakistan. Power outages, internet issues, and lack of quality resources. We've built our platform to overcome these barriers.</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {[
                  { t: 'Live & Recorded Lectures', d: 'Never miss a class. All live sessions are recorded and available 24/7.', i: <Play size={24} color="var(--cyan)" /> },
                  { t: 'Smart AI Assistant', d: 'Stuck on a problem? Ask our AI tutor anytime for instant explanations.', i: <Sparkles size={24} color="var(--purple)" /> },
                  { t: 'Comprehensive Testing System', d: 'Mock exams, MCQs, and detailed feedback to prepare you for boards.', i: <CheckCircle size={24} color="var(--green)" /> }
                ].map((f, i) => (
                  <div key={i} style={{ display: 'flex', gap: 20 }}>
                    <div style={{ width: 64, height: 64, borderRadius: 16, background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{f.i}</div>
                    <div><h4 style={{ fontSize: 18, marginBottom: 8 }}>{f.t}</h4><p style={{ color: 'var(--text-secondary)', fontSize: 15, lineHeight: 1.5 }}>{f.d}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
              <img src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800" style={{ width: '100%', borderRadius: 24, marginTop: 40 }} alt="Study 1" />
              <img src="https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&q=80&w=800" style={{ width: '100%', borderRadius: 24 }} alt="Study 2" />
            </div>
          </div>
        </div>
      </section>

      {/* Floating AI Chatbot Demo */}
      <div className="chatbot-fab" onClick={() => setChatOpen(!chatOpen)}>
        {chatOpen ? <span style={{ fontSize: 28, fontWeight: 900 }}>×</span> : <MessageSquare size={28} />}
      </div>

      {chatOpen && (
        <div className="glass-card" style={{ position: 'fixed', bottom: 120, right: 40, width: 360, zIndex: 100, padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', height: 450, boxShadow: '0 20px 50px rgba(0,0,0,0.8)' }}>
          <div style={{ background: 'linear-gradient(135deg, var(--purple), var(--cyan))', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Sparkles size={20} color="var(--purple)" /></div>
            <div><div style={{ fontWeight: 800, fontSize: 16, color: '#fff' }}>AcademicHub AI</div><div style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>Online • Ask anything!</div></div>
          </div>
          <div style={{ flex: 1, padding: 20, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ alignSelf: 'flex-start', background: 'rgba(255,255,255,0.05)', padding: '12px 16px', borderRadius: '0 16px 16px 16px', fontSize: 14 }}>Hi! I'm your AI assistant. How can I help you with your studies or course selection today?</div>
          </div>
          <div style={{ padding: 16, borderTop: '1px solid var(--border)', background: 'var(--bg-secondary)' }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <input type="text" placeholder="Type a message..." style={{ flex: 1, background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 99, padding: '10px 16px', color: '#fff', outline: 'none' }} />
              <button className="btn btn-primary btn-icon" style={{ borderRadius: '50%', width: 40, height: 40, padding: 0, flexShrink: 0 }}><ArrowRight size={18} /></button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
