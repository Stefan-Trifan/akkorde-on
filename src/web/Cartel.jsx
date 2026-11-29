import { useState } from 'react'
import { conciertos } from '../data/conciertos.js'
import { conciertosExtra } from '../data/conciertosExtra.js'
import { URL_DEMO } from '../rutas.js'
import { TODOS, formatearFecha, formatearPrecio, precioFinal } from '../app/formato.js'

// ---------- Constantes ----------
// Los conciertos de la demo (fechas y precios de ejemplo, como en la app)
const CARTEL = [...conciertos, ...conciertosExtra]
const GENEROS = [TODOS, ...new Set(CARTEL.map((c) => c.genero))]
// Tarjetas como mucho: el cartel entero está en la demo
const MAXIMO = 6

// El cartel: los conciertos de la demo con filtro por género; cada tarjeta abre la demo para comprar
function Cartel() {
  const [genero, setGenero] = useState(TODOS)
  const filtrados = genero === TODOS ? CARTEL : CARTEL.filter((c) => c.genero === genero)
  const visibles = filtrados.slice(0, MAXIMO)

  return (
    <section id="cartel" className="bg-ink py-24 text-paper lg:py-32 dark:bg-coal">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between" data-reveal>
          <div>
            <p className="text-sm font-bold tracking-widest text-acid uppercase">En la demo · Madrid</p>
            <h2 className="mt-3 font-display text-5xl leading-none uppercase sm:text-7xl">El cartel</h2>
          </div>
          <div className="sin-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-wrap lg:justify-end lg:px-0" role="group" aria-label="Filtrar por género">
            {GENEROS.map((opcion) => (
              <button
                key={opcion}
                type="button"
                onClick={() => setGenero(opcion)}
                aria-pressed={genero === opcion}
                className={`shrink-0 rounded-chip border px-4 py-2 text-sm font-bold transition ${
                  genero === opcion ? 'border-acid bg-acid text-ink' : 'border-line text-paper hover:border-acid'
                }`}
              >
                {opcion}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibles.map((concierto) => (
            <li key={concierto.id}>
              <a
                href={URL_DEMO}
                className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-coal transition hover:-translate-y-1 hover:border-acid dark:bg-ink"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={concierto.imagen}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 right-4 rounded-chip bg-ink/80 px-3 py-1 text-xs font-bold tracking-wider text-acid uppercase backdrop-blur">
                    {concierto.genero}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-1 p-6">
                  <p className="text-sm font-bold text-acid uppercase">
                    {formatearFecha(concierto.fecha)} · {concierto.hora}
                  </p>
                  <h3 className="font-display text-3xl uppercase">{concierto.nombre}</h3>
                  <p className="text-smoke">{concierto.sala}</p>
                  <div className="mt-auto flex items-center justify-between pt-5">
                    <p>
                      <span className="font-display text-3xl">{formatearPrecio(precioFinal(concierto.precio))}</span>
                      <span className="ml-2 text-xs text-smoke">todo incluido</span>
                    </p>
                    <span className="rounded-chip bg-acid px-4 py-2 text-sm font-bold text-ink transition group-hover:scale-105">Comprar</span>
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs text-smoke">Artistas y salas reales; fechas y precios de ejemplo para la demo.</p>
          <a href={URL_DEMO} className="rounded-chip border border-line px-6 py-3 font-bold transition hover:border-acid">
            Ver el cartel entero en la demo ({CARTEL.length}) →
          </a>
        </div>
      </div>
    </section>
  )
}

export default Cartel
