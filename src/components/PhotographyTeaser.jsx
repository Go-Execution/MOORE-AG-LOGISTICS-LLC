import { Link } from 'react-router-dom'
import { TEASER_IMAGES } from '../data/media.js'

export default function PhotographyTeaser() {
  return (
    <section id="photography" className="section" style={{ paddingTop: '0' }}>
      <div className="container">

        <div className="editorial-panel">
          <p className="eyebrow" data-reveal="fade">Photography</p>
          <h2 data-reveal className="mega-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            ORIGINAL MOORE AG LOGISTICS LLC<br />FIELD PHOTOGRAPHY
          </h2>
          <p style={{ color: 'var(--ink-soft)', maxWidth: '640px', marginBottom: '1.5rem' }}>
            Real field conditions across Desert Southwest lettuce, cantaloupe, bell pepper, watermelon, baby leaf, and variety trial acreage.
          </p>
          <div data-reveal style={{ '--reveal-delay': '160ms' }}>
            <Link className="btn btn-gold" to="/photography">View the portfolio</Link>
          </div>
        </div>

        <div className="editorial-grid">
          {TEASER_IMAGES.map((s, i) => (
            <div className="editorial-grid-item no-pad" key={s.src} data-reveal="scale" style={{ '--reveal-delay': `${i * 110}ms` }}>
              <img
                src={s.src}
                width={s.width}
                height={s.height}
                alt={s.alt}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
