import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { KineticTextReveal } from './ui/KineticTextReveal'

const IMAGES = [
  '/images/Let mature PHN.png',
  '/images/Bell Pep/BP harv PHN.png',
  '/images/Canteloupe germ PHN.png',
  '/images/Variety/Variety trials PHN-1.png'
]

export default function HeroSlider({ onSkip, videoSrc }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % IMAGES.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section id="top" className="doc" aria-label="Hero Image Slider">
      <div className="doc__media">
        {IMAGES.map((img, i) => (
          <div
            key={i}
            className="doc__video doc__fallback"
            style={{
              backgroundImage: `url('${img}')`,
              opacity: i === currentIndex ? 1 : 0,
              visibility: i === currentIndex ? 'visible' : 'hidden',
              transition: `opacity 1.5s ease-in-out, visibility 0s linear ${i === currentIndex ? '0s' : '1.5s'}`,
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
        ))}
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
          />
        </h1>
        <p className="doc__lede" style={{ color: 'rgba(252,252,252,0.9)' }}>
          With decades of decisions comes the responsibility of getting the next one right.
        </p>

        <div className="doc__actions">
          <Link to="/agronomic-services" className="btn btn-gold">
            Explore Services
          </Link>
          <button className="btn btn-ghost" onClick={onSkip} style={{ color: '#fcfcfc', borderColor: 'rgba(252,252,252,0.3)' }}>
            Scroll Down ↓
          </button>
        </div>
      </div>

      {videoSrc && (
        <div style={{ position: 'fixed', bottom: '1.5rem', right: '1.5rem', zIndex: 9999 }}>
          <a 
            href={videoSrc}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost" 
            style={{ 
              color: '#fcfcfc', 
              borderColor: 'rgba(252,252,252,0.3)', 
              padding: '0.5rem 1rem', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem',
              background: 'rgba(0,0,0,0.2)',
              backdropFilter: 'blur(4px)',
              cursor: 'pointer',
              textDecoration: 'none'
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
            Play Video
          </a>
        </div>
      )}

      {onSkip && (
        <button className="doc__scroll" onClick={onSkip} aria-label="Scroll to content">
          <span>Scroll</span>
          <span className="doc__scroll-line" aria-hidden="true" />
        </button>
      )}
    </section>
  )
}
