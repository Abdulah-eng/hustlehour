import Hero from '@/components/Hero'
import About from '@/components/About'
import FacultySponsor from '@/components/FacultySponsor'
import Speakers from '@/components/Speakers'
import Schedule from '@/components/Schedule'
import Venue from '@/components/Venue'
import Registration from '@/components/Registration'
import Footer from '@/components/Footer'
import Navigation from '@/components/Navigation'

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navigation />
      <Hero />
      <About />
      <FacultySponsor />
      <Speakers />
      <Schedule />
      <Venue />
      <Registration />
      <Footer />
    </main>
  )
}

