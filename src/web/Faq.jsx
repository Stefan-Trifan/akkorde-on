import { faq } from '../data/provisional.js'

// Preguntas frecuentes: details/summary nativo (accesible sin JS); la abierta se pinta en lima
function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-24 sm:px-6 lg:py-32">
      <h2 className="text-center font-display text-5xl leading-none uppercase sm:text-6xl" data-reveal>
        Dudas
      </h2>
      <div className="mt-12 flex flex-col gap-3">
        {faq.map((item) => (
          <details
            key={item.pregunta}
            className="group rounded-card border border-ink/10 bg-bone p-6 open:bg-acid open:text-ink dark:border-line dark:bg-coal dark:open:bg-acid"
            data-reveal
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
              {item.pregunta}
              <span className="text-2xl transition group-open:rotate-45" aria-hidden="true">
                +
              </span>
            </summary>
            <p className="mt-4">{item.respuesta}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export default Faq
