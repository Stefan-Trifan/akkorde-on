import { conciertos } from '../data/conciertos.js'
import { conciertosExtra } from '../data/conciertosExtra.js'

// ---------- Constantes ----------
// Géneros de los conciertos de la demo, sin repetir
const GENEROS = [...new Set([...conciertos, ...conciertosExtra].map((c) => c.genero))]

// Cinta de géneros que se desliza sola; va dos veces para que el bucle no dé saltos
function Marquee() {
  const vuelta = GENEROS.flatMap((genero) => [genero, '✦'])

  return (
    <div className="-rotate-1 overflow-hidden border-y-2 border-ink bg-ink py-4 text-acid dark:border-acid" aria-hidden="true">
      <div className="flex w-max gap-10 font-display text-3xl uppercase motion-safe:animate-marquee sm:text-4xl">
        {[...vuelta, ...vuelta].map((texto, i) => (
          <span key={i}>{texto}</span>
        ))}
      </div>
    </div>
  )
}

export default Marquee
