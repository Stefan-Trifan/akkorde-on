import { cifra, encuesta, problema } from '../data/textos.js'
import { useContador } from './efectos.js'

// ---------- Constantes ----------
// «269,30 €» → 269.3, para que el contador suba hasta ahí
const CIFRA_FINAL = Number.parseFloat(cifra.despues.replace(',', '.'))

// El problema: Valentino (la persona del kit), la cifra de la OCU que sube sola y la encuesta propia
function Problem() {
  const [refCifra, valor] = useContador(CIFRA_FINAL)
  const [primero, ...resto] = problema.parrafos

  return (
    <section id="problema" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="flex flex-col gap-6" data-reveal>
          <p className="text-sm font-bold tracking-widest text-hot uppercase">{problema.titulo}</p>
          <h2 className="font-display text-5xl leading-none uppercase sm:text-6xl">
            Encuentras el concierto.
            <br />
            <span className="text-ink/40 dark:text-smoke/50">Ya está agotado.</span>
          </h2>
          <p className="max-w-md text-lg font-medium">{primero}</p>
          {resto.map((parrafo) => (
            <p key={parrafo} className="max-w-md text-lg text-ink/75 dark:text-smoke">
              {parrafo}
            </p>
          ))}
        </div>

        {/* La cifra es el gancho: precio oficial contra lo que llegó a costar */}
        <figure className="rounded-card border border-ink/10 bg-bone p-8 sm:p-10 dark:border-line dark:bg-coal" data-reveal>
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <p className="font-display text-4xl text-ink/40 line-through decoration-hot decoration-4 dark:text-smoke/60">{cifra.antes}</p>
            <p ref={refCifra} className="font-display text-7xl text-hot tabular-nums sm:text-8xl">
              {valor.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €
            </p>
          </div>
          <figcaption className="mt-6 flex flex-col gap-3 text-ink/75 dark:text-smoke">
            {cifra.texto}
            <a
              className="w-fit text-sm font-bold underline decoration-acid-deep underline-offset-4 dark:decoration-acid"
              href={cifra.fuente.url}
              target="_blank"
              rel="noreferrer"
            >
              Fuente: {cifra.fuente.nombre} ↗
            </a>
          </figcaption>
        </figure>
      </div>

      {/* Encuesta propia: 95 respuestas válidas */}
      <div className="mt-20 flex flex-col gap-8">
        <h3 className="font-display text-3xl uppercase sm:text-4xl" data-reveal>
          No es solo Valentino
        </h3>
        <ul className="grid gap-5 md:grid-cols-3">
          {encuesta.datos.map((dato) => (
            <li
              key={dato.texto}
              className="group rounded-card border border-ink/10 p-7 transition hover:-translate-y-1 hover:border-hot dark:border-line"
              data-reveal
            >
              <p className="font-display text-7xl text-ink transition group-hover:text-hot dark:text-paper">{dato.porcentaje}</p>
              <p className="mt-3 text-lg text-ink/75 dark:text-smoke">{dato.texto}</p>
            </li>
          ))}
        </ul>
        <p className="text-xs text-ink/50 dark:text-smoke/70">{encuesta.fuente}</p>
      </div>
    </section>
  )
}

export default Problem
