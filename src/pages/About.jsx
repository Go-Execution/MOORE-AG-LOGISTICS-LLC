import { Link } from 'react-router-dom'
import { KineticTextReveal } from '../components/ui/KineticTextReveal'
import SeoHead from '../components/SeoHead.jsx'
import { ROUTES } from '../constants/seo.js'
import { PHILOSOPHY_IMAGE } from '../data/media.js'
import {
  breadcrumbListJsonLd,
  webPageJsonLd,
} from '../services/seo/structuredData.js'

const BREADCRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
]

const SCHEMAS = [
  webPageJsonLd({
    path: ROUTES.ABOUT.path,
    name: ROUTES.ABOUT.title,
    description: ROUTES.ABOUT.description,
    type: 'AboutPage',
    breadcrumbItems: BREADCRUMBS,
  }),
  breadcrumbListJsonLd(ROUTES.ABOUT.path, BREADCRUMBS),
]

export default function About() {
  return (
    <main className="page" style={{ paddingTop: '120px' }}>
      <SeoHead route={ROUTES.ABOUT} schemas={SCHEMAS} />

      <div className="container">
        <p className="eyebrow">About</p>
        <h1 className="mega-title">
          <KineticTextReveal
            text="Rooted in the work."
            splitBy="lines"
            direction="right"
            stagger={0.14}
            distance={22}
            immediate
          />
        </h1>
      </div>

      <section className="section" style={{ paddingTop: '0' }}>
        <div className="container">
          <div className="philo__grid" style={{ alignItems: 'start', marginBottom: '3.5rem' }}>
            <div className="philo__text">
              <p className="eyebrow">Who We Are</p>
              <h2>Building bridges between growers, science, and society</h2>
              <p>
                MOORE AG LOGISTICS LLC is an independent agronomic consulting and agricultural research firm serving commercial production agriculture across the Desert Southwest. Our work centers on turning soil chemistry, plant tissue data, and field observation into clear management decisions that hold up in commercial production.
              </p>
              <p>
                Desert Southwest agriculture operates under demanding conditions—calcareous soils, irrigation salinity, extreme seasonal temperature swings, and tight harvest windows across specialty produce and row crops. We bridge laboratory science and practical farm execution so growers and industry partners can evaluate inputs, diagnose crop stress early, and steward every acre responsibly.
              </p>
              <p>
                Whether walking preplant beds before furrow irrigation or scoring replicated variety plots at harvest, our standard remains consistent: gather accurate field and analytical evidence, communicate clearly without sales pressure, and stand behind every recommendation we deliver.
              </p>
            </div>

            <figure className="philo__figure">
              <img
                src={PHILOSOPHY_IMAGE.src}
                srcSet={PHILOSOPHY_IMAGE.srcSet}
                sizes="(max-width: 768px) 100vw, 48vw"
                width={PHILOSOPHY_IMAGE.width}
                height={PHILOSOPHY_IMAGE.height}
                alt={PHILOSOPHY_IMAGE.alt}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: 'right', border: '5px solid var(--ink)' }}
              />
              <figcaption>Field inspection at sunset in Desert Southwest commercial lettuce production.</figcaption>
            </figure>
          </div>

          <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', marginBottom: '1.25rem', textTransform: 'uppercase' }}>
            Who We Partner With
          </h2>

          <div className="editorial-grid" style={{ marginTop: '0' }}>
            <article className="editorial-grid-item">
              <h3 style={{ fontSize: '1.3rem', color: 'var(--harvest)', marginBottom: '0.6rem' }}>
                Commercial Growers &amp; Farm Managers
              </h3>
              <p style={{ color: 'var(--ink-soft)', margin: 0 }}>
                Customized soil fertility plans, routine in-season plant tissue monitoring, salinity management, and rapid crop injury diagnostics tailored to production goals.
              </p>
            </article>

            <article className="editorial-grid-item">
              <h3 style={{ fontSize: '1.3rem', color: 'var(--harvest)', marginBottom: '0.6rem' }}>
                Seed Companies &amp; Breeders
              </h3>
              <p style={{ color: 'var(--ink-soft)', margin: 0 }}>
                Replicated variety trials under real Desert Southwest soils, water quality, and seasonal windows with objective stand, vigor, and harvest reporting.
              </p>
            </article>

            <article className="editorial-grid-item">
              <h3 style={{ fontSize: '1.3rem', color: 'var(--harvest)', marginBottom: '0.6rem' }}>
                Input Manufacturers &amp; Distributors
              </h3>
              <p style={{ color: 'var(--ink-soft)', margin: 0 }}>
                Independent product efficacy evaluation, protocol design, and statistically analyzed trial data to verify field performance before commercial scale-up.
              </p>
            </article>

            <article className="editorial-grid-item">
              <h3 style={{ fontSize: '1.3rem', color: 'var(--harvest)', marginBottom: '0.6rem' }}>
                Our Operating Standard
              </h3>
              <p style={{ color: 'var(--ink-soft)', margin: 0 }}>
                Authentic recommendations grounded in real fields, analytical evaluation driven by measured data, and accountable communication from preplant through harvest.
              </p>
            </article>
          </div>

          <div className="editorial-panel" style={{ marginTop: '3rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.8rem' }}>
              Explore Our Services &amp; Field Work
            </h2>
            <p style={{ color: 'var(--ink-soft)', marginBottom: '1.4rem' }}>
              Review our{' '}
              <Link to="/agronomic-services" style={{ textDecoration: 'underline', color: 'var(--ink)' }}>
                Agronomic Services
              </Link>
              , inspect our{' '}
              <Link to="/research" style={{ textDecoration: 'underline', color: 'var(--ink)' }}>
                Research &amp; Development methodology
              </Link>
              , or reach out directly to start a conversation.
            </p>
            <Link to="/contact" className="btn btn-solid">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
