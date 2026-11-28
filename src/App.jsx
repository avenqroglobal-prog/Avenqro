import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Facts from './components/Facts.jsx'
import About from './components/About.jsx'
import Products from './components/Products.jsx'
import Sourcing from './components/Sourcing.jsx'
import WhyUs from './components/WhyUs.jsx'
import Process from './components/Process.jsx'
import Team from './components/Team.jsx'
import CtaBand from './components/CtaBand.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import BackToTop from './components/BackToTop.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Facts />
        <About />
        <Products />
        <Sourcing />
        <WhyUs />
        <Process />
        <Team />
        <CtaBand />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
