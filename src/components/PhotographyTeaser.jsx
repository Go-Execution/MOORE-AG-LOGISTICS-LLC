import { Link } from 'react-router-dom'

const SHOTS = [
  { src: '/images/Bell Pep/BP harv PHN.png', alt: 'Bell peppers harvest' },
  { src: '/images/Watermelons Plants.jpg', alt: 'Watermelon plants' },
  { src: '/images/Baby Leaf -2 PHN.JPG', alt: 'Baby leaf field' },
  { src: '/images/Let 3 line PHN.png', alt: 'Lettuce field lines' },
]

export default function PhotographyTeaser() {
  return (
    <section id="photography" className="section" style={{ paddingTop: '0' }}>
      <div className="container">
        
        <div className="editorial-panel">
          <p className="eyebrow" data-reveal="fade">Photography</p>
          <h2 data-reveal className="mega-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>ORIGINAL MOORE AG LOGISTICS LLC<br />IMAGES</h2>
          <div data-reveal style={{ '--reveal-delay': '160ms' }}>
            <Link className="btn btn-gold" to="/photography">View the portfolio</Link>
          </div>
        </div>

        <div className="editorial-grid">
          {SHOTS.map((s, i) => (
            <div className="editorial-grid-item no-pad" key={i} data-reveal="scale" style={{ '--reveal-delay': `${i * 110}ms` }}>
              <img src={s.src} alt={s.alt} loading="lazy" />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
