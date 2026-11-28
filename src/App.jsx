import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Products from './components/Products.jsx'
import Markets from './components/Markets.jsx'
import Process from './components/Process.jsx'
import Team from './components/Team.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { useReveal, useScrollProgress } from './useMotion.js'

export default function App() {
  useReveal()
  useScrollProgress()
  return (
    <>
      <div id="progress" className="progress" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <About />
        <Products />
        <Markets />
        <Process />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
