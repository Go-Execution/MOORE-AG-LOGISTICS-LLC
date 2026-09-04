import React, { useRef } from 'react';
import { KineticTextReveal } from '../components/ui/KineticTextReveal';
import HeroSlider from '../components/HeroSlider.jsx';

export default function Research() {
  const afterDoc = useRef(null);

  const skip = () => {
    afterDoc.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="page">
      <HeroSlider 
        onSkip={skip} 
        videoSrc="/videos/Research & Development.mp4"
        eyebrow="Services"
        title={"Research &\nDevelopment"}
      />
      <div ref={afterDoc} />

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
