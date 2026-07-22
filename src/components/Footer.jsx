/*
 * Section 4.5 — Footer.
 * Consistent across the site: company name, navigation, contact, social,
 * copyright, privacy/legal (§4.5).
 */
const YEAR = new Date().getFullYear()

const NAV = ['Home', 'Agronomic Services', 'Research & Development', 'Photography', 'About', 'Contact']

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand" data-reveal style={{ '--reveal-delay': '0ms' }}>
          <span className="footer__name">MOORE AG LOGISTICS LLC</span>
          <p>
            Practical, science-based agronomic consulting and agricultural
            research for production agriculture.
          </p>
        </div>

        <nav className="footer__nav" aria-label="Footer" data-reveal style={{ '--reveal-delay': '90ms' }}>
          <h4>Explore</h4>
          <ul>
            {NAV.map((n) => (
              <li key={n}><a href="#top">{n}</a></li>
            ))}
          </ul>
        </nav>

        <div className="footer__contact" data-reveal style={{ '--reveal-delay': '180ms' }}>
          <h4>Contact</h4>
          {/* TODO: replace placeholder contact details */}
          <p><a href="tel:+10000000000">(000) 000-0000</a></p>
          <p><a href="mailto:info@mooreaglogistics.com">info@mooreaglogistics.com</a></p>
          <div className="footer__social">
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="Instagram">ig</a>
            <a href="#" aria-label="YouTube">yt</a>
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
