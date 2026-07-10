import { Link } from 'react-router-dom';

import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            Blogeroo
          </Link>
          <p className="footer-tagline">The Heart of the Internet</p>
        </div>

        <div className="footer-about">
          <h4>About Blogeroo</h4>
          <p>
            Blogeroo is a home for writers and readers -- a simple, friendly place to publish
            your thoughts, tell your stories, and find something worth reading. No noise, no
            algorithms deciding what you see next. Just people writing for people.
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li>
              <Link to="/about-us">About Us</Link>
            </li>
            <li>
              <Link to="/contact-us">Contact Us</Link>
            </li>
            <li>
              <Link to="/privacy-policy">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/terms-of-service">Terms of Service</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Blogeroo. All rights reserved.</span>
      </div>
    </footer>
  );
}
