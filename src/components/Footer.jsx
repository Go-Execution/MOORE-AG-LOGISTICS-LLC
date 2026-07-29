import { Link } from 'react-router-dom'
import { FaLinkedinIn, FaInstagram, FaYoutube, FaPhone, FaEnvelope } from 'react-icons/fa'

const YEAR = new Date().getFullYear()

const NAV = [
  { label: 'Home',                  to: '/' },
  { label: 'Agronomic Services',    to: '/agronomic-services' },
  { label: 'Research & Development',to: '/research' },
  { label: 'Photography',           to: '/photography' },
  { label: 'About',                 to: '/about' },
  { label: 'Contact',               to: '/contact' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">

        {/* Brand */}
        <div className="footer__brand" data-reveal style={{ '--reveal-delay': '0ms', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Link to="/">
            <img
              src="/logo/logo.png"
              alt="MOORE AG LOGISTICS LLC"
              style={{ height: '72px', display: 'block', marginBottom: '1rem' }}
            />
          </Link>
          <p>
            Practical, science-based agronomic consulting and agricultural
            research for production agriculture.
          </p>
        </div>

        {/* Navigation */}
        <nav className="footer__nav" aria-label="Footer" data-reveal style={{ '--reveal-delay': '90ms' }}>
          <h4>Explore</h4>
          <ul>
            {NAV.map((n) => (
              <li key={n.label}><Link to={n.to}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div className="footer__contact" data-reveal style={{ '--reveal-delay': '180ms' }}>
          <h4>Contact</h4>

          <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 0.5rem' }}>
            <FaPhone style={{ color: 'var(--harvest)', flexShrink: 0 }} />
            <a href="tel:+10000000000">(000) 000-0000</a>
          </p>

          <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 0.5rem' }}>
            <FaEnvelope style={{ color: 'var(--harvest)', flexShrink: 0 }} />
            <a href="mailto:info@mooreaglogistics.com">info@mooreaglogistics.com</a>
          </p>

          <div className="footer__social" style={{ marginTop: '1.4rem' }}>
            <a href="#" aria-label="LinkedIn" title="LinkedIn">
              <FaLinkedinIn />
            </a>
            <a href="#" aria-label="Instagram" title="Instagram">
              <FaInstagram />
            </a>
            <a href="#" aria-label="YouTube" title="YouTube">
              <FaYoutube />
            </a>
          </div>
        </div>

      </div>

      <div className="footer__bar">
        <div className="container footer__bar-inner">
          <span>© {YEAR} MOORE AG LOGISTICS LLC. All rights reserved.</span>
          <span className="footer__legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
