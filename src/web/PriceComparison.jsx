import { comparativa } from '../data/provisional.js'
import { formatearPrecio, precioFinal } from '../app/formato.js'

// Comparativa del precio final de una misma entrada: Akkorde-on frente a otras webs.
// Las barras crecen al aparecer (data-reveal + origin-left)
function PriceComparison() {
  const filas = [{ plataforma: 'Akkorde-on', precioFinal: precioFinal(comparativa.precioBase) }, ...comparativa.otras]
  const maximo = Math.max(...filas.map((fila) => fila.precioFinal))

  return (
    <section id="precios" className="mx-auto max-w-5xl px-4 py-24 sm:px-6 lg:py-32">
      <div className="flex flex-col gap-4" data-reveal>
        <p className="text-sm font-bold tracking-widest text-hot uppercase">Mismo concierto</p>
        <h2 className="font-display text-5xl leading-none uppercase sm:text-6xl">La misma entrada, otro precio</h2>
        <p className="max-w-xl text-lg text-ink/75 dark:text-smoke">{comparativa.entrada}: lo que pagas al final, con todos los gastos.</p>
      </div>

      <ul className="mt-12 flex flex-col gap-6">
        {filas.map((fila) => {
          const nuestra = fila.plataforma === 'Akkorde-on'
          return (
            <li key={fila.plataforma} className="flex flex-col gap-2" data-reveal>
              <div className="flex items-baseline justify-between">
                <span className="text-lg font-bold">{fila.plataforma}</span>
                <span className={`font-display text-4xl ${nuestra ? 'text-acid-deep dark:text-acid' : 'text-hot'}`}>
                  {formatearPrecio(fila.precioFinal)}
                </span>
              </div>
              <div className="h-5 overflow-hidden rounded-chip bg-bone dark:bg-coal">
                <div
                  className={`h-full rounded-chip ${nuestra ? 'bg-acid' : 'bg-hot'}`}
                  style={{ width: `${Math.max((fila.precioFinal / maximo) * 100, 4)}%` }}
                />
              </div>
            </li>
          )
        })}
      </ul>
      <p className="mt-6 text-xs text-ink/50 dark:text-smoke/70">
        Fuente:{' '}
        {comparativa.otras.map((fila) => (
          <a key={fila.plataforma} href={fila.fuente.url} target="_blank" rel="noreferrer" className="mr-2 underline">
            {fila.fuente.nombre}
            {fila.fuente.fecha && ` (${fila.fuente.fecha})`}
          </a>
        ))}
      </p>
    </section>
  )
}

export default PriceComparison
