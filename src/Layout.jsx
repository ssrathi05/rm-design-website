import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import logo from './assets/rmlogo.jpeg';
import './App.css';

const PHONE = '412-209-5147';
const PHONE_HREF = 'tel:+14122095147';

const NAV_LINKS = [
  { hash: '#about', label: 'About' },
  { hash: '#services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { hash: '#faq', label: 'FAQ' },
];

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  const closeMenu = () => setMenuOpen(false);

  const navSolid = !isHome || scrolled;

  const navLink = (link) => {
    if (link.to) {
      return (
        <Link to={link.to} onClick={closeMenu}>
          {link.label}
        </Link>
      );
    }
    return isHome ? (
      <a href={link.hash} onClick={closeMenu}>
        {link.label}
      </a>
    ) : (
      <Link to={{ pathname: '/', hash: link.hash }} onClick={closeMenu}>
        {link.label}
      </Link>
    );
  };

  return (
    <div className="website">
      <header className={`site-header${navSolid ? ' is-scrolled' : ' is-transparent'}`}>
        <div className="container header-inner">
          <Link
            to="/"
            className="brand-link"
            onClick={closeMenu}
          >
            <img src={logo} alt="" className="brand-logo" />
            <span className="brand-name">RM Designs</span>
          </Link>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={`site-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main">
            {NAV_LINKS.map((link) => (
              <span key={link.label}>{navLink(link)}</span>
            ))}
            {isHome ? (
              <a href="#contact" className="btn btn-nav-book" onClick={closeMenu}>
                Book Now
              </a>
            ) : (
              <Link to={{ pathname: '/', hash: '#contact' }} className="btn btn-nav-book" onClick={closeMenu}>
                Book Now
              </Link>
            )}
          </nav>
        </div>
      </header>

      <Outlet />

      <footer className="site-footer-ref">
        <div className="container footer-ref-inner">
          <div className="footer-ref-stats">
            <a href={PHONE_HREF} className="footer-stat">
              <span className="footer-stat-icon" aria-hidden="true">
                ☎
              </span>
              <span>{PHONE}</span>
            </a>
            <div className="footer-stat">
              <span className="footer-stat-icon" aria-hidden="true">
                ◷
              </span>
              <span>24 Hours 7 Days</span>
            </div>
            <div className="footer-stat">
              <span className="footer-stat-icon" aria-hidden="true">
                📍
              </span>
              <span>Pittsburgh PA</span>
            </div>
            <div className="footer-stat">
              <span className="footer-stat-icon" aria-hidden="true">
                ♀
              </span>
              <span>Women-Owned</span>
            </div>
          </div>

          <a href={PHONE_HREF} className="btn btn-primary btn-footer-cta">
            Call Now — {PHONE}
          </a>

          <div className="footer-ref-bottom">
            <p className="footer-ref-tagline">Every moment deserves to be beautiful ✨</p>
            <p className="footer-copy">
              © {new Date().getFullYear()} RM Designs LLC — Pittsburgh PA | {PHONE}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
