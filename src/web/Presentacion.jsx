import { PDF_PRESENTACION } from '../data/provisional.js'

// Sprint 3: la presentación en PDF; sin PDF puesto, no se pinta nada
function Presentacion() {
  if (!PDF_PRESENTACION) return null
  const url = `${import.meta.env.BASE_URL}${PDF_PRESENTACION}`

  return (
    <section id="presentacion" className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end" data-reveal>
        <div>
          <p className="text-sm font-bold tracking-widest text-acid-deep uppercase dark:text-acid">Proyectos III · Sprint 3</p>
          <h2 className="mt-3 font-display text-5xl leading-none uppercase sm:text-6xl">Nuestra presentación</h2>
        </div>
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className="w-fit rounded-chip border border-ink/20 px-6 py-3 font-bold transition hover:border-ink dark:border-line dark:hover:border-acid"
        >
          Abrir el PDF ↗
        </a>
      </div>
      <div className="mt-10 aspect-video w-full overflow-hidden rounded-card border border-ink/10 dark:border-line" data-reveal>
        <iframe src={url} title="Presentación de Akkorde-on (Sprint 3)" className="size-full" loading="lazy" />
      </div>
    </section>
  )
}

export default Presentacion
