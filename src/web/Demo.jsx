import { novedades } from '../data/textos.js'
import { conciertos } from '../data/conciertos.js'
import { URL_DEMO } from '../rutas.js'
import { formatearFecha, formatearPrecio, precioFinal } from '../app/formato.js'
import { Isotipo } from './Logo.jsx'

// ---------- Constantes ----------
// Conciertos que salen en la pantalla del móvil de adorno
const EN_PANTALLA = conciertos.slice(1, 4)

// Sprint 3: el MVP en 4 beneficios, un móvil con la app y el botón para abrir la demo de verdad
function Demo() {
  return (
    <section id="demo" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
      <div className="grid items-center gap-14 lg:grid-cols-[1fr_auto]">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-4" data-reveal>
            <p className="text-sm font-bold tracking-widest text-acid-deep uppercase dark:text-acid">MVP funcionando</p>
            <h2 className="font-display text-5xl leading-none uppercase sm:text-7xl">{novedades.titulo}</h2>
            <p className="max-w-xl text-lg text-ink/75 dark:text-smoke">{novedades.subtitulo}</p>
          </div>

          <ul className="grid gap-5 sm:grid-cols-2">
            {novedades.puntos.map((punto, i) => (
              <li
                key={punto.titulo}
                className="flex gap-4 rounded-card border border-ink/10 p-6 transition hover:border-ink dark:border-line dark:hover:border-acid"
                data-reveal
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-acid font-display text-lg text-ink">{i + 1}</span>
                <div>
                  <h3 className="font-bold">{punto.titulo}</h3>
                  <p className="mt-1 text-ink/70 dark:text-smoke">{punto.texto}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 xs:flex-row xs:items-center" data-reveal>
            <a href={URL_DEMO} className="rounded-chip bg-ink px-8 py-4 text-center font-bold text-paper transition hover:scale-105 dark:bg-acid dark:text-ink">
              Abrir la demo →
            </a>
            <p className="text-sm text-ink/60 dark:text-smoke">En el móvil, «Añadir a pantalla de inicio» y la tienes como app.</p>
          </div>
        </div>

        {/* Móvil de adorno con la pantalla de inicio de la app; todo él lleva a la demo */}
        <a
          href={URL_DEMO}
          className="mx-auto block w-[280px] rotate-[-4deg] rounded-[2.75rem] border-[10px] border-ink bg-ink p-1 shadow-2xl transition duration-500 hover:rotate-0 dark:border-line"
          aria-label="Abrir la demo de Akkorde-on"
          data-reveal
        >
          <div className="flex h-[540px] flex-col gap-3 overflow-hidden rounded-[2rem] bg-fondo p-4 text-texto">
            <div className="mx-auto h-5 w-24 rounded-full bg-ink" />
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-bold text-paper">
                <Isotipo className="size-6" />
                <span>
                  akkorde<span className="text-acid">-on</span>
                </span>
              </span>
              <span className="rounded-chip bg-acid/15 px-2 py-1 text-[10px] font-bold text-acid">Madrid</span>
            </div>
            <p className="font-display text-2xl leading-none text-paper uppercase">Esta semana</p>
            {EN_PANTALLA.map((concierto) => (
              <div key={concierto.id} className="overflow-hidden rounded-2xl bg-superficie">
                <img src={concierto.imagen} alt="" className="h-16 w-full object-cover" />
                <div className="flex items-center justify-between gap-2 p-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold">{concierto.nombre}</p>
                    <p className="truncate text-[11px] text-suave">
                      {formatearFecha(concierto.fecha)} · {concierto.sala}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-chip bg-acid px-2.5 py-1 text-xs font-bold text-ink">
                    {formatearPrecio(precioFinal(concierto.precio))}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </a>
      </div>
    </section>
  )
}

export default Demo
