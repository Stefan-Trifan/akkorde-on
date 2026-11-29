import { useState } from 'react'
import { avisame } from '../data/textos.js'
import { URL_DEMO } from '../rutas.js'
import { useTema } from './efectos.js'
import Logo from './Logo.jsx'

// ---------- Constantes ----------
// Enlaces del menú a cada sección de la página
const ENLACES = [
  { href: '#problema', texto: 'El problema' },
  { href: '#como-funciona', texto: 'Cómo funciona' },
  { href: '#demo', texto: 'La demo' },
  { href: '#cartel', texto: 'Cartel' },
  { href: '#faq', texto: 'Dudas' },
]

// Menú fijo arriba: logo, enlaces, tema claro/oscuro, «Probar la demo» y «Avísame»; en el móvil, menú desplegable
function Navbar({ onAbrirAvisame }) {
  const [abierto, setAbierto] = useState(false)
  const [oscuro, cambiarTema] = useTema()

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-paper/80 backdrop-blur-lg dark:border-line dark:bg-ink/75">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#inicio" className="text-2xl transition hover:opacity-80" aria-label="Akkorde-on, ir al inicio">
          <Logo />
        </a>

        <ul className="hidden items-center gap-7 text-sm font-medium lg:flex">
          {ENLACES.map((enlace) => (
            <li key={enlace.href}>
              <a href={enlace.href} className="transition hover:text-acid-deep dark:hover:text-acid">
                {enlace.texto}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={URL_DEMO}
            className="hidden rounded-chip border border-ink/20 px-4 py-2.5 text-sm font-bold transition hover:border-ink sm:inline-block dark:border-line dark:hover:border-acid"
          >
            Probar la demo
          </a>
          <button
            type="button"
            onClick={onAbrirAvisame}
            className="hidden rounded-chip bg-ink px-5 py-2.5 text-sm font-bold text-paper transition hover:scale-105 xs:inline-block dark:bg-acid dark:text-ink"
          >
            {avisame.boton}
          </button>
          {/* Cambio de tema: el icono enseña al que se pasa */}
          <button
            type="button"
            onClick={cambiarTema}
            className="grid size-10 place-items-center rounded-full border border-ink/15 transition hover:rotate-12 dark:border-line"
            aria-label={oscuro ? 'Pasar a modo claro' : 'Pasar a modo oscuro'}
          >
            {oscuro ? (
              <svg className="size-5 text-acid" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
              </svg>
            )}
          </button>
          <button
            type="button"
            onClick={() => setAbierto(!abierto)}
            className="grid size-10 place-items-center rounded-full border border-ink/15 lg:hidden dark:border-line"
            aria-controls="menu-movil"
            aria-expanded={abierto}
            aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          >
            <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {abierto ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h10" />}
            </svg>
          </button>
        </div>
      </nav>

      {/* Menú del móvil: se cierra al elegir una sección */}
      {abierto && (
        <div id="menu-movil" className="border-t border-ink/10 px-4 pb-6 lg:hidden dark:border-line">
          <ul className="flex flex-col gap-1 pt-4 font-display text-3xl uppercase">
            {ENLACES.map((enlace) => (
              <li key={enlace.href}>
                <a href={enlace.href} onClick={() => setAbierto(false)} className="block py-2">
                  {enlace.texto}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-3 xs:flex-row">
            <a href={URL_DEMO} className="rounded-chip border border-ink/20 px-6 py-3 text-center font-bold dark:border-line">
              Probar la demo
            </a>
            <button
              type="button"
              onClick={() => {
                setAbierto(false)
                onAbrirAvisame()
              }}
              className="rounded-chip bg-acid px-6 py-3 font-bold text-ink"
            >
              {avisame.boton}
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
