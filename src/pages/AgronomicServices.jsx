import { Link } from 'react-router-dom'
import { KineticTextReveal } from '../components/ui/KineticTextReveal'
import SeoHead from '../components/SeoHead.jsx'
import { ROUTES } from '../constants/seo.js'
import {
  breadcrumbListJsonLd,
  serviceJsonLd,
  videoObjectJsonLd,
  webPageJsonLd,
} from '../services/seo/structuredData.js'

const BREADCRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'Agronomic Services', path: '/agronomic-services' },
]

const SCHEMAS = [
  webPageJsonLd({
    path: ROUTES.AGRONOMIC_SERVICES.path,
    name: ROUTES.AGRONOMIC_SERVICES.title,
    description: ROUTES.AGRONOMIC_SERVICES.description,
    breadcrumbItems: BREADCRUMBS,
  }),
  breadcrumbListJsonLd(ROUTES.AGRONOMIC_SERVICES.path, BREADCRUMBS),
  serviceJsonLd({
    path: ROUTES.AGRONOMIC_SERVICES.path,
    name: 'Agronomic Consulting Services',
    serviceType: 'Agronomic Consulting',
    description: ROUTES.AGRONOMIC_SERVICES.description,
    offerings: [
      'Soil & Plant Tissue Sampling, Testing & Interpretation',
      'Soil Fertility & Nutrient Management',
      'Routine In-Season Nutritional Monitoring',
      'Irrigation & Salinity Management',
      'Crop Production Consulting',
      'Crop Injury Diagnostics & Remediation',
      'Independent Product Evaluation & Technical Consulting',
    ],
  }),
  videoObjectJsonLd({
    path: ROUTES.AGRONOMIC_SERVICES.path,
    name: 'Agronomic Services — Moore Ag Logistics LLC',
    description:
      'Introduction to soil fertility, plant tissue testing, salinity management, and crop diagnostics across Desert Southwest commercial agriculture.',
    contentUrl: '/videos/Agronomic Services.mp4',
    thumbnailUrl: '/media/cantaloupe-field-rows-1400.webp',
    duration: 'PT1M1S',
  }),
]

export default function AgronomicServices() {
  return (
    <main className="page" style={{ paddingTop: '120px' }}>
      <SeoHead route={ROUTES.AGRONOMIC_SERVICES} schemas={SCHEMAS} />

      <div className="container" style={{ position: 'relative' }}>
        <p className="eyebrow">Services</p>
        <h1 className="mega-title">
          <KineticTextReveal
            text={"Agronomic\nServices"}
            splitBy="lines"
            direction="right"
            stagger={0.14}
            distance={22}
            immediate
          />
        </h1>

        <div style={{ position: 'fixed', top: '100px', right: '1.5rem', zIndex: 9999 }}>
          <a
            href="/videos/Agronomic Services.mp4"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Play Agronomic Services overview video"
            className="btn btn-ghost"
            style={{
              color: 'white',
              border: 'none',
              padding: '0.5rem 1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'var(--harvest)',
              cursor: 'pointer',
              textDecoration: 'none',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
            Play Video
          </a>
        </div>
      </div>

      <section className="section" style={{ paddingTop: '0' }}>
        <div className="container">

          <div className="editorial-panel">
            <p className="editorial-lead">
              Practical field experience combined with scientific analysis to deliver customized solutions for soil fertility, plant nutrition, crop health, and crop diagnostics.
            </p>
            <p style={{ color: 'var(--ink-soft)' }}>
              Moore Ag Logistics LLC partners directly with commercial growers across the Desert Southwest to build resilient, data-driven agronomic programs. From preplant soil sampling and salinity assessment to in-season plant tissue monitoring and crop injury diagnostics, every recommendation balances laboratory data with real-world field conditions.
            </p>
          </div>

          <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.25rem)', marginBottom: '1.5rem', textTransform: 'uppercase' }}>
            Core Agronomic Consulting Disciplines
          </h2>

          <div className="editorial-grid" style={{ marginTop: '0' }}>
            <article className="editorial-grid-item">
              <h3 style={{ fontSize: '1.4rem', color: 'var(--harvest)', marginBottom: '0.8rem' }}>
                Soil &amp; Plant Analysis
              </h3>
              <p style={{ color: 'var(--ink-soft)', marginBottom: '1rem' }}>
                Calcareous, high-pH Desert Southwest soils require careful interpretation beyond standard fertilizer charts. We design representative sampling plans and translate laboratory results into practical nutrient budgets tailored to crop stage and yield goals.
              </p>
              <ul style={{ paddingLeft: '1.2rem', margin: 0, color: 'var(--ink-soft)' }}>
                <li style={{ marginBottom: '0.5rem' }}>Soil &amp; Plant Tissue Sampling, Testing &amp; Interpretation</li>
                <li style={{ marginBottom: '0.5rem' }}>Soil Fertility &amp; Nutrient Management</li>
              </ul>
            </article>

            <article className="editorial-grid-item">
              <h3 style={{ fontSize: '1.4rem', color: 'var(--harvest)', marginBottom: '0.8rem' }}>
                Crop Management
              </h3>
              <p style={{ color: 'var(--ink-soft)', marginBottom: '1rem' }}>
                High-value specialty produce and row crops respond rapidly to shifts in moisture, root-zone salinity, and nutrient availability. Routine field scouting and tissue monitoring keep fertilizer and water inputs aligned with changing crop demand.
              </p>
              <ul style={{ paddingLeft: '1.2rem', margin: 0, color: 'var(--ink-soft)' }}>
                <li style={{ marginBottom: '0.5rem' }}>Routine In-Season Nutritional Monitoring</li>
                <li style={{ marginBottom: '0.5rem' }}>Irrigation &amp; Salinity Management</li>
                <li style={{ marginBottom: '0.5rem' }}>Crop Production Consulting</li>
              </ul>
            </article>

            <article className="editorial-grid-item">
              <h3 style={{ fontSize: '1.4rem', color: 'var(--harvest)', marginBottom: '0.8rem' }}>
                Crop Injury &amp; Diagnostics
              </h3>
              <p style={{ color: 'var(--ink-soft)', marginBottom: '1rem' }}>
                When uneven stands, chlorosis, stunting, or leaf burn appear, separating abiotic stress—such as salt accumulation, irrigation timing, or chemical carry-over—from nutritional deficiencies prevents wasted inputs and protects harvest quality.
              </p>
              <ul style={{ paddingLeft: '1.2rem', margin: 0, color: 'var(--ink-soft)' }}>
                <li style={{ marginBottom: '0.5rem' }}>Crop Diagnostics &amp; Possible Remediation</li>
              </ul>
            </article>

            <article className="editorial-grid-item">
              <h3 style={{ fontSize: '1.4rem', color: 'var(--harvest)', marginBottom: '0.8rem' }}>
                Technical Consulting
              </h3>
              <p style={{ color: 'var(--ink-soft)', marginBottom: '1rem' }}>
                New biologicals, soil amendments, and fertility programs should prove their value under local field conditions before broad acreage adoption. We provide objective evaluations backed by analytical measurements and structured observation.
              </p>
              <ul style={{ paddingLeft: '1.2rem', margin: 0, color: 'var(--ink-soft)' }}>
                <li style={{ marginBottom: '0.5rem' }}>Product Evaluation</li>
                <li style={{ marginBottom: '0.5rem' }}>Customized Agronomic Recommendations Based on Analytical Data</li>
              </ul>
            </article>
          </div>

          <div className="editorial-panel" style={{ marginTop: '3rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.8rem' }}>
              Connecting Field Consulting with Applied Research
            </h2>
            <p style={{ color: 'var(--ink-soft)', marginBottom: '1.4rem' }}>
              Need replicated plot data to validate a new input or crop variety? Explore our{' '}
              <Link to="/research" style={{ textDecoration: 'underline', color: 'var(--ink)' }}>
                Research &amp; Development trials
              </Link>
              , view commercial crop examples in our{' '}
              <Link to="/photography" style={{ textDecoration: 'underline', color: 'var(--ink)' }}>
                field photography portfolio
              </Link>
              , or reach out directly to discuss an agronomic program for your acreage.
            </p>
            <Link to="/contact" className="btn btn-solid">
              Schedule an Agronomic Consultation
            </Link>
          </div>

        </div>
      </section>
    </main>
  )
}
