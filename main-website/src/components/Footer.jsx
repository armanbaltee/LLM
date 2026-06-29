import { GraduationCap, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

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
              <div className="icon-btn" style={{ width: 36, height: 36 }}><Facebook size={16} /></div>
              <div className="icon-btn" style={{ width: 36, height: 36 }}><Twitter size={16} /></div>
              <div className="icon-btn" style={{ width: 36, height: 36 }}><Instagram size={16} /></div>
              <div className="icon-btn" style={{ width: 36, height: 36 }}><Youtube size={16} /></div>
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
