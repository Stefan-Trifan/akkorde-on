import { avisame, inicio } from '../data/textos.js'
import { conciertos } from '../data/conciertos.js'
import { URL_DEMO } from '../rutas.js'
import { GASTOS_GESTION, formatearFecha, formatearPrecio, precioFinal } from '../app/formato.js'
import QrRedondeado from '../components/QrRedondeado.jsx'

// ---------- Constantes ----------
// Concierto de la entrada de ejemplo: el primero de la demo
const EJEMPLO = conciertos[0]

// Inicio: eslogan en grande, qué es, botones, 3 datos y una entrada de la demo como «foto de producto»
function Hero({ onAbrirAvisame }) {
  return (
    <section id="inicio" className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36 lg:pb-24">
      {/* Halo de luz de escenario detrás del titular + grano */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -z-10 size-[42rem] -translate-x-1/2 rounded-full bg-acid/30 blur-3xl motion-safe:animate-glow dark:bg-acid/15" />
      <div className="grain pointer-events-none absolute inset-0 -z-10 opacity-[0.07] mix-blend-overlay" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col items-start gap-7">
          <p className="inline-flex items-center gap-2 rounded-chip border border-ink/15 bg-paper px-4 py-1.5 text-xs font-bold tracking-widest uppercase motion-safe:animate-rise dark:border-line dark:bg-coal">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-hot opacity-75 motion-safe:animate-ping" />
              <span className="relative size-2 rounded-full bg-hot" />
            </span>
            Madrid · demo abierta
          </p>

          <h1 className="font-display text-5xl leading-[0.9] uppercase xs:text-6xl sm:text-8xl lg:text-7xl xl:text-8xl 2xl:text-9xl">
            <span className="block motion-safe:animate-rise anim-delay-100">Los acordes</span>
            <span className="block text-outline motion-safe:animate-rise anim-delay-200">de hoy</span>
            <span className="block motion-safe:animate-rise anim-delay-300">
              <mark className="inline-block bg-acid px-2 pt-1 leading-[0.85] text-ink">no se</mark> repiten
            </span>
          </h1>

          <p className="max-w-lg text-lg text-ink/75 motion-safe:animate-rise anim-delay-450 dark:text-smoke">{inicio.queEs}</p>

          <div className="flex w-full flex-col gap-3 motion-safe:animate-rise anim-delay-550 xs:w-auto xs:flex-row">
            <a href={URL_DEMO} className="rounded-chip bg-acid px-7 py-4 text-center font-bold text-ink shadow-glow transition hover:-translate-y-0.5">
              Probar la demo
            </a>
            <button
              type="button"
              onClick={onAbrirAvisame}
              className="rounded-chip border border-ink/20 px-7 py-4 text-center font-bold transition hover:border-ink dark:border-line dark:hover:border-acid"
            >
              {avisame.boton} →
            </button>
          </div>

          <dl className="grid w-full max-w-lg grid-cols-3 gap-4 border-t border-ink/10 pt-6 motion-safe:animate-rise anim-delay-650 dark:border-line">
            <div>
              <dt className="text-xs text-ink/60 uppercase dark:text-smoke">Gastos</dt>
              <dd className="font-display text-3xl">{formatearPrecio(GASTOS_GESTION)}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink/60 uppercase dark:text-smoke">QR</dt>
              <dd className="font-display text-3xl">Único</dd>
            </div>
            <div>
              <dt className="text-xs text-ink/60 uppercase dark:text-smoke">Reventa</dt>
              <dd className="font-display text-3xl">Al precio</dd>
            </div>
          </dl>
        </div>

        {/* Entrada tal y como sale en la demo */}
        <div className="relative mx-auto w-full max-w-[20rem] motion-safe:animate-rise anim-delay-400 xs:max-w-sm">
          <div className="drop-shadow-2xl motion-safe:animate-float">
            <article className="ticket relative rotate-2 rounded-card sm:rotate-3 bg-acid p-7 text-ink transition duration-500 hover:rotate-0">
              <header className="flex items-start justify-between gap-3">
                <p className="text-xs font-bold tracking-widest uppercase">Akkorde-on · Entrada</p>
                <p className="rounded-chip bg-ink px-3 py-1 text-xs font-bold text-acid uppercase">{formatearFecha(EJEMPLO.fecha)}</p>
              </header>
              <h2 className="mt-6 font-display text-5xl leading-none uppercase">{EJEMPLO.nombre}</h2>
              <p className="mt-2 text-sm font-medium">
                {EJEMPLO.sala} · Madrid · {EJEMPLO.hora}
              </p>

              <div className="my-6 border-t-2 border-dashed border-ink/40" />

              <div className="flex items-end justify-between gap-4">
                <QrRedondeado valor={`AKK-${EJEMPLO.id}-ejemplo`} tamano={96} etiqueta="QR de una entrada de ejemplo" />
                <div className="text-right">
                  <p className="text-xs uppercase">Pagas</p>
                  <p className="font-display text-4xl">{formatearPrecio(precioFinal(EJEMPLO.precio))}</p>
                  <p className="text-xs">
                    {formatearPrecio(EJEMPLO.precio)} + {formatearPrecio(GASTOS_GESTION)} de gastos
                  </p>
                </div>
              </div>
            </article>
          </div>
          <p className="mt-6 text-center text-xs text-ink/50 dark:text-smoke/70">Entrada de ejemplo de la demo</p>
        </div>
      </div>
    </section>
  )
}

export default Hero
