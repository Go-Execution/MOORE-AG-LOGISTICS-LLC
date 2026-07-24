import React from 'react';
import { KineticTextReveal } from '../components/ui/KineticTextReveal';

const images = [
  '/images/Let mature PHN.png',
  '/images/Let Furrow PHN.png',
  '/images/Let head PHN.png',
  '/images/Let 3 line PHN.png',
  '/images/Let 4 leaf PHN.png',
  '/images/Let harv sunset.jpg',
  '/images/Small Romaine-A.png',
  '/images/BABY LEAF RAIN phn.JPG',
  '/images/Baby Leaf -2 PHN.JPG',
  '/images/Bell Pep/BP harv PHN.png',
  '/images/Bell Pep/Bells-1 PHN.png',
  '/images/Bell Pep/Bells-2 PHN.png',
  '/images/Bell Pep/Bells-3 PHN.png',
  '/images/Canteloupe-1 PHN.png',
  '/images/Canteloupe germ PHN.png',
  '/images/12 Canteloupe PHN.png',
  '/images/Celery cloudy morn PHN.png',
  '/images/Variety/Roll Variety trial.png',
  '/images/Variety/Variety trials PHN-1.png',
  '/images/Watermelons Plants.jpg',
  '/images/Watermelons Plants-2.jpg',
];

export default function Photography() {
  return (
    <main className="page" style={{ paddingTop: '120px' }}>
      <div className="container">
        <p className="eyebrow">Portfolio</p>
        <h1 className="mega-title">
          <KineticTextReveal
            text="Photography"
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
              A visual record of our work in the field. Every season presents a new
              challenge and a new opportunity to optimize growth in the Desert Southwest.
            </p>
          </div>

          <div className="editorial-grid" style={{ marginTop: '2rem' }}>
            {images.map((img, i) => (
              <div key={i} className="editorial-grid-item no-pad">
                <img src={img} alt={`Field photography ${i + 1}`} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
