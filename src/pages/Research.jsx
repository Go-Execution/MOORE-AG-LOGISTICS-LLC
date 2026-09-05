import React from 'react';
import { KineticTextReveal } from '../components/ui/KineticTextReveal';

export default function Research() {
  return (
    <main className="page" style={{ paddingTop: '120px' }}>
      <div className="container" style={{ position: 'relative' }}>
        <p className="eyebrow">Services</p>
        <h1 className="mega-title">
          <KineticTextReveal 
            text={"Research &\nDevelopment"} 
            splitBy="lines"
            direction="right"
            stagger={0.14}
            distance={22}
          />
        </h1>

        <div style={{ position: 'fixed', bottom: '1.5rem', right: '1.5rem', zIndex: 9999 }}>
          <a 
            href="/videos/Research & Development.mp4"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost" 
            style={{ 
              color: 'var(--ink)', 
              borderColor: 'rgba(0,0,0,0.3)', 
              padding: '0.5rem 1rem', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem',
              background: 'rgba(255,255,255,0.2)',
              backdropFilter: 'blur(4px)',
              cursor: 'pointer',
              textDecoration: 'none'
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
            Play Video
          </a>
        </div>
      </div>

      <section className="section" style={{ paddingTop: '0' }}>
        <div className="container">
          
          <div className="editorial-panel">
            <p className="editorial-lead">
              Scientifically designed research conducted with precision, consistency, and attention to detail—from protocol development and implementation through monitoring, data collection, statistical analysis, and technical reporting
            </p>
            <p style={{ color: 'var(--ink-soft)' }}>
              We collaborate with seed companies, agricultural product manufacturers and distributors, growers, researchers, and industry partners to conduct scientifically designed field trials and replicated research studies.
            </p>
          </div>

          <div className="editorial-grid">
            <div className="editorial-grid-item no-pad">
              <img src="/images/Variety/Variety trials PHN-2.png" alt="Variety trial overview" loading="lazy" />
            </div>
            
            <div className="editorial-grid-item no-pad">
              <img src="/images/Variety/Variety trial PHN-3.png" alt="Variety trial" loading="lazy" />
            </div>
            
            <div className="editorial-grid-item no-pad span-full">
              <img src="/images/Variety/Roll Variety trial.png" alt="Variety trial roll" loading="lazy" />
            </div>
          </div>

        </div>
      </section>
    </main>
  )
}
