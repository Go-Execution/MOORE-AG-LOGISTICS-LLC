import React from 'react';
import { KineticTextReveal } from '../components/ui/KineticTextReveal';
import Philosophy from '../components/Philosophy.jsx'

export default function About() {
  return (
    <main className="page" style={{ paddingTop: '120px' }}>
      <div className="container">
        <p className="eyebrow">About</p>
        <h1 className="mega-title">
          <KineticTextReveal 
            text="Rooted in the work." 
            splitBy="lines"
            direction="right"
            stagger={0.14}
            distance={22}
          />
        </h1>
      </div>
      <Philosophy />
    </main>
  )
}
