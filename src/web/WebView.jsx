import Navbar from './Navbar.jsx'
import Hero from './Hero.jsx'
import Marquee from './Marquee.jsx'
import Problem from './Problem.jsx'
import HowItWorks from './HowItWorks.jsx'
import Benefits from './Benefits.jsx'
import Video from './Video.jsx'
import Demo from './Demo.jsx'
import Cartel from './Cartel.jsx'
import PriceComparison from './PriceComparison.jsx'
import Testimonials from './Testimonials.jsx'
import Faq from './Faq.jsx'
import Presentacion from './Presentacion.jsx'
import Waitlist from './Waitlist.jsx'
import Footer from './Footer.jsx'
import { useReveal } from './efectos.js'

// Vista Web: la página de Akkorde-on para el público.
// Orden del guion del Sprint 3: problema → solución → vídeo → demo → llamada a la acción
function WebView({ onAbrirAvisame }) {
  useReveal()

  return (
    <div className="min-h-dvh overflow-x-clip bg-paper font-sans text-ink antialiased dark:bg-ink dark:text-paper">
      <Navbar onAbrirAvisame={onAbrirAvisame} />
      <main>
        <Hero onAbrirAvisame={onAbrirAvisame} />
        <Marquee />
        <Problem />
        <HowItWorks />
        <Benefits />
        <Video onAbrirAvisame={onAbrirAvisame} />
        <Demo />
        <Cartel />
        <PriceComparison />
        <Testimonials />
        <Faq />
        <Presentacion />
        <Waitlist onAbrirAvisame={onAbrirAvisame} />
      </main>
      <Footer />
    </div>
  )
}

export default WebView
