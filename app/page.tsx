import Hero from '@/components/Hero'
import WhyBuy from '@/components/WhyBuy'
import Gallery from '@/components/Gallery'
import AvailableUnits from '@/components/AvailableUnits'
import ContactForm from '@/components/ContactForm'
import Navbar from '@/components/Navbar'

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden w-full">
      <Navbar />
      <Hero />
      <WhyBuy />
      <Gallery />
      <AvailableUnits />
      <ContactForm />
    </main>
  )
}


