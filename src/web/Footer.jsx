import { inicio } from '../data/textos.js'
import { URL_DEMO } from '../rutas.js'
import Logo from './Logo.jsx'

// ---------- Constantes ----------
const EQUIPO = ['Steven', 'Alfredo', 'Nico', 'Fran', 'Juan Guasp', 'Juan Antonio', 'Alejandro']

// Pie: logo, eslogan, enlaces, equipo y U-tad
function Footer() {
  return (
    <footer className="border-t border-ink/10 dark:border-line">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <Logo className="text-3xl" />
          <p className="text-ink/60 dark:text-smoke">{inicio.eslogan}</p>
        </div>
        <ul className="flex flex-col gap-2 text-sm">
          <li><a href="#problema" className="hover:underline">El problema</a></li>
          <li><a href="#como-funciona" className="hover:underline">Cómo funciona</a></li>
          <li><a href={URL_DEMO} className="hover:underline">La demo</a></li>
          <li><a href="#faq" className="hover:underline">Dudas</a></li>
        </ul>
        <div className="flex flex-col gap-2 text-sm text-ink/60 dark:text-smoke">
          <p className="font-bold text-ink dark:text-paper">Equipo</p>
          <p>{EQUIPO.join(' · ')}</p>
          <p>Proyectos III · U-tad · 2026-27</p>
        </div>
      </div>
      {/* Nombre gigante de cierre, cortado por abajo. Va en vw (escala con el ancho, no con el zoom) y sin saltos de linea: si no, parte por el guion */}
      <p className="pointer-events-none overflow-hidden text-center font-display text-[17vw] leading-[0.75] whitespace-nowrap text-ink/5 uppercase select-none dark:text-paper/5" aria-hidden="true">
        Akkorde-on
      </p>
    </footer>
  )
}

export default Footer
