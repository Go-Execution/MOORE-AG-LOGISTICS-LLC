import { useState, useRef, useEffect } from 'react'
import { KineticTextReveal } from './ui/KineticTextReveal'

/*
 * Section 4.1 / 8.1 — Flagship Documentary.
 * Full-screen cinematic introduction. Auto-plays muted as a background film,
 * with a clearly visible Skip Video control and an audio toggle. The visitor
 * can scroll past at any time; nothing is ever gated (§5 Homepage Navigation).
 *
 * TEMPORARY MEDIA: using a stock ambient clip + poster as stand-ins. Replace
 * `POSTER` and the <source> with the approved 120s original documentary before
 * launch (§3, §8.1, §9.1 forbid stock/AI media in production).
 */
const POSTER =
  'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1920&q=80'
const VIDEO_SRC =
  'https://cdn.coverr.co/videos/coverr-a-field-of-wheat-1573/1080p.mp4'

export default function Documentary({ onSkip }) {
  const videoRef = useRef(null)
  const [muted, setMuted] = useState(true)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const v = videoRef.current
    if (v) v.play().catch(() => {})
  }, [])

  const toggleSound = () => {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
    if (!v.muted) v.play().catch(() => {})
  }

  return (
    <section id="top" className="doc" aria-label="Flagship documentary">
      <div className="doc__media">
        {!failed ? (
          <video
            ref={videoRef}
            className="doc__video"
            poster={POSTER}
            autoPlay
            muted
            loop
            playsInline
            onError={() => setFailed(true)}
          >
            <source src={VIDEO_SRC} type="video/mp4" />
          </video>
        ) : (
          <div className="doc__video doc__fallback" style={{ backgroundImage: `url(${POSTER})` }} />
        )}
        <div className="doc__scrim" />
      </div>

      <div className="doc__content container">
        <p className="eyebrow">A Film by MOORE AG LOGISTICS LLC</p>
        <h1 className="doc__title">
          <KineticTextReveal 
            text={"Real agriculture requires\nreal work."}
            splitBy="lines"
            direction="right"
            stagger={0.14}
            distance={22}
          />
        </h1>
        <p className="doc__lede">
          Before we say a word about services, watch the work. Real fields, real
          operations, real production agriculture in the Desert Southwest.
        </p>

        <div className="doc__actions">
          <button className="btn btn-gold" onClick={toggleSound}>
            {muted ? '► Play with sound' : '❚❚ Mute'}
          </button>
          <button className="btn btn-ghost" onClick={onSkip}>
            Skip video ↓
          </button>
        </div>
      </div>

      <button className="doc__scroll" onClick={onSkip} aria-label="Scroll to content">
        <span>Scroll</span>
        <span className="doc__scroll-line" aria-hidden="true" />
      </button>

      <p className="doc__runtime" aria-hidden="true">Runtime ≈ 2:00</p>
    </section>
  )
}
