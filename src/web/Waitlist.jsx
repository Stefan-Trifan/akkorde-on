import { avisame } from '../data/textos.js'

// Llamada final: bloque lima con sello giratorio. El botón abre el formulario de Tally (el mismo de la app)
function Waitlist({ onAbrirAvisame }) {
  return (
    <section id="avisame" className="px-4 pb-24 sm:px-6">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-card bg-acid px-6 py-16 text-ink sm:px-12 lg:py-24" data-reveal>
        {/* Sello con texto en círculo */}
        <svg className="absolute -top-10 -right-10 hidden size-56 opacity-90 md:block" viewBox="0 0 200 200" aria-hidden="true">
          <defs>
            <path id="circulo-sello" d="M100,100 m-75,0 a75,75 0 1,1 150,0 a75,75 0 1,1 -150,0" />
          </defs>
          <g className="origin-center [transform-box:fill-box] motion-safe:animate-spin-slow">
            <text className="fill-ink font-display text-[19px] tracking-[0.2em] uppercase">
              <textPath href="#circulo-sello">Sin reventa ✦ Sin estafas ✦ Sin cargos ✦</textPath>
            </text>
          </g>
        </svg>

        <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
          <h2 className="font-display text-5xl leading-[0.9] uppercase sm:text-7xl lg:text-8xl">
            Sé de
            <br />
            los primeros
          </h2>
          <div className="flex flex-col gap-4 md:pr-36">
            <p className="text-lg font-bold">{avisame.subtitulo}</p>
            <button
              type="button"
              onClick={onAbrirAvisame}
              className="w-fit rounded-chip bg-ink px-10 py-4 text-lg font-bold text-acid transition hover:scale-105"
            >
              {avisame.boton}
            </button>
            <p className="text-sm font-medium opacity-70">Solo te escribimos cuando abramos en Madrid.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Waitlist
