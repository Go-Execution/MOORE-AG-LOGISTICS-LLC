import React from 'react';
import { KineticTextReveal } from '../components/ui/KineticTextReveal';

export default function PrivacyPolicy() {
  return (
    <main className="page" style={{ paddingTop: '120px' }}>
      <div className="container">
        <p className="eyebrow">Legal</p>
        <h1 className="mega-title">
          <KineticTextReveal 
            text="Privacy Policy" 
            splitBy="lines"
            direction="right"
            stagger={0.14}
            distance={22}
          />
        </h1>
        
        <div className="editorial-panel" style={{ maxWidth: '800px', marginBottom: '4rem' }}>
          <h3>1. Information Collection</h3>
          <p style={{ color: 'var(--ink-soft)', marginBottom: '1.5rem' }}>
            [Dummy Content] We collect information to provide better services to our users. This policy explains what information we collect, why we collect it, and how we use it. This page is currently a placeholder.
          </p>
          
          <h3>2. Use of Information</h3>
          <p style={{ color: 'var(--ink-soft)', marginBottom: '1.5rem' }}>
            [Dummy Content] The information we collect is used to improve our services and communicate with you. Your information will not be shared with third parties without your consent.
          </p>

          <h3>3. Data Security</h3>
          <p style={{ color: 'var(--ink-soft)' }}>
            [Dummy Content] We implement industry-standard security measures to protect your personal information. However, no method of transmission over the internet is completely secure.
          </p>
        </div>
      </div>
    </main>
  );
}
