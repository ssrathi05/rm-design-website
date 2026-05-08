import { Link, Outlet } from 'react-router-dom';
import logo from './assets/rmlogo.jpeg';
import './App.css';

export function Layout() {
  return (
    <div className="website">
      <header className="navbar">
        <Link to="/" className="logo-area">
          <img src={logo} alt="RM Designs logo" className="logo-image" />
          <div className="logo-text">
            <span className="brand-name">RM Designs</span>
            <span className="brand-subtitle">Event Decorator</span>
          </div>
        </Link>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to={{ pathname: '/', hash: '#services' }}>Services</Link>
          <Link to={{ pathname: '/', hash: '#about' }}>About</Link>
          <Link to={{ pathname: '/', hash: '#process' }}>Process</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to={{ pathname: '/', hash: '#coverage' }}>Coverage</Link>
          <Link to={{ pathname: '/', hash: '#contact' }} className="book-link">
            Book Now
          </Link>
        </nav>
      </header>

      <Outlet />

      <footer className="site-footer">
        <section
          id="contact"
          className="footer-cta"
          aria-labelledby="footer-cta-heading"
        >
          <p className="eyebrow">Start Planning Today</p>
          <h2 id="footer-cta-heading">Ready to Make Your Event Unforgettable?</h2>
          <p className="footer-cta-text">
            Book a free consultation and receive a custom design mockup. We respond within
            24 hours.
          </p>
          <div className="footer-cta-actions">
            <a
              className="primary-button"
              href="mailto:hello@rmdesignspgh.com?subject=Free%20consultation%20request"
            >
              Book Free Consultation
            </a>
            <a className="footer-phone-link" href="tel:+14122095147">
              412-209-5147
            </a>
          </div>
        </section>

        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="footer-logo-area">
              <img
                src={logo}
                alt=""
                className="footer-logo"
                width={56}
                height={56}
                decoding="async"
              />
              <span className="footer-brand-name">RM Designs</span>
            </Link>
            <p className="footer-tagline">
              Elegant organic balloon décor for life&apos;s most cherished moments. Based in
              Pittsburgh, PA — serving the greater Pittsburgh area with custom balloon
              garlands, arches, and more.
            </p>
            <div className="footer-social">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                IG
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                FB
              </a>
            </div>
          </div>

          <nav className="footer-col" aria-label="Footer navigation">
            <h3 className="footer-col-title">Navigation</h3>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to={{ pathname: '/', hash: '#services' }}>Services</Link>
              </li>
              <li>
                <Link to="/gallery">Gallery</Link>
              </li>
              <li>
                <Link to={{ pathname: '/', hash: '#about' }}>About</Link>
              </li>
              <li>
                <Link to={{ pathname: '/', hash: '#process' }}>Process</Link>
              </li>
              <li>
                <Link to={{ pathname: '/', hash: '#coverage' }}>Coverage</Link>
              </li>
              <li>
                <Link to={{ pathname: '/', hash: '#contact' }}>Contact</Link>
              </li>
            </ul>
          </nav>

          <nav className="footer-col" aria-label="Services">
            <h3 className="footer-col-title">Services</h3>
            <ul className="footer-links">
              <li>
                <Link to={{ pathname: '/', hash: '#services' }}>Balloon Garlands</Link>
              </li>
              <li>
                <Link to={{ pathname: '/', hash: '#services' }}>Balloon Arches</Link>
              </li>
              <li>
                <Link to={{ pathname: '/', hash: '#services' }}>Arch &amp; Backdrop</Link>
              </li>
              <li>
                <Link to={{ pathname: '/', hash: '#services' }}>Centrepieces</Link>
              </li>
              <li>
                <Link to={{ pathname: '/', hash: '#services' }}>South Asian Decor</Link>
              </li>
              <li>
                <Link to={{ pathname: '/', hash: '#services' }}>Full Event Styling</Link>
              </li>
            </ul>
          </nav>

          <div className="footer-col">
            <h3 className="footer-col-title">Contact</h3>
            <ul className="footer-contact-list">
              <li>
                <a href="tel:+14122095147">412-209-5147</a>
              </li>
              <li>
                <a href="mailto:hello@rmdesignspgh.com">hello@rmdesignspgh.com</a>
              </li>
              <li>Pittsburgh, PA</li>
              <li>
                <span className="footer-hours-label">Monday – Friday:</span> 9:00 AM – 7:00 PM
              </li>
              <li>
                <span className="footer-hours-label">Saturday – Sunday:</span> 10:00 AM – 6:00
                PM
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} RM Designs. All rights reserved.
          </p>
          <a className="footer-legal-link" href="#">
            Privacy Policy
          </a>
        </div>
      </footer>
    </div>
  );
}
