import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router';

const links = [['HOME', '/'], ['ABOUT', '/about'], ['PROJECTS', '/projects'], ['SERVICES', '/services'], ['NEWS', '/news'], ['CONTACT', '/contact']];

function SocialLinks({ dark = false }) {
  return <div className={`socials ${dark ? 'socials-dark' : ''}`}>
    <a href="#" aria-label="Facebook">f</a>
    <a href="#" aria-label="Instagram">◎</a>
    <a href="#" aria-label="LinkedIn">in</a>
    <a href="#" aria-label="X">𝕏</a>
  </div>;
}

function Brand() {
  return <Link className="brand" to="/" aria-label="MUUS International home">
    <span className="brand-mark">MUUS<span>.</span></span><small>INTERNATIONAL</small>
  </Link>
}

function Navbar() {
  const [open, setOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const location = useLocation();
  return <header className={`navbar ${location.pathname === '/' ? 'navbar-home' : 'navbar-inner'} ${scrolled ? 'navbar-scrolled' : ''}`}>
    <Brand />
    <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Main navigation">{links.map(([label, path]) =>
      <NavLink key={path} to={path} end={path === '/'} onClick={() => setOpen(false)}>{label}</NavLink>
    )}
      <div className="mobile-social">
        <SocialLinks />
      </div>
    </nav>
    <div className="desktop-social">
      <SocialLinks />
    </div>
    <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /><i />
    </button>
  </header>
}

function Footer() {
  return <footer className="footer">
    <div className="container">
      <div className="footer-grid">
        <div className="footer-about">
          <Brand />
          <p>MUUS INTERNATIONAL is a diversified international business and development company focused on infrastructure, strategic investments, international trade and global partnerships.</p>
          <SocialLinks dark />
        </div>
        <div>
          <h4>QUICK LINKS</h4>{links.map(([l, p]) => <Link className="footer-link" to={p} key={p}>{l}</Link>)}
        </div>
        <div>
          <h4>OUR SECTORS</h4>{['Healthcare Development', 'Infrastructure', 'Real Estate', 'Transportation', 'International Trade', 'Trade Finance'].map(x =>
            <Link className="footer-link" to="/services" key={x}>{x}</Link>)}
        </div>
        <div>
          <h4>CONTACT</h4>
          <p>Accra, Ghana, West Africa</p>
          <a className="footer-link" href="mailto:info@muusgroup.com">info@muusgroup.com</a>
          <a className="footer-link" href="mailto:ceo@muusgroup.com">ceo@muusgroup.com</a>
          <a className="footer-link" href="tel:+233559961480">+233 55 996 1480</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 MUUS INTERNATIONAL SDN BHD LTD. ALL RIGHTS RESERVED. DEVELOPED BY <a href="https://thedarkostudio.com/" className="footer-bottom-a" target="_blank">Darko Studio</a></span>
        <a href="#top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          BACK TO TOP ↑
        </a>
      </div>
    </div>
  </footer>
}

export function SiteLayout({ children }) {
  return <div className="site-shell" id="top">
    <Navbar />
    <main>{children}</main>
    <Footer />
  </div>
}
