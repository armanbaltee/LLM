import { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import GooeyNav from './components/GooeyNav';
import Footer from './components/Footer';
import ScrollVideoBackground from './components/ScrollVideoBackground';
import Home from './pages/Home';
import CourseLibrary from './pages/CourseLibrary';
import Notes from './pages/Notes';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Courses', href: '/courses' },
  { label: 'Notes', href: '/notes' },
  { label: 'About Us', href: '/#about' }
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const element = document.querySelector(location.hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location.pathname, location.hash]);

  return (
    <>
      {/* Fixed full-page animated background (scrubs with scroll) */}
      <ScrollVideoBackground />

      {/* All page content sits above the canvas */}
      <div className="page-content">
        <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
          <div className="container nav-container">
            <Link to="/" className="nav-logo" style={{ display: 'flex', alignItems: 'center' }}>
              <img src="/logo-transparent.svg" alt="Academic Hub Logo" style={{ height: '36px', display: 'block' }} />
            </Link>

            <GooeyNav 
              items={navItems}
              particleCount={12}
              particleDistances={[75, 10]}
              particleR={80}
              animationTime={500}
              timeVariance={250}
              colors={[1, 2, 3, 1, 2, 3, 4]}
            />

            <div style={{ display: 'flex', gap: 12 }}>
              <a href="http://student.academichubpk.com" className="btn btn-outline" style={{ padding: '10px 24px' }}>Login</a>
              <a href="#enroll" className="btn btn-primary" style={{ padding: '10px 24px' }}>Enroll Now</a>
            </div>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<CourseLibrary />} />
          <Route path="/notes" element={<Notes />} />
        </Routes>
        <Footer />
      </div>
    </>
  );
}
