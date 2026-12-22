import { Link } from 'react-router-dom'
import { FaLinkedinIn, FaPhone, FaEnvelope } from 'react-icons/fa'
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  LINKEDIN_URL,
  LOGO_HEIGHT,
  LOGO_PATH,
  LOGO_WIDTH,
  SITE_NAME,
} from '../constants/seo.js'

const YEAR = 2026

const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Agronomic Services', to: '/agronomic-services' },
  { label: 'Research & Development', to: '/research' },
  { label: 'Photography', to: '/photography' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">

        {/* Brand */}
        <div className="footer__brand" data-reveal style={{ '--reveal-delay': '0ms', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Link to="/" aria-label={`${SITE_NAME} Home`}>
            <img
              src={LOGO_PATH}
              alt={SITE_NAME}
              width={LOGO_WIDTH}
              height={LOGO_HEIGHT}
              loading="lazy"
              decoding="async"
              style={{ height: '72px', width: 'auto', display: 'block', marginBottom: '1rem' }}
            />
          </Link>
          <p>
            Practical, science-based agronomic consulting and agricultural
            research for production agriculture across the Desert Southwest.
          </p>
        </div>

        {/* Navigation */}
        <nav className="footer__nav" aria-label="Footer" data-reveal style={{ '--reveal-delay': '90ms' }}>
          <p className="footer__heading">Explore</p>
          <ul>
            {NAV.map((n) => (
              <li key={n.label}><Link to={n.to}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div className="footer__contact" data-reveal style={{ '--reveal-delay': '180ms' }}>
          <p className="footer__heading">Contact</p>

          <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 0.5rem' }}>
            <FaPhone style={{ color: 'var(--harvest)', flexShrink: 0 }} aria-hidden="true" />
            <a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE_DISPLAY}</a>
          </p>

          <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 0.5rem' }}>
            <FaEnvelope style={{ color: 'var(--harvest)', flexShrink: 0 }} aria-hidden="true" />
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>

          <div className="footer__social" style={{ marginTop: '1.4rem' }}>
            <a href={LINKEDIN_URL} aria-label="Moore Ag Logistics LLC on LinkedIn" title="LinkedIn" target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn aria-hidden="true" />
            </a>
          </div>
        </div>

      </div>

      <div className="footer__bar">
        <div className="container footer__bar-inner">
          <span>© {YEAR} {SITE_NAME}. All rights reserved.</span>
          <span className="footer__legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-of-use">Terms of Use</Link>
          </span>
        </div>
      </div>
    </footer>
  )
}
