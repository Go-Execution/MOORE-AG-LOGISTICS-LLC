import { KineticTextReveal } from '../components/ui/KineticTextReveal'
import SeoHead from '../components/SeoHead.jsx'
import { ROUTES } from '../constants/seo.js'

export default function TermsOfUse() {
  return (
    <main className="page" style={{ paddingTop: '120px' }}>
      <SeoHead route={ROUTES.TERMS_OF_USE} />
      <div className="container">
        <p className="eyebrow">Legal</p>
        <h1 className="mega-title">
          <KineticTextReveal
            text="Terms of Use"
            splitBy="lines"
            direction="right"
            stagger={0.14}
            distance={22}
            immediate
          />
        </h1>

        <div className="editorial-panel" style={{ maxWidth: '800px', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '1.35rem', marginBottom: '0.6rem' }}>1. Acceptance of Terms</h2>
          <p style={{ color: 'var(--ink-soft)', marginBottom: '1.5rem' }}>
            [Dummy Content] By accessing this website, you are agreeing to be bound by these terms of use. This page is currently a placeholder.
          </p>

          <h2 style={{ fontSize: '1.35rem', marginBottom: '0.6rem' }}>2. Intellectual Property</h2>
          <p style={{ color: 'var(--ink-soft)', marginBottom: '1.5rem' }}>
            [Dummy Content] The content on this website, including text, images, and logos, is the property of Moore Ag Logistics LLC and is protected by copyright laws.
          </p>

          <h2 style={{ fontSize: '1.35rem', marginBottom: '0.6rem' }}>3. Disclaimer</h2>
          <p style={{ color: 'var(--ink-soft)' }}>
            [Dummy Content] The materials on this website are provided on an 'as is' basis. Moore Ag Logistics LLC makes no warranties, expressed or implied.
          </p>
        </div>
      </div>
    </main>
  )
}
