import React from 'react';
import { KineticTextReveal } from '../components/ui/KineticTextReveal';

export default function AgronomicServices() {
  return (
    <main className="page" style={{ paddingTop: '120px' }}>
      <div className="container">
        <p className="eyebrow">Services</p>
        <h1 className="mega-title">
          <KineticTextReveal 
            text={"Agronomic\nServices"} 
            splitBy="lines"
            direction="right"
            stagger={0.14}
            distance={22}
          />
        </h1>
      </div>

      <section className="section" style={{ paddingTop: '0' }}>
        <div className="container">
          
          <div className="editorial-panel">
            <p className="editorial-lead">
              Practical field experience and analytical decision-making applied to soil fertility, plant nutrition, crop health, and diagnosis.
            </p>
            <p style={{ color: 'var(--ink-soft)' }}>
              We partner directly with growers across the Desert Southwest to build robust agronomic programs. From initial soil sampling to mid-season tissue analysis, our approach relies on data-driven science balanced by decades of hands-on field observation.
            </p>
          </div>

          <div className="editorial-grid">
            <div className="editorial-grid-item no-pad span-2">
              <img src="/images/Let Furrow PHN.png" alt="Lettuce furrow" loading="lazy" />
            </div>
            
            <div className="editorial-grid-item no-pad">
              <img src="/images/Bell Pep/Bells-2 PHN.png" alt="Bell peppers" loading="lazy" />
            </div>
            
            <div className="editorial-grid-item no-pad">
              <img src="/images/Let mature PHN.png" alt="Mature Lettuce" loading="lazy" />
            </div>
          </div>

        </div>
      </section>
    </main>
  )
}
