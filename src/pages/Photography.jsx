import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { KineticTextReveal } from '../components/ui/KineticTextReveal'
import SeoHead from '../components/SeoHead.jsx'
import { ROUTES } from '../constants/seo.js'
import { PORTFOLIO_IMAGES } from '../data/media.js'
import {
  breadcrumbListJsonLd,
  imageGalleryJsonLd,
  webPageJsonLd,
} from '../services/seo/structuredData.js'

const BREADCRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'Photography', path: '/photography' },
]

const SCHEMAS = [
  webPageJsonLd({
    path: ROUTES.PHOTOGRAPHY.path,
    name: ROUTES.PHOTOGRAPHY.title,
    description: ROUTES.PHOTOGRAPHY.description,
    type: 'CollectionPage',
    breadcrumbItems: BREADCRUMBS,
  }),
  breadcrumbListJsonLd(ROUTES.PHOTOGRAPHY.path, BREADCRUMBS),
  imageGalleryJsonLd({
    path: ROUTES.PHOTOGRAPHY.path,
    name: 'Moore Ag Logistics LLC — Desert Southwest Field Photography',
    description: ROUTES.PHOTOGRAPHY.description,
    images: PORTFOLIO_IMAGES,
  }),
]

const CATEGORIES = ['All', ...Array.from(new Set(PORTFOLIO_IMAGES.map((img) => img.category)))]

export default function Photography() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [currentIndex, setCurrentIndex] = useState(0)

  const filtered =
    selectedCategory === 'All'
      ? PORTFOLIO_IMAGES
      : PORTFOLIO_IMAGES.filter((img) => img.category === selectedCategory)

  const safeIndex = currentIndex < filtered.length ? currentIndex : 0
  const activeImage = filtered[safeIndex]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % filtered.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [filtered.length])

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat)
    setCurrentIndex(0)
  }

  return (
    <main className="page" style={{ paddingTop: '120px' }}>
      <SeoHead route={ROUTES.PHOTOGRAPHY} schemas={SCHEMAS} />

      <div className="container">
        <p className="eyebrow">Portfolio</p>
        <h1 className="mega-title">
          <KineticTextReveal
            text="Photography"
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
          <div className="editorial-panel">
            <p className="editorial-lead">
              A visual record of our work in the field across commercial Desert Southwest production agriculture.
            </p>
            <p style={{ color: 'var(--ink-soft)', margin: 0 }}>
              Every photograph in this portfolio was captured directly during crop monitoring, fertility inspections, and replicated field trials across lettuce, baby leaf greens, cantaloupe, watermelon, bell pepper, and celery acreage.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter field photographs by crop category"
            style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1.5rem' }}
          >
            {CATEGORIES.map((cat) => {
              const active = cat === selectedCategory
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(cat)}
                  className={`btn ${active ? 'btn-solid' : 'btn-outline'}`}
                  style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}
                >
                  {cat}
                </button>
              )
            })}
          </div>

          <div
            style={{
              backgroundColor: 'var(--ink)',
              padding: '1.5rem',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: '4px',
            }}
          >
            <div
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '900px',
                aspectRatio: '16/9',
                overflow: 'hidden',
                backgroundColor: 'transparent',
              }}
            >
              <img
                key={activeImage.src}
                src={activeImage.src}
                width={activeImage.width}
                height={activeImage.height}
                alt={activeImage.alt}
                decoding="async"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                }}
              />

              <button
                type="button"
                aria-label="Previous field photograph"
                onClick={() =>
                  setCurrentIndex((prev) => (prev - 1 + filtered.length) % filtered.length)
                }
                style={{
                  position: 'absolute',
                  left: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'rgba(255,255,255,0.85)',
                  color: 'var(--ink)',
                  border: 'none',
                  padding: '0.75rem 1rem',
                  cursor: 'pointer',
                  zIndex: 10,
                  borderRadius: '4px',
                  fontWeight: 'bold',
                }}
              >
                &#8592;
              </button>
              <button
                type="button"
                aria-label="Next field photograph"
                onClick={() => setCurrentIndex((prev) => (prev + 1) % filtered.length)}
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'rgba(255,255,255,0.85)',
                  color: 'var(--ink)',
                  border: 'none',
                  padding: '0.75rem 1rem',
                  cursor: 'pointer',
                  zIndex: 10,
                  borderRadius: '4px',
                  fontWeight: 'bold',
                }}
              >
                &#8594;
              </button>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '1rem', color: 'var(--ink-soft)' }}>
            <strong>{activeImage.title}</strong> — {activeImage.category} ({safeIndex + 1} of {filtered.length})
          </div>

          <h2 style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2rem)', marginTop: '3.5rem', marginBottom: '1rem', textTransform: 'uppercase' }}>
            Complete Field Archive ({filtered.length} Photographs)
          </h2>

          <div className="editorial-grid" style={{ marginTop: '1rem' }}>
            {filtered.map((img, idx) => (
              <figure
                key={img.src}
                className="editorial-grid-item no-pad"
                style={{ margin: 0 }}
              >
                <button
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`View ${img.title} in main viewer`}
                  style={{
                    border: 0,
                    padding: 0,
                    margin: 0,
                    background: 'transparent',
                    cursor: 'pointer',
                    display: 'block',
                    width: '100%',
                    aspectRatio: '4 / 3',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={img.src}
                    width={img.width}
                    height={img.height}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </button>
                <figcaption style={{ padding: '0.75rem 1rem', fontSize: '0.88rem', color: 'var(--ink-soft)', borderTop: '1px solid var(--line)' }}>
                  <strong style={{ color: 'var(--ink)' }}>{img.title}</strong> · {img.category}
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="editorial-panel" style={{ marginTop: '3rem' }}>
            <h2 style={{ fontSize: '1.4rem', marginBottom: '0.75rem' }}>
              See the Science Behind the Crops
            </h2>
            <p style={{ color: 'var(--ink-soft)', marginBottom: '1.25rem' }}>
              Explore our{' '}
              <Link to="/agronomic-services" style={{ textDecoration: 'underline', color: 'var(--ink)' }}>
                Agronomic Services
              </Link>{' '}
              and{' '}
              <Link to="/research" style={{ textDecoration: 'underline', color: 'var(--ink)' }}>
                Research &amp; Development
              </Link>{' '}
              programs or{' '}
              <Link to="/contact" style={{ textDecoration: 'underline', color: 'var(--ink)' }}>
                contact Moore Ag Logistics LLC
              </Link>{' '}
              directly.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
