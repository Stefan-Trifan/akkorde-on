import { comoFunciona, solucion } from '../data/textos.js'

// Cómo funciona: la solución en una frase y los 4 pasos para comprar
function HowItWorks() {
  return (
    <section id="como-funciona" className="border-y border-ink/10 bg-bone/60 py-24 lg:py-32 dark:border-line dark:bg-coal/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end" data-reveal>
          <div>
            <p className="text-sm font-bold tracking-widest text-acid-deep uppercase dark:text-acid">{solucion.titulo}</p>
            <h2 className="mt-3 font-display text-5xl leading-none uppercase sm:text-6xl">
              Del móvil
              <br />a la primera fila
            </h2>
          </div>
          <ul className="flex max-w-md flex-col gap-1 text-ink/75 dark:text-smoke">
            {solucion.beneficios.map((beneficio) => (
              <li key={beneficio.titulo}>
                <strong className="text-ink dark:text-paper">{beneficio.titulo}.</strong> {beneficio.texto}
              </li>
            ))}
          </ul>
        </div>

        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {comoFunciona.map((paso) => (
            <li
              key={paso.paso}
              className="group flex flex-col gap-4 rounded-card border border-ink/10 bg-paper p-7 transition hover:-translate-y-1 hover:border-ink dark:border-line dark:bg-ink dark:hover:border-acid"
              data-reveal
            >
              <span className="font-display text-6xl text-outline text-ink/30 transition group-hover:text-acid-deep dark:text-smoke/40 dark:group-hover:text-acid">
                {String(paso.paso).padStart(2, '0')}
              </span>
              <h3 className="text-xl font-bold">{paso.titulo}</h3>
              <p className="text-ink/70 dark:text-smoke">{paso.texto}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-center text-ink/70 dark:text-smoke" data-reveal>
          ¿Al final no puedes ir? Revende tu entrada <strong className="text-ink dark:text-paper">al mismo precio que pagaste</strong>.
        </p>
      </div>
    </section>
  )
}

export default HowItWorks
