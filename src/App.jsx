import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import AgronomicServices from './pages/AgronomicServices.jsx'
import Research from './pages/Research.jsx'
import Photography from './pages/Photography.jsx'
import About from './pages/About.jsx'
import ContactPage from './pages/ContactPage.jsx'
import PrivacyPolicy from './pages/PrivacyPolicy.jsx'
import TermsOfUse from './pages/TermsOfUse.jsx'
import NotFound from './pages/NotFound.jsx'
import useScrollReveal from './hooks/useScrollReveal.js'
import './App.css'

export default function App() {
  useScrollReveal()
  const location = useLocation()

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/agronomic-services" element={<AgronomicServices />} />
        <Route path="/research" element={<Research />} />
        <Route path="/photography" element={<Photography />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-use" element={<TermsOfUse />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  )
}
