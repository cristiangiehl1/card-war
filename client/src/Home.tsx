import { Footer } from './components/footer'
import { HeroSection } from './components/home/hero-section'
import { HowToPlay } from './components/home/how-to-play'

export default function Home() {
  return (
    <main className='min-h-screen'>
      <HeroSection />
      <HowToPlay />
      <Footer />
    </main>
  )
}
