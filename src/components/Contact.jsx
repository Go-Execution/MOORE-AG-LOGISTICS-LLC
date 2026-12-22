import { useState } from 'react'
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  LINKEDIN_URL,
  SERVICE_AREA_DESCRIPTION,
} from '../constants/seo.js'

/*
 * Section 4.4 — Contact.
 * Direct communication channels: telephone, professional email, service area,
 * LinkedIn, and a hidden placeholder form until a backend handler is wired.
 */
export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="section contact">
      <div className="container contact__grid">
        <div className="contact__intro">
          <p className="eyebrow" data-reveal="fade">Get in touch</p>
          <h2 data-reveal>Let's talk about your operation.</h2>
          <p data-reveal style={{ '--reveal-delay': '90ms' }}>
            Whether you are planning preplant fertility for next season,
            investigating an in-season crop diagnostic issue, or coordinating a
            replicated field trial, reach out directly — no phone trees, no runaround.
          </p>

          <dl className="contact__details">
            <div data-reveal="left" style={{ '--reveal-delay': '120ms' }}>
              <dt>Telephone</dt>
              <dd><a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE_DISPLAY}</a></dd>
            </div>
            <div data-reveal="left" style={{ '--reveal-delay': '180ms' }}>
              <dt>Email</dt>
              <dd><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></dd>
            </div>
            <div data-reveal="left" style={{ '--reveal-delay': '240ms' }}>
              <dt>Service Area</dt>
              <dd>{SERVICE_AREA_DESCRIPTION}</dd>
            </div>
            <div data-reveal="left" style={{ '--reveal-delay': '300ms' }}>
              <dt>LinkedIn</dt>
              <dd>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                  Moore Ag Logistics LLC on LinkedIn
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="contact__form-wrap" data-reveal="right" style={{ visibility: 'hidden', display: 'none' }} aria-hidden="true">
          {sent ? (
            <div className="contact__success" role="status">
              <h3>Message received.</h3>
              <p>Thank you for reaching out. We'll be in contact shortly.</p>
              <button className="btn btn-outline" onClick={() => setSent(false)}>
                Send another message
              </button>
            </div>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" type="text" required autoComplete="name" />
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" required autoComplete="email" />
                </div>
                <div className="field">
                  <label htmlFor="phone">Phone</label>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" />
                </div>
              </div>
              <div className="field">
                <label htmlFor="message">How can we help?</label>
                <textarea id="message" name="message" rows="4" required />
              </div>
              <button className="btn btn-solid" type="submit">Send message</button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
