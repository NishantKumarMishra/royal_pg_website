import Hero from '@/components/hero'
import Gallery from '@/components/gallery'
import Amenities from '@/components/amenities'
import Rooms from '@/components/rooms'
import About from '@/components/about'
import Contact from '@/components/contact'
import Footer from '@/components/footer'

export const metadata = {
  title: 'The Royal PG | Premium Accommodation for Boys & Girls in Sector 62, Noida',
  description: 'Premium PG for boys and girls in Sector 62, Noida. Fully furnished AC rooms, WiFi, home-cooked meals, 24/7 security. Book now!',
  keywords: 'PG Noida, Boys PG, Girls PG, Sector 62 rooms, AC rooms, student accommodation'
}

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <Gallery />
      <Amenities />
      <Rooms />
      <About />
      <Contact />
      <Footer />
    </main>
  )
}
