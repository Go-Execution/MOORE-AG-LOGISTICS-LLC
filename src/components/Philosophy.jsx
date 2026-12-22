import { PHILOSOPHY_IMAGE } from '../data/media.js'

/*
 * Section 4.2 — Company Philosophy.
 * The bridge between the emotional introduction and the professional services.
 * Reinforces credibility without repeating the documentary's narrative (§4.2).
 */
export default function Philosophy() {
  return (
    <section id="philosophy" className="section philo">
      <div className="container philo__grid">
        <div className="philo__text">
          <p className="eyebrow" data-reveal="fade">Our Philosophy</p>
          <h2 data-reveal>
            Helping growers make informed decisions through science, experience, and trusted professional guidance
          </h2>
          <p data-reveal style={{ '--reveal-delay': '80ms' }}>
            At MOORE AG LOGISTICS LLC, we believe sound agronomic decisions are built on science, practical field experience, and objective evaluation. Every operation presents unique opportunities and challenges, requiring recommendations based on careful observation, analytical data, and an understanding of commercial production agriculture.
          </p>
          <p data-reveal style={{ '--reveal-delay': '140ms' }}>
            We believe credibility is earned through technical competence, honest communication, and consistently placing our clients' interests first. Whether providing agronomic consulting or conducting applied research, our commitment is to deliver accurate information, practical solutions, and dependable service that help clients make informed management decisions with confidence.
          </p>

          <ul className="philo__values">
            <li data-reveal="left" style={{ '--reveal-delay': '120ms' }}><strong>Authentic.</strong> Every recommendation is grounded in real field experience.</li>
            <li data-reveal="left" style={{ '--reveal-delay': '200ms' }}><strong>Analytical.</strong> Decisions are driven by data, diagnosis, and results.</li>
            <li data-reveal="left" style={{ '--reveal-delay': '280ms' }}><strong>Accountable.</strong> Clear, dependable communication on every project.</li>
          </ul>
        </div>

        <figure className="philo__figure" data-reveal="right">
          <img
            src={PHILOSOPHY_IMAGE.src}
            srcSet={PHILOSOPHY_IMAGE.srcSet}
            sizes="(max-width: 768px) 100vw, 48vw"
            width={PHILOSOPHY_IMAGE.width}
            height={PHILOSOPHY_IMAGE.height}
            alt={PHILOSOPHY_IMAGE.alt}
            loading="lazy"
            decoding="async"
            style={{ objectPosition: 'right', border: '5px solid var(--ink)' }}
          />
          <figcaption>Desert Southwest production agriculture, early evening field inspection.</figcaption>
        </figure>
      </div>
    </section>
  )
}
