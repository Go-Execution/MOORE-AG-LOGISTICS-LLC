import { useRef } from 'react'
import Nav from './components/Nav.jsx'
import Documentary from './components/Documentary.jsx'
import Philosophy from './components/Philosophy.jsx'
import CoreServices from './components/CoreServices.jsx'
import PhotographyTeaser from './components/PhotographyTeaser.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import useScrollReveal from './hooks/useScrollReveal.js'
import './App.css'

export default function App() {
  const afterDoc = useRef(null)
  useScrollReveal()

  // Skip Video / Scroll: move the visitor past the documentary without ever
  // gating content (Master Plan §4.1, §5).
  const skip = () => {
    afterDoc.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <Nav />
      <main>
        <Documentary onSkip={skip} />
        <div ref={afterDoc} />
        <Philosophy />
        <CoreServices />
        <PhotographyTeaser />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
