import { ventajas } from '../data/textos.js'
import { GASTOS_GESTION, formatearPrecio } from '../app/formato.js'

// Lo que cambia: rejilla «bento». La primera ventaja (precio justo) es la grande; las otras, al lado y debajo
function Benefits() {
  const [precio, seguras, revendedores, plan] = ventajas

  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:py-32">
      <h2 className="font-display text-5xl leading-none uppercase sm:text-6xl" data-reveal>
        Lo que cambia
      </h2>

      <div className="mt-14 grid gap-5 md:grid-cols-6">
        <article className="relative overflow-hidden rounded-card bg-acid p-8 text-ink md:col-span-4 md:row-span-2 md:p-12" data-reveal>
          <p className="text-sm font-bold tracking-widest uppercase">{precio.titulo}</p>
          <p className="mt-4 font-display text-[7rem] leading-none sm:text-[10rem]">{formatearPrecio(GASTOS_GESTION)}</p>
          <p className="mt-4 max-w-sm text-lg font-medium">{precio.texto}</p>
          {/* Barras de ecualizador decorativas */}
          <div className="absolute right-8 bottom-8 hidden h-24 items-end gap-1.5 sm:flex" aria-hidden="true">
            {['h-1/2', 'h-full', 'h-2/3', 'h-1/3', 'h-5/6'].map((alto, i) => (
              <span
                key={alto}
                className={`w-3 origin-bottom rounded-full bg-ink motion-safe:animate-eq ${alto}`}
                style={{ animationDelay: `${i * 150}ms` }}
              />
            ))}
          </div>
        </article>

        {[
          { ...seguras, icono: '🔒' },
          { ...revendedores, icono: '♻️' },
        ].map((ventaja) => (
          <article
            key={ventaja.titulo}
            className="flex flex-col gap-3 rounded-card border border-ink/10 bg-bone p-8 md:col-span-2 dark:border-line dark:bg-coal"
            data-reveal
          >
            <span className="text-3xl" aria-hidden="true">
              {ventaja.icono}
            </span>
            <h3 className="text-xl font-bold">{ventaja.titulo}</h3>
            <p className="text-ink/70 dark:text-smoke">{ventaja.texto}</p>
          </article>
        ))}

        <article
          className="flex flex-col justify-between gap-6 rounded-card bg-ink p-8 text-paper sm:flex-row sm:items-center md:col-span-6 dark:bg-paper dark:text-ink"
          data-reveal
        >
          <div>
            <h3 className="font-display text-3xl uppercase">{plan.titulo}</h3>
            <p className="mt-2 opacity-70">{plan.texto}</p>
          </div>
          <a href="#cartel" className="shrink-0 rounded-chip bg-acid px-6 py-3 text-center font-bold text-ink transition hover:scale-105">
            Ver el cartel
          </a>
        </article>
      </div>
    </section>
  )
}

export default Benefits
