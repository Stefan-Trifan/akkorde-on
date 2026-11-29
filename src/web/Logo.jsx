// Logo de Akkorde-on: isotipo «el pliegue» (A con la cara derecha doblada y el punto «on»)
// + logotipo con «-on» en lima, como en la propuesta de branding

// Solo el simbolo. Las caras usan currentColor: sirve en fondo oscuro y claro
export function Isotipo({ className = 'size-9' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d="M50 4 50 58 32 94H4Z" fill="currentColor" />
      <path d="M50 4 96 94H68L50 58Z" fill="currentColor" opacity="0.78" />
      <circle cx="50" cy="81" r="6.5" className="fill-acid-deep dark:fill-acid" />
    </svg>
  )
}

// Simbolo + nombre. «claro» = sobre fondo lima, donde el punto y el -on van en negro
function Logo({ className = '', claro = false }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Isotipo className="size-[1.35em]" />
      <span className="font-sans font-bold tracking-tight">
        akkorde<span className={claro ? '' : 'text-acid-deep dark:text-acid'}>-on</span>
      </span>
    </span>
  )
}

export default Logo
