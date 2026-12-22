import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LOGO_HEIGHT, LOGO_PATH, LOGO_WIDTH, SITE_NAME } from '../constants/seo.js'

const LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Agronomic Services', to: '/agronomic-services' },
  { label: 'Research & Development', to: '/research' },
  { label: 'Photography', to: '/photography' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

/*
 * Persistent primary navigation.
 * Earthy Editorial Design: solid block from the start.
 */
export default function Nav() {
  const [open, setOpen] = useState(false)

  const close = () => setOpen(false)

  return (
    <header className={`nav ${open ? 'nav--open' : ''}`}>
      <div className="nav__inner container">
        <Link to="/" className="nav__brand" onClick={close} aria-label={`${SITE_NAME} Home`}>
          <img
            src={LOGO_PATH}
            alt={`${SITE_NAME} Logo`}
            width={LOGO_WIDTH}
            height={LOGO_HEIGHT}
            style={{ height: '62px', width: 'auto', marginRight: '10px' }}
          />
        </Link>

        <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Primary">
          {LINKS.map((l) => (
            <Link key={l.label} to={l.to} onClick={close} style={{ color: 'var(--harvest)', fontWeight: 'bold' }}>
              {l.label}
            </Link>
          ))}
          <Link to="/contact" className="nav__cta" onClick={close}>
            Get in touch
          </Link>
        </nav>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}
