import { useState, useRef, useEffect } from 'react'
import { KineticTextReveal } from './ui/KineticTextReveal'

export default function HeroSlider({ onSkip, videoSrc, eyebrow, title, lede, children }) {
  const [isMuted, setIsMuted] = useState(true)
  const videoRef = useRef(null)

  useEffect(() => {
    if (videoRef.current) {
      // In some browsers, programmatically playing might be required after src change
      videoRef.current.play().catch(e => console.log('Autoplay prevented', e))
    }
  }, [videoSrc])

  return (
    <section id="top" className="doc" aria-label="Hero Video Slider">
      <div className="doc__media">
        <video
          ref={videoRef}
          className="doc__video"
          src={videoSrc}
          autoPlay
          muted={isMuted}
          playsInline
          loop
          preload="metadata"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 0
          }}
        />
        <div className="doc__scrim" style={{ position: 'absolute', zIndex: 1, inset: 0, backgroundColor: 'rgba(0,0,0,0.4)' }} />
      </div>

      <div className="doc__content container" style={{ zIndex: 2, position: 'relative', color: '#fcfcfc' }}>
        <p className="eyebrow" style={{ color: '#fcfcfc' }}>{eyebrow}</p>
        <h1 className="doc__title" style={{ color: '#fcfcfc' }}>
          <KineticTextReveal 
            text={title}
            splitBy="lines"
            direction="right"
            stagger={0.14}
            distance={22}
          />
        </h1>
        {lede && (
          <p className="doc__lede" style={{ color: 'rgba(252,252,252,0.9)' }}>
            {lede}
          </p>
        )}

        <div className="doc__actions">
          {children}
          {onSkip && (
            <button className="btn btn-ghost" onClick={onSkip} style={{ color: '#fcfcfc', borderColor: 'rgba(252,252,252,0.3)' }}>
              Scroll Down ↓
            </button>
          )}
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: '2rem', right: '2rem', zIndex: 3 }}>
        <button 
          className="btn btn-ghost" 
          onClick={() => setIsMuted(!isMuted)}
          style={{ 
            color: '#fcfcfc', 
            borderColor: 'rgba(252,252,252,0.3)', 
            padding: '0.5rem 1rem', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem',
            background: 'rgba(0,0,0,0.2)',
            backdropFilter: 'blur(4px)',
            cursor: 'pointer'
          }}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
        >
          {isMuted ? (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>
              Unmute
            </>
          ) : (
            <>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
              Mute
            </>
          )}
        </button>
      </div>

      {onSkip && (
        <button className="doc__scroll" onClick={onSkip} aria-label="Scroll to content">
          <span>Scroll</span>
          <span className="doc__scroll-line" aria-hidden="true" />
        </button>
      )}
    </section>
  )
}
