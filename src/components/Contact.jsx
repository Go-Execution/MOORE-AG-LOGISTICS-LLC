import { useState } from 'react'

/*
 * Section 4.4 — Contact.
 * Concise invitation to initiate direct communication. Telephone, professional
 * email, and an optional contact form (§4.4). Form is front-end only for now —
 * wire to email/CRM on deployment. Placeholder contact details marked TODO.
 */
export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: connect to email service / form handler on deployment.
    setSent(true)
  }

  return (
    <section id="contact" className="section contact">
      <div className="container contact__grid">
        <div className="contact__intro">
          <p className="eyebrow" data-reveal="fade">Get in touch</p>
          <h2 data-reveal>Let's talk about your operation.</h2>
          <p data-reveal style={{ '--reveal-delay': '90ms' }}>
            Whether you're planning next season or diagnosing a problem in the
            field today, we're ready to help. Reach out directly — no phone
            trees, no runaround.
          </p>

          <dl className="contact__details">
            <div data-reveal="left" style={{ '--reveal-delay': '120ms' }}>
              <dt>Telephone</dt>
              {/* TODO: replace with company phone number */}
              <dd><a href="tel:+19284465642">(928) 446-5642</a></dd>
            </div>
            <div data-reveal="left" style={{ '--reveal-delay': '200ms' }}>
              <dt>Email</dt>
              {/* TODO: replace with professional email address */}
              <dd><a href="mailto:mmoore@mooreaglogistics.com">mmoore@mooreaglogistics.com</a></dd>
            </div>
            <div data-reveal="left" style={{ '--reveal-delay': '280ms' }}>
              <dt>Service Area</dt>
              <dd>Desert Southwest &amp; surrounding production regions</dd>
            </div>
          </dl>
        </div>

        <div className="contact__form-wrap" data-reveal="right" style={{ visibility: 'hidden', display: 'none' }}>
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
