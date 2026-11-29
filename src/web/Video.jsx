import { VIDEO_PROVISIONAL, VIDEO_VERTICAL, VIDEO_YOUTUBE_ID } from '../data/provisional.js'
import { avisame } from '../data/textos.js'

// Vídeo conceptual: la historia del usuario en 1 minuto. Vertical (Short) o horizontal según provisional.js
function Video({ onAbrirAvisame }) {
  const marco = VIDEO_VERTICAL ? 'aspect-[9/16] max-w-[320px]' : 'aspect-video max-w-3xl'

  return (
    <section id="video" className="relative isolate overflow-hidden border-y border-line bg-ink py-24 text-paper lg:py-32">
      <div className="pointer-events-none absolute top-1/2 right-0 -z-10 size-[30rem] translate-x-1/4 -translate-y-1/2 rounded-full bg-acid/15 blur-3xl" />
      <div className={`mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 ${VIDEO_VERTICAL ? 'lg:grid-cols-2' : ''}`}>
        <div className="flex flex-col gap-6" data-reveal>
          <p className="text-sm font-bold tracking-widest text-acid uppercase">La historia en 1 minuto</p>
          <h2 className="font-display text-5xl leading-none uppercase sm:text-7xl">
            Una noche
            <br />
            <span className="text-outline text-acid">que no se repite</span>
          </h2>
          <p className="max-w-md text-lg text-smoke">
            Así es ir a un concierto cuando la entrada deja de ser un problema. Dale al play y, si te convence, te avisamos cuando salga.
          </p>
          <button
            type="button"
            onClick={onAbrirAvisame}
            className="w-fit rounded-chip bg-acid px-7 py-4 font-bold text-ink shadow-glow transition hover:-translate-y-0.5"
          >
            {avisame.boton}
          </button>
        </div>

        <figure className="flex flex-col items-center gap-3" data-reveal>
          <div className={`w-full overflow-hidden rounded-card border-4 border-line bg-coal shadow-glow ${marco}`}>
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_YOUTUBE_ID}`}
              title="Vídeo conceptual de Akkorde-on"
              className="size-full"
              loading="lazy"
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          {VIDEO_PROVISIONAL && <figcaption className="text-xs text-smoke">Vídeo provisional</figcaption>}
        </figure>
      </div>
    </section>
  )
}

export default Video
