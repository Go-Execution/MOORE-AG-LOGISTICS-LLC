import React from 'react';
import { KineticTextReveal } from '../components/ui/KineticTextReveal';
import Contact from '../components/Contact.jsx'

export default function ContactPage() {
  return (
    <main className="page" style={{ paddingTop: '120px' }}>
      <div className="container">
        <p className="eyebrow">Contact</p>
        <h1 className="mega-title">
          <KineticTextReveal 
            text="Get in touch" 
            splitBy="lines"
            direction="right"
            stagger={0.14}
            distance={22}
          />
        </h1>
      </div>
      <Contact />
    </main>
  )
}
