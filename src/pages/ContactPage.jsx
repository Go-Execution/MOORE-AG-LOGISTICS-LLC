import { Link } from 'react-router-dom'
import { KineticTextReveal } from '../components/ui/KineticTextReveal'
import Contact from '../components/Contact.jsx'
import SeoHead from '../components/SeoHead.jsx'
import { ROUTES } from '../constants/seo.js'
import {
  breadcrumbListJsonLd,
  webPageJsonLd,
} from '../services/seo/structuredData.js'

const BREADCRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'Contact', path: '/contact' },
]

const SCHEMAS = [
  webPageJsonLd({
    path: ROUTES.CONTACT.path,
    name: ROUTES.CONTACT.title,
    description: ROUTES.CONTACT.description,
    type: 'ContactPage',
    breadcrumbItems: BREADCRUMBS,
  }),
  breadcrumbListJsonLd(ROUTES.CONTACT.path, BREADCRUMBS),
]

export default function ContactPage() {
  return (
    <main className="page" style={{ paddingTop: '120px' }}>
      <SeoHead route={ROUTES.CONTACT} schemas={SCHEMAS} />

      <div className="container">
        <p className="eyebrow">Contact</p>
        <h1 className="mega-title">
          <KineticTextReveal
            text="Get in touch"
            splitBy="lines"
            direction="right"
            stagger={0.14}
            distance={22}
            immediate
          />
        </h1>
      </div>

      <Contact />

      <section className="section section-band" aria-labelledby="inquiry-scope-heading">
        <div className="container">
          <div className="section-head">
            <h2 id="inquiry-scope-heading" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', marginTop: 0 }}>
              How We Can Assist Your Operation
            </h2>
            <p>
              When calling or emailing, feel free to share your crop type, target acreage or trial objectives, and location within the Desert Southwest. Explore{' '}
              <Link to="/agronomic-services" style={{ textDecoration: 'underline', color: 'var(--ink)' }}>
                Agronomic Services
              </Link>{' '}
              or{' '}
              <Link to="/research" style={{ textDecoration: 'underline', color: 'var(--ink)' }}>
                Research &amp; Development
              </Link>{' '}
              for full scope details.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
