import { useRef } from 'react'
import { Link } from 'react-router-dom'
import HeroSlider from '../components/HeroSlider.jsx'
import Philosophy from '../components/Philosophy.jsx'
import CoreServices from '../components/CoreServices.jsx'
import PhotographyTeaser from '../components/PhotographyTeaser.jsx'
import SeoHead from '../components/SeoHead.jsx'
import { ROUTES } from '../constants/seo.js'
import {
  organizationJsonLd,
  videoObjectJsonLd,
  webPageJsonLd,
  websiteJsonLd,
} from '../services/seo/structuredData.js'

const HOME_SCHEMAS = [
  organizationJsonLd(),
  websiteJsonLd(),
  webPageJsonLd({
    path: ROUTES.HOME.path,
    name: ROUTES.HOME.title,
    description: ROUTES.HOME.description,
  }),
  videoObjectJsonLd({
    path: ROUTES.HOME.path,
    name: 'MOORE AG LOGISTICS LLC — Desert Southwest Agronomy & Field Research',
    description:
      'Overview film highlighting practical agronomic consulting, crop management, and field research across Desert Southwest production agriculture.',
    contentUrl: '/videos/hero-section.mp4',
    thumbnailUrl: '/media/mature-lettuce-field-desert-southwest-1400.webp',
    duration: 'PT2M18S',
  }),
]

export default function Home() {
  const afterDoc = useRef(null)

  const skip = () => {
    afterDoc.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main>
      <SeoHead route={ROUTES.HOME} schemas={HOME_SCHEMAS} />
      <HeroSlider
        onSkip={skip}
        videoSrc="/videos/hero-section.mp4"
      />
      <div ref={afterDoc} />
      <Philosophy />
      <CoreServices />
      <PhotographyTeaser />

      <section className="section section-band" aria-labelledby="regional-focus-heading">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow" data-reveal="fade">Desert Southwest Agriculture</p>
            <h2 id="regional-focus-heading" data-reveal>
              How science-based agronomy supports commercial growers
            </h2>
            <p data-reveal style={{ '--reveal-delay': '80ms' }}>
              High-desert and irrigated valley production presents distinct soil chemistry,
              salinity pressure, and tight seasonal planting windows. Moore Ag Logistics LLC
              supports growers, seed partners, and input manufacturers with objective field
              evaluation rather than generic prescriptions.
            </p>
          </div>

          <div className="editorial-grid" style={{ marginTop: '2.5rem' }}>
            <article className="editorial-grid-item" data-reveal>
              <h3 style={{ fontSize: '1.35rem', color: 'var(--harvest)', marginBottom: '0.75rem' }}>
                What crops and systems do we work in?
              </h3>
              <p style={{ color: 'var(--ink-soft)', margin: 0 }}>
                Our field consulting and replicated research trials span commercial vegetable and
                specialty row-crop systems across the Desert Southwest, including head lettuce,
                romaine, baby leaf greens, cantaloupe, watermelon, bell peppers, and celery.
              </p>
            </article>

            <article className="editorial-grid-item" data-reveal style={{ '--reveal-delay': '90ms' }}>
              <h3 style={{ fontSize: '1.35rem', color: 'var(--harvest)', marginBottom: '0.75rem' }}>
                How do consulting and field trials work together?
              </h3>
              <p style={{ color: 'var(--ink-soft)', margin: 0 }}>
                Direct{' '}
                <Link to="/agronomic-services" style={{ textDecoration: 'underline', color: 'var(--ink)' }}>
                  agronomic consulting
                </Link>{' '}
                pairs soil and plant tissue diagnostics with in-season management, while our{' '}
                <Link to="/research" style={{ textDecoration: 'underline', color: 'var(--ink)' }}>
                  research and development trials
                </Link>{' '}
                generate statistically analyzed performance data under real commercial field conditions.
              </p>
            </article>

            <article className="editorial-grid-item" data-reveal style={{ '--reveal-delay': '120ms' }}>
              <h3 style={{ fontSize: '1.35rem', color: 'var(--harvest)', marginBottom: '0.75rem' }}>
                Why do Desert Southwest soils require specialized sampling?
              </h3>
              <p style={{ color: 'var(--ink-soft)', margin: 0 }}>
                Arid production soils often combine high pH, free calcium carbonate, and variable
                irrigation salinity that alter phosphorus availability and root-zone uptake. Combining
                preplant soil analysis with in-season plant tissue testing lets growers adjust fertility
                and leaching strategies before yield or quality is compromised.
              </p>
            </article>

            <article className="editorial-grid-item" data-reveal style={{ '--reveal-delay': '160ms' }}>
              <h3 style={{ fontSize: '1.35rem', color: 'var(--harvest)', marginBottom: '0.75rem' }}>
                Ready to discuss next season or an in-field question?
              </h3>
              <p style={{ color: 'var(--ink-soft)', marginBottom: '1.25rem' }}>
                Learn more{' '}
                <Link to="/about" style={{ textDecoration: 'underline', color: 'var(--ink)' }}>
                  about Moore Ag Logistics LLC
                </Link>{' '}
                or{' '}
                <Link to="/contact" style={{ textDecoration: 'underline', color: 'var(--ink)' }}>
                  contact our team directly
                </Link>{' '}
                at (928) 446-5642 to review your field needs, sampling schedules, or research trial protocols.
              </p>
              <div>
                <Link to="/contact" className="btn btn-solid">
                  Contact Moore Ag Logistics
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  )
}
