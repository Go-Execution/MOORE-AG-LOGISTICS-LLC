import { useRef } from 'react'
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
      <HeroSlider onSkip={skip} />
      <div ref={afterDoc} />
      <Philosophy />
      <CoreServices />
      <PhotographyTeaser />
    </main>
  )
}
