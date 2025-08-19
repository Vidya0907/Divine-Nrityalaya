import React from "react";
import "../Styles/Footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <div className="footer-section">
      <div className="footer-container">
        {/* Column 1: Brand Info */}
        <div className="footer-column">
          <p className="ft-title">
            Divine <span className="ft-sign">Nrityalaya</span>
          </p>
          <p className="ft-description">
            Divine Nrityalaya is dedicated to preserving and promoting the beauty of Indian classical dance. 
            Through expert guidance and devotion to the art, we nurture passionate dancers in an environment 
            of discipline, grace, and creativity.
          </p>
        </div>

        {/* Column 2: Classes */}
        <div className="footer-column">
          <p className="ft-list-title">Classes</p>
          <ul className="ft-list-items">
            <li><Link to="/bharatanatyam">Bharatanatyam</Link></li>
            <li><Link to="/kuchipudi">Kuchipudi</Link></li>
            <li><Link to="/semi_classical">Semi-Classical</Link></li>
            <li><Link to="/workshops">Workshops</Link></li>
          </ul>
        </div>

        {/* Column 3: Quick Links */}
        <div className="footer-column">
          <p className="ft-list-title">Quick Links</p>
          <ul className="ft-list-items">
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/testimonials">Testimonials</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Column 4: Contact */}
        <div className="footer-column">
          <p className="ft-list-title">Contact</p>
          <ul className="ft-list-items">
            <li>divinenrityalaya@gmail.com</li>
            <li>+91 98765 43210</li>
            <li>Mandya, Karnataka, India</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="ft-bottom">
        <p>© 2025 Divine Nrityalaya. All rights reserved.</p>
      </div>
    </div>
  );
}

export default Footer;
