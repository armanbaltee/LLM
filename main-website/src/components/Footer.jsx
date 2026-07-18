import { GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

const FacebookIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);
const TwitterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
);
const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
);
const YoutubeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
);

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div className="logo-icon" style={{ width: 36, height: 36, fontSize: 16 }}><GraduationCap size={20} /></div>
              <div className="logo-text" style={{ fontSize: 18 }}>AcademicHub</div>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.6, marginBottom: 24, maxWidth: 300 }}>
              Your Gateway to Academic Excellence. Providing premium online education and resources for students across Pakistan.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              <div className="icon-btn" style={{ width: 36, height: 36 }}><FacebookIcon /></div>
              <div className="icon-btn" style={{ width: 36, height: 36 }}><TwitterIcon /></div>
              <div className="icon-btn" style={{ width: 36, height: 36 }}><InstagramIcon /></div>
              <div className="icon-btn" style={{ width: 36, height: 36 }}><YoutubeIcon /></div>
            </div>
          </div>
          <div>
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/courses">Course Library</Link></li>
              <li><Link to="/notes">Free PDF Notes</Link></li>
              <li><a href="#about">About Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="footer-heading">Portals</h4>
            <ul className="footer-links">
              <li><a href="http://student.academichubpk.com">Student Portal</a></li>
              <li><a href="http://teacher.academichubpk.com">Teacher Portal</a></li>
              <li><a href="http://school.academichubpk.com">School Admin</a></li>
            </ul>
          </div>
          <div>
            <h4 className="footer-heading">Contact Us</h4>
            <ul className="footer-links">
              <li><a href="mailto:support@academichub.pk">support@academichub.pk</a></li>
              <li><a href="tel:+923000000000">+92-300-0000000</a></li>
              <li><a href="#">F-8 Markaz, Islamabad, Pakistan</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div>&copy; {new Date().getFullYear()} AcademicHub. All rights reserved.</div>
          <div style={{ display: 'flex', gap: 24 }}>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy Policy</a>
            <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
