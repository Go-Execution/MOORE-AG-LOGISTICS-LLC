import { useState, useEffect } from 'react'

const LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Agronomic Services', href: '#services' },
  { label: 'Research & Development', href: '#services' },
  { label: 'Photography', href: '#photography' },
  { label: 'About', href: '#philosophy' },
  { label: 'Contact', href: '#contact' },
]

/*
 * Persistent primary navigation.
 * Per Master Plan §5: visible on every page INCLUDING during the flagship
 * documentary. Starts transparent over the film, gains a solid ground once
 * the visitor scrolls past the hero.
 */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="nav__inner container">
        <a href="#top" className="nav__brand" onClick={close}>
          {/* TODO: replace with approved MOORE AG LOGISTICS LLC logo (§7.2) */}
          <span className="nav__mark" aria-hidden="true">M</span>
          <span className="nav__name">
            MOORE <em>AG</em> LOGISTICS <span className="nav__llc">LLC</span>
          </span>
        </a>

        <nav className={`nav__links ${open ? 'is-open' : ''}`} aria-label="Primary">
          {LINKS.map((l) => (
            <a key={l.label} href={l.href} onClick={close}>
              {l.label}
            </a>
          ))}
          <a href="#contact" className="nav__cta" onClick={close}>
            Get in touch
          </a>
        </nav>

        <button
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
