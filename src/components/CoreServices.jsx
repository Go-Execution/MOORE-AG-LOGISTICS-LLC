/*
 * Section 4.3 — Core Services.
 * Concise introduction to the two primary service categories with a direct
 * link to each dedicated page. No detailed descriptions, videos, or galleries
 * here (§4.3) — those live on the service pages.
 */
const SERVICES = [
  {
    id: 'agronomic',
    index: '01',
    title: 'Agronomic Services',
    img: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=1100&q=80',
    alt: 'Rows of healthy crops in a managed production field',
    blurb:
      'Practical field experience and analytical decision-making applied to soil fertility, plant nutrition, crop health, and diagnosis — customized to your operation.',
    href: '#contact',
  },
  {
    id: 'research',
    index: '02',
    title: 'Research & Development',
    img: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=1100&q=80',
    alt: 'Marked agricultural field trial plots',
    blurb:
      'Structured field trials built on accuracy and consistency — from trial planning and implementation through monitoring, data collection, and dependable reporting.',
    href: '#contact',
  },
]

export default function CoreServices() {
  return (
    <section id="services" className="section section-band services">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow" data-reveal="fade">What We Do</p>
          <h2 data-reveal>Two disciplines. One standard of work.</h2>
          <p data-reveal style={{ '--reveal-delay': '90ms' }}>
            Explore the service built for your operation. Each page opens with a
            short introductory film followed by the full scope of what we offer.
          </p>
        </div>

        <div className="services__grid">
          {SERVICES.map((s, i) => (
            <article
              key={s.id}
              className="svc-card"
              data-reveal
              style={{ '--reveal-delay': `${i * 120}ms` }}
            >
              <div className="svc-card__media">
                {/* TEMPORARY stock image — replace with original photography (§3) */}
                <img src={s.img} alt={s.alt} loading="lazy" />
                <span className="svc-card__index">{s.index}</span>
              </div>
              <div className="svc-card__body">
                <h3>{s.title}</h3>
                <p>{s.blurb}</p>
                <a className="svc-card__link" href={s.href}>
                  Explore {s.title} <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
