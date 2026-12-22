import { Link } from 'react-router-dom'
import { SERVICE_IMAGES } from '../data/media.js'

/*
 * Section 4.3 — Core Services.
 * Concise introduction to the two primary service categories with a direct
 * link to each dedicated page.
 */
const SERVICES = [
  {
    id: 'agronomic',
    index: '01',
    title: 'Agronomic Services',
    media: SERVICE_IMAGES.agronomic,
    blurb:
      'Practical field experience combined with scientific analysis to deliver customized solutions for soil fertility, plant nutrition, crop health, and crop diagnostics.',
    href: '/agronomic-services',
  },
  {
    id: 'research',
    index: '02',
    title: 'Research & Development',
    media: SERVICE_IMAGES.research,
    blurb:
      'Scientifically designed research conducted with precision, consistency, and attention to detail—from protocol development and implementation through monitoring, data collection, statistical analysis, and technical reporting.',
    href: '/research',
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
                <img
                  src={s.media.src}
                  srcSet={s.media.srcSet}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  width={s.media.width}
                  height={s.media.height}
                  alt={s.media.alt}
                  loading="lazy"
                  decoding="async"
                />
                <span className="svc-card__index">{s.index}</span>
              </div>
              <div className="svc-card__body">
                <h3>{s.title}</h3>
                <p>{s.blurb}</p>
                <Link className="svc-card__link" to={s.href}>
                  Explore {s.title} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
