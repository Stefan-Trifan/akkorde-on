import { validacion } from '../data/textos.js'

// Sprint 3: citas literales de las entrevistas con clientes reales. Sin citas, la sección no sale
function Testimonials() {
  if (validacion.citas.length === 0) return null

  return (
    <section id="validacion" className="border-y border-ink/10 bg-bone/60 py-24 lg:py-32 dark:border-line dark:bg-coal/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="font-display text-5xl leading-none uppercase sm:text-6xl" data-reveal>
          {validacion.titulo}
        </h2>
        <ul className="mt-12 grid gap-5 md:grid-cols-2">
          {validacion.citas.map((cita) => (
            <li key={cita.texto} className="relative rounded-card border border-ink/10 bg-paper p-8 dark:border-line dark:bg-ink" data-reveal>
              <span className="absolute -top-6 left-6 font-display text-8xl leading-none text-acid-deep dark:text-acid" aria-hidden="true">
                “
              </span>
              <blockquote className="text-xl font-medium">{cita.texto}</blockquote>
              <p className="mt-4 text-sm text-ink/60 dark:text-smoke">{cita.quien}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Testimonials
