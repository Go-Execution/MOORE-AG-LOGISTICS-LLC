import React, { useState, useEffect } from 'react';
import { KineticTextReveal } from '../components/ui/KineticTextReveal';

const images = [
  '/images/12 Canteloupe PHN.png',
  '/images/Baby Leaf -2 PHN.JPG',
  '/images/BABY LEAF RAIN phn.JPG',
  '/images/Canteloupe germ PHN.png',
  '/images/canteloupe germ-2 PHN.png',
  '/images/Canteloupe-1 PHN.png',
  '/images/Celery cloudy morn PHN.png',
  '/images/Let 3 line PHN.png',
  '/images/Let 3 line-2 PHN.png',
  '/images/Let 4 leaf PHN.png',
  '/images/Let furrow PHN (2).png',
  '/images/Let Furrow PHN.png',
  '/images/Let harv sunset.png',
  '/images/Let head PHN.png',
  '/images/Let mature PHN.png',
  '/images/Let seed line PHN.png',
  '/images/Small Romaine-A.png',
  '/images/Variety Trials PHN.png',
  '/images/Watermelons Plants-2.jpg',
  '/images/Watermelons Plants.jpg',
  '/images/Bell Pep/Bells-1 PHN.png',
  '/images/Bell Pep/Bells-10 PHN.png',
  '/images/Bell Pep/Bells-2 PHN.png',
  '/images/Bell Pep/Bells-3 PHN.png',
  '/images/Bell Pep/Bells-4 PHN.png',
  '/images/Bell Pep/Bells-5 PHN.png',
  '/images/Bell Pep/Bells-6 PHN.png',
  '/images/Bell Pep/Bells-7 PHN.png',
  '/images/Bell Pep/Bells-8 PHN.png',
  '/images/Bell Pep/Bells-9.png',
  '/images/Bell Pep/BP harv PHN.png',
  '/images/Variety/Blck buff PHN-1.jpg',
  '/images/Variety/Roll Variety trial.png',
  '/images/Variety/Variety trial PHN-3.png',
  '/images/Variety/Variety trials PHN-1.png',
  '/images/Variety/Variety trials PHN-2.png',
];

export default function Photography() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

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

          <div style={{
            marginTop: '2rem',
            backgroundColor: 'var(--ink)',
            padding: '2rem',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: '4px'
          }}>
            <div style={{
              position: 'relative',
              width: '100%',
              maxWidth: '900px',
              aspectRatio: '16/9',
              overflow: 'hidden',
              backgroundColor: 'transparent'
            }}>
              {images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`Field photography ${i + 1}`}
                  loading={i === 0 ? "eager" : "lazy"}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    opacity: i === currentIndex ? 1 : 0,
                    transition: 'opacity 1s ease-in-out'
                  }}
                />
              ))}

              <button
                onClick={() => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)}
                style={{
                  position: 'absolute',
                  left: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'rgba(255,255,255,0.7)',
                  border: 'none',
                  padding: '0.75rem 1rem',
                  cursor: 'pointer',
                  zIndex: 10,
                  borderRadius: '4px',
                  fontWeight: 'bold'
                }}
              >
                &#8592;
              </button>
              <button
                onClick={() => setCurrentIndex((prev) => (prev + 1) % images.length)}
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'rgba(255,255,255,0.7)',
                  border: 'none',
                  padding: '0.75rem 1rem',
                  cursor: 'pointer',
                  zIndex: 10,
                  borderRadius: '4px',
                  fontWeight: 'bold'
                }}
              >
                &#8594;
              </button>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '1rem', color: 'var(--ink-soft)' }}>
            Image {currentIndex + 1} of {images.length}
          </div>
        </div>
      </section>
    </main>
  );
}
