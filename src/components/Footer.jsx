import { Link } from 'react-router-dom'
import { FaLinkedinIn, FaPhone, FaEnvelope } from 'react-icons/fa'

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
            <a href="tel:+19284465642">(928) 446-5642</a>
          </p>

          <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 0.5rem' }}>
            <FaEnvelope style={{ color: 'var(--harvest)', flexShrink: 0 }} />
            <a href="mailto:mmoore@mooreaglogistics.com">mmoore@mooreaglogistics.com</a>
          </p>

          <div className="footer__social" style={{ marginTop: '1.4rem' }}>
            <a href="https://www.linkedin.com/company/moore-ag-logistics-llc/" aria-label="LinkedIn" title="LinkedIn" target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

      </div>

      <div className="footer__bar">
        <div className="container footer__bar-inner">
          <span>© {YEAR} MOORE AG LOGISTICS LLC. All rights reserved.</span>
          <span className="footer__legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-of-use">Terms of Use</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}
