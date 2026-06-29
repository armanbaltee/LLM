import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <Link to="/" className="nav-logo">
          <div className="logo-icon"><GraduationCap size={24} /></div>
          <div className="logo-text">AcademicHub</div>
        </Link>
        <div className="nav-links">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
          <Link to="/courses" className={`nav-link ${location.pathname === '/courses' ? 'active' : ''}`}>Course Library</Link>
          <Link to="/notes" className={`nav-link ${location.pathname === '/notes' ? 'active' : ''}`}>Study Notes</Link>
          <a href="#about" className="nav-link">About Us</a>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <a href="http://student.academichubpk.com" className="btn btn-outline" style={{ padding: '10px 24px' }}>Login</a>
          <a href="#enroll" className="btn btn-primary" style={{ padding: '10px 24px' }}>Enroll Now</a>
        </div>
      </div>
    </nav>
  );
}
