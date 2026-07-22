/*
 * Compact Photography teaser — homepage anchor for the Photography nav item.
 * The full portfolio lives on the dedicated Photography page (§6.4); here we
 * only hint at it so service sections stay clean (§3 Design Intent).
 * TEMPORARY stock images — replace with original photography (§9.1).
 */
const SHOTS = [
  { src: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80', alt: 'Wheat field at sunset' },
  { src: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=800&q=80', alt: 'Green crop rows' },
  { src: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=800&q=80', alt: 'Open agricultural field' },
  { src: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80', alt: 'Field operations at golden hour' },
]

export default function PhotographyTeaser() {
  return (
    <section id="photography" className="photo-teaser">
      <div className="photo-teaser__strip">
        {SHOTS.map((s, i) => (
          <div className="photo-teaser__cell" key={i} data-reveal="scale" style={{ '--reveal-delay': `${i * 110}ms` }}>
            <img src={s.src} alt={s.alt} loading="lazy" />
          </div>
        ))}
        <div className="photo-teaser__overlay">
          <div className="container">
            <p className="eyebrow" data-reveal="fade">Photography</p>
            <h2 data-reveal>Original imagery from the field.</h2>
            <p data-reveal style={{ '--reveal-delay': '90ms' }}>
              No stock. No stand-ins. Every frame captured during real
              consulting and research across the Desert Southwest.
            </p>
            <a className="btn btn-gold" href="#contact" data-reveal style={{ '--reveal-delay': '160ms' }}>View the portfolio</a>
          </div>
        </div>
      </div>
    </section>
  )
}
