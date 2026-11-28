import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Products from './components/Products.jsx'
import Markets from './components/Markets.jsx'
import Process from './components/Process.jsx'
import Team from './components/Team.jsx'
import Contact from './components/Contact.jsx'
import Ticker from './components/Ticker.jsx'
import Why from './components/Why.jsx'
import Cta from './components/Cta.jsx'
import Footer from './components/Footer.jsx'
import { useReveal, useScrollProgress, useParallax } from './useMotion.js'

export default function App() {
  useReveal()
  useScrollProgress()
  useParallax()
  return (
    <>
      <div id="progress" className="progress" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <Ticker />
        <About />
        <Products />
        <Why />
        <Markets />
        <Process />
        <Team />
        <Cta />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
