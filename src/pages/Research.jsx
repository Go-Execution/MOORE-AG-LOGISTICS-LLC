import { Link } from 'react-router-dom'
import { KineticTextReveal } from '../components/ui/KineticTextReveal'
import SeoHead from '../components/SeoHead.jsx'
import { ROUTES } from '../constants/seo.js'
import { RESEARCH_GALLERY_IMAGES } from '../data/media.js'
import {
  breadcrumbListJsonLd,
  serviceJsonLd,
  videoObjectJsonLd,
  webPageJsonLd,
} from '../services/seo/structuredData.js'

const BREADCRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'Research & Development', path: '/research' },
]

const SCHEMAS = [
  webPageJsonLd({
    path: ROUTES.RESEARCH.path,
    name: ROUTES.RESEARCH.title,
    description: ROUTES.RESEARCH.description,
    breadcrumbItems: BREADCRUMBS,
  }),
  breadcrumbListJsonLd(ROUTES.RESEARCH.path, BREADCRUMBS),
  serviceJsonLd({
    path: ROUTES.RESEARCH.path,
    name: 'Agricultural Research & Field Trials',
    serviceType: 'Agricultural Research & Development',
    description: ROUTES.RESEARCH.description,
    offerings: [
      'Trial Protocol Development & Experimental Design',
      'Replicated Field Plot Implementation & Monitoring',
      'Crop Variety & Product Efficacy Field Trials',
      'In-Season Data Collection & Yield Assessment',
      'Statistical Analysis & Technical Reporting',
    ],
  }),
  videoObjectJsonLd({
    path: ROUTES.RESEARCH.path,
    name: 'Agricultural Research & Development — Moore Ag Logistics LLC',
    description:
      'Overview of scientifically designed replicated field trials, plot monitoring, data collection, and technical reporting in Desert Southwest agriculture.',
    contentUrl: '/videos/Research & Development.mp4',
    thumbnailUrl: '/media/variety-trial-plots-overview-1400.webp',
    duration: 'PT54S',
  }),
]

export default function Research() {
  return (
    <main className="page" style={{ paddingTop: '120px' }}>
      <SeoHead route={ROUTES.RESEARCH} schemas={SCHEMAS} />

      <div className="container" style={{ position: 'relative' }}>
        <p className="eyebrow">Services</p>
        <h1 className="mega-title">
          <KineticTextReveal
            text={"Research &\nDevelopment"}
            splitBy="lines"
            direction="right"
            stagger={0.14}
            distance={22}
            immediate
          />
        </h1>

        <div style={{ position: 'fixed', top: '100px', right: '1.5rem', zIndex: 9999 }}>
          <a
            href="/videos/Research & Development.mp4"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Play Research and Development overview video"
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
              Scientifically designed research conducted with precision, consistency, and attention to detail—from protocol development and implementation through monitoring, data collection, statistical analysis, and technical reporting.
            </p>
            <p style={{ color: 'var(--ink-soft)' }}>
              We collaborate with seed companies, agricultural product manufacturers and distributors, growers, researchers, and industry partners to conduct scientifically designed field trials and replicated research studies across Desert Southwest production systems.
            </p>
          </div>

          <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.25rem)', marginBottom: '1.5rem', textTransform: 'uppercase' }}>
            End-to-End Field Trial Methodology
          </h2>

          <div className="editorial-grid" style={{ marginTop: '0' }}>
            <article className="editorial-grid-item">
              <h3 style={{ fontSize: '1.35rem', color: 'var(--harvest)', marginBottom: '0.7rem' }}>
                1. Protocol Development &amp; Design
              </h3>
              <p style={{ color: 'var(--ink-soft)', margin: 0 }}>
                Every study begins with clear objectives, randomized plot layouts, appropriate replication, and alignment with commercial planting, irrigation, and fertility practices so results translate directly to grower fields.
              </p>
            </article>

            <article className="editorial-grid-item">
              <h3 style={{ fontSize: '1.35rem', color: 'var(--harvest)', marginBottom: '0.7rem' }}>
                2. Precision Field Execution
              </h3>
              <p style={{ color: 'var(--ink-soft)', margin: 0 }}>
                Plot establishment, treatment applications, and routine in-season monitoring are executed on schedule with calibrated equipment and documented field logs across variety, fertility, and crop-health trials.
              </p>
            </article>

            <article className="editorial-grid-item">
              <h3 style={{ fontSize: '1.35rem', color: 'var(--harvest)', marginBottom: '0.7rem' }}>
                3. Data Collection &amp; Statistical Analysis
              </h3>
              <p style={{ color: 'var(--ink-soft)', margin: 0 }}>
                Stand counts, vigor ratings, tissue/soil measurements, and harvest yield and quality metrics are captured systematically and evaluated with rigorous statistical analysis to distinguish true treatment effects from field variability.
              </p>
            </article>

            <article className="editorial-grid-item">
              <h3 style={{ fontSize: '1.35rem', color: 'var(--harvest)', marginBottom: '0.7rem' }}>
                4. Objective Technical Reporting
              </h3>
              <p style={{ color: 'var(--ink-soft)', margin: 0 }}>
                Partners receive clear, transparent technical reports summarizing methodology, environmental context, statistical outputs, high-resolution field documentation, and actionable conclusions.
              </p>
            </article>
          </div>

          <h2 style={{ fontSize: 'clamp(1.4rem, 2.6vw, 1.9rem)', marginTop: '3.5rem', marginBottom: '1rem', textTransform: 'uppercase' }}>
            Field Trial Documentation
          </h2>

          <div className="editorial-grid" style={{ marginTop: '1rem' }}>
            {RESEARCH_GALLERY_IMAGES.map((img, idx) => (
              <figure
                key={img.src}
                className={`editorial-grid-item no-pad${idx === 2 ? ' span-full' : ''}`}
                style={{ margin: 0 }}
              >
                <img
                  src={img.src}
                  srcSet={img.srcSet}
                  sizes={idx === 2 ? '100vw' : '(max-width: 768px) 100vw, 50vw'}
                  width={img.width}
                  height={img.height}
                  alt={img.alt}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption style={{ padding: '0.9rem 1.25rem', fontSize: '0.9rem', color: 'var(--ink-soft)', borderTop: '1px solid var(--line)' }}>
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="editorial-panel" style={{ marginTop: '3rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.8rem' }}>
              Plan a Replicated Field Study
            </h2>
            <p style={{ color: 'var(--ink-soft)', marginBottom: '1.4rem' }}>
              Looking for an independent research partner or combined{' '}
              <Link to="/agronomic-services" style={{ textDecoration: 'underline', color: 'var(--ink)' }}>
                agronomic consulting
              </Link>{' '}
              and field validation in the Desert Southwest? Contact us to review upcoming trial windows and study specifications.
            </p>
            <Link to="/contact" className="btn btn-solid">
              Discuss Research Protocols
            </Link>
          </div>

        </div>
      </section>
    </main>
  )
}
