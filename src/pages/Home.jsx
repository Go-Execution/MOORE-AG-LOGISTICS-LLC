import { useRef } from 'react'
import { Link } from 'react-router-dom'
import HeroSlider from '../components/HeroSlider.jsx'
import Philosophy from '../components/Philosophy.jsx'
import CoreServices from '../components/CoreServices.jsx'
import PhotographyTeaser from '../components/PhotographyTeaser.jsx'

export default function Home() {
  const afterDoc = useRef(null)

  const skip = () => {
    afterDoc.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main>
      <HeroSlider 
        onSkip={skip} 
        videoSrc="/videos/hero-section.mp4"
        eyebrow="MOORE AG LOGISTICS LLC"
        title={"Building bridges between growers,\nscience, and society"}
        lede="With decades of decisions comes the responsibility of getting the next one right."
      >
        <Link to="/agronomic-services" className="btn btn-gold">
          Explore Services
        </Link>
      </HeroSlider>
      <div ref={afterDoc} />
      <Philosophy />
      <CoreServices />
      <PhotographyTeaser />
    </main>
  )
}
