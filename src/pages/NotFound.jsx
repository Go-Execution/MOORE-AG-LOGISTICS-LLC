import { Link } from 'react-router-dom'
import SeoHead from '../components/SeoHead.jsx'
import { ROUTES } from '../constants/seo.js'

export default function NotFound() {
  return (
    <main className="page" style={{ paddingTop: '140px', paddingBottom: '80px' }}>
      <SeoHead route={ROUTES.NOT_FOUND} />
      <div className="container">
        <p className="eyebrow">404</p>
        <h1 className="mega-title">Page Not Found</h1>
        <div className="editorial-panel">
          <p className="editorial-lead">
            The page you requested could not be found or has moved.
          </p>
          <p style={{ color: 'var(--ink-soft)', marginBottom: '1.75rem' }}>
            Explore our core pages below to learn about Moore Ag Logistics LLC agronomic consulting and agricultural research services.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
            <Link to="/" className="btn btn-solid">Return Home</Link>
            <Link to="/agronomic-services" className="btn btn-outline">Agronomic Services</Link>
            <Link to="/research" className="btn btn-outline">Research &amp; Development</Link>
            <Link to="/contact" className="btn btn-outline">Contact</Link>
          </div>
        </div>
      </div>
    </main>
  )
}
