/*
 * Section 4.2 — Company Philosophy.
 * The bridge between the emotional introduction and the professional services.
 * Reinforces credibility without repeating the documentary's narrative (§4.2).
 */
const PHILO_IMG =
  'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=80'

export default function Philosophy() {
  return (
    <section id="philosophy" className="section philo">
      <div className="container philo__grid">
        <div className="philo__text">
          <p className="eyebrow" data-reveal="fade">Our Philosophy</p>
          <h2 data-reveal>
            Practical, science-based decisions made in the field — not from
            behind a desk.
          </h2>
          <p data-reveal style={{ '--reveal-delay': '80ms' }}>
            MOORE AG LOGISTICS LLC was built on a straightforward belief: sound
            agronomy comes from time spent in production fields, careful
            observation, and honest communication. We pair real-world experience
            with analytical rigor to help growers make confident decisions about
            soil fertility, plant nutrition, and crop health.
          </p>
          <p data-reveal style={{ '--reveal-delay': '140ms' }}>
            We don't sell hype. We diagnose what's actually happening in your
            operation, explain it clearly, and recommend solutions we would stand
            behind on our own ground.
          </p>

          <ul className="philo__values">
            <li data-reveal="left" style={{ '--reveal-delay': '120ms' }}><strong>Authentic.</strong> Every recommendation is grounded in real field experience.</li>
            <li data-reveal="left" style={{ '--reveal-delay': '200ms' }}><strong>Analytical.</strong> Decisions are driven by data, diagnosis, and results.</li>
            <li data-reveal="left" style={{ '--reveal-delay': '280ms' }}><strong>Accountable.</strong> Clear, dependable communication on every project.</li>
          </ul>
        </div>

        <figure className="philo__figure" data-reveal="right">
          {/* TEMPORARY stock image — replace with original field photography (§3) */}
          <img src={PHILO_IMG} alt="Agronomist inspecting crop health in a production field at sunrise" loading="lazy" />
          <figcaption>Desert Southwest production agriculture, early morning field inspection.</figcaption>
        </figure>
      </div>
    </section>
  )
}
