import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { KineticTextReveal } from './ui/KineticTextReveal'
import { HERO_SLIDES } from '../data/media.js'

export default function HeroSlider({ onSkip, videoSrc }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="top" className="doc" aria-label="Hero Image Slider">
      <div className="doc__media" style={{ backgroundColor: 'var(--ink)' }}>
        {HERO_SLIDES.map((slide, i) => {
          const isActive = i === currentIndex
          const isFirst = i === 0
          return (
            <img
              key={slide.id}
              src={slide.src}
              srcSet={slide.srcSet}
              sizes="100vw"
              width={slide.width}
              height={slide.height}
              alt={slide.alt}
              loading={isFirst ? 'eager' : 'lazy'}
              decoding={isFirst ? 'sync' : 'async'}
              fetchPriority={isFirst ? 'high' : 'low'}
              className="doc__video doc__fallback"
              style={{
                opacity: isActive ? 1 : 0,
                visibility: isActive ? 'visible' : 'hidden',
                transition: `opacity 1.5s ease-in-out, visibility 0s linear ${isActive ? '0s' : '1.5s'}`,
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
              }}
            />
          )
        })}
        <div className="doc__scrim" style={{ position: 'absolute', zIndex: 1, inset: 0, backgroundColor: 'rgba(0,0,0,0.4)' }} />
      </div>

      <div className="doc__content container" style={{ zIndex: 2, position: 'relative', color: '#fcfcfc' }}>
        <p className="eyebrow" style={{ color: '#fcfcfc' }}>MOORE AG LOGISTICS LLC</p>
        <h1 className="doc__title" style={{ color: '#fcfcfc' }}>
          <KineticTextReveal
            text={"Building bridges between growers,\nscience, and society"}
            splitBy="lines"
            direction="right"
            stagger={0.14}
            distance={22}
            immediate
          />
        </h1>
        <p className="doc__lede" style={{ color: 'rgba(252,252,252,0.9)' }}>
          With decades of decisions comes the responsibility of getting the next one right.
        </p>

        <div className="doc__actions">
          <Link to="/agronomic-services" className="btn btn-gold">
            Explore Services
          </Link>
          <button type="button" className="btn btn-ghost" onClick={onSkip} style={{ color: '#fcfcfc', borderColor: 'rgba(252,252,252,0.3)' }}>
            Scroll Down ↓
          </button>
        </div>
      </div>

      {videoSrc && (
        <div style={{ position: 'fixed', top: '100px', right: '1.5rem', zIndex: 9999 }}>
          <a
            href={videoSrc}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Play Moore Ag Logistics LLC overview film"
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
      )}

      {onSkip && (
        <button type="button" className="doc__scroll" onClick={onSkip} aria-label="Scroll to content">
          <span>Scroll</span>
          <span className="doc__scroll-line" aria-hidden="true" />
        </button>
      )}
    </section>
  )
}
