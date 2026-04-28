import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Partners from '../components/Partners'
import Features from '../components/Features'
import HowItWorks from '../components/HowItWorks'
import StatsStrip from '../components/StatsStrip'
import Testimonials from '../components/Testimonials'
import ContactForm from '../components/ContactForm'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Partners />
        <Features />
        <HowItWorks />
        <StatsStrip />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}
