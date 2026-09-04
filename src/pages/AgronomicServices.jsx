import React, { useRef } from 'react';
import { KineticTextReveal } from '../components/ui/KineticTextReveal';
import HeroSlider from '../components/HeroSlider.jsx';

export default function AgronomicServices() {
  const afterDoc = useRef(null);

  const skip = () => {
    afterDoc.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="page">
      <HeroSlider 
        onSkip={skip} 
        videoSrc="/videos/Agronomic Services.mp4"
        eyebrow="Services"
        title={"Agronomic\nServices"}
      />
      <div ref={afterDoc} />

      <section className="section" style={{ paddingTop: '0' }}>
        <div className="container">
          
          <div className="editorial-panel">
            <p className="editorial-lead">
              Practical field experience combined with scientific analysis to deliver customized solutions for soil fertility, plant nutrition, crop health, and crop diagnostics.
            </p>
            <p style={{ color: 'var(--ink-soft)' }}>
              We partner directly with growers across the Desert Southwest to build robust agronomic programs. From preplant soil sampling to in-season tissue testing, our approach relies on data-driven science balanced by decades of experience.
            </p>
          </div>

          <div style={{ padding: '0 2rem' }}>
            <h3 style={{ fontSize: '1.4rem', color: 'var(--harvest)', marginBottom: '0.8rem' }}>Soil & Plant Analysis</h3>
            <ul style={{ paddingLeft: '1.2rem', marginBottom: '2rem', color: 'var(--ink-soft)' }}>
              <li style={{ marginBottom: '0.5rem' }}>Soil & Plant Tissue Sampling, Testing & Interpretation</li>
              <li style={{ marginBottom: '0.5rem' }}>Soil Fertility & Nutrient Management</li>
            </ul>

            <h3 style={{ fontSize: '1.4rem', color: 'var(--harvest)', marginBottom: '0.8rem' }}>Crop Management</h3>
            <ul style={{ paddingLeft: '1.2rem', marginBottom: '2rem', color: 'var(--ink-soft)' }}>
              <li style={{ marginBottom: '0.5rem' }}>Routine In-Season Nutritional Monitoring</li>
              <li style={{ marginBottom: '0.5rem' }}>Irrigation & Salinity Management</li>
              <li style={{ marginBottom: '0.5rem' }}>Crop Production Consulting</li>
            </ul>

            <h3 style={{ fontSize: '1.4rem', color: 'var(--harvest)', marginBottom: '0.8rem' }}>Crop Injury</h3>
            <ul style={{ paddingLeft: '1.2rem', marginBottom: '2rem', color: 'var(--ink-soft)' }}>
              <li style={{ marginBottom: '0.5rem' }}>Crop Diagnostics & Possible Remediation</li>
            </ul>

            <h3 style={{ fontSize: '1.4rem', color: 'var(--harvest)', marginBottom: '0.8rem' }}>Technical Consulting</h3>
            <ul style={{ paddingLeft: '1.2rem', marginBottom: '2rem', color: 'var(--ink-soft)' }}>
              <li style={{ marginBottom: '0.5rem' }}>Product Evaluation</li>
              <li style={{ marginBottom: '0.5rem' }}>Customized Agronomic Recommendations Based on Analytical Data</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}
