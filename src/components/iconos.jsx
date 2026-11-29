// Iconos de la interfaz (SVG en línea, estilo Tabler Icons «outline»).
// Trazos de https://tabler.io/icons (licencia MIT). Usan currentColor: el color
// y el tamaño se controlan con clases de Tailwind (p. ej. className="h-5 w-5 text-suave").
import { salas, TIPO_DISCOTECA } from '../data/salas.js'

// Base común: viewBox 24, trazo redondeado, hereda el color del texto
function Svg({ children, className = 'h-5 w-5', strokeWidth = 2, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  )
}

export function IconInicio(props) {
  return (
    <Svg {...props}>
      <path d="M5 12l-2 0l9 -9l9 9l-2 0" />
      <path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7" />
      <path d="M9 21v-6a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v6" />
    </Svg>
  )
}

export function IconBuscar(props) {
  return (
    <Svg {...props}>
      <path d="M3 10a7 7 0 1 0 14 0a7 7 0 1 0 -14 0" />
      <path d="M21 21l-6 -6" />
    </Svg>
  )
}

export function IconEntrada(props) {
  return (
    <Svg {...props}>
      <path d="M15 5l0 2" />
      <path d="M15 11l0 2" />
      <path d="M15 17l0 2" />
      <path d="M5 5h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-3a2 2 0 0 0 0 -4v-3a2 2 0 0 1 2 -2" />
    </Svg>
  )
}

export function IconAmigos(props) {
  return (
    <Svg {...props}>
      <path d="M5 7a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" />
      <path d="M3 21v-2a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4v2" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      <path d="M21 21v-2a4 4 0 0 0 -3 -3.85" />
    </Svg>
  )
}

export function IconCampana(props) {
  return (
    <Svg {...props}>
      <path d="M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6" />
      <path d="M9 17v1a3 3 0 0 0 6 0v-1" />
    </Svg>
  )
}

export function IconCampanaOff(props) {
  return (
    <Svg {...props}>
      <path d="M9.346 5.353c.21 -.129 .428 -.246 .654 -.353a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3m-1 3h-13a4 4 0 0 0 2 -3v-3a6.996 6.996 0 0 1 1.273 -3.707" />
      <path d="M9 17v1a3 3 0 0 0 6 0v-1" />
      <path d="M3 3l18 18" />
    </Svg>
  )
}

// Concierto / artista (micrófono)
export function IconMic(props) {
  return (
    <Svg {...props}>
      <path d="M15 12.9a5 5 0 1 0 -3.902 -3.9" />
      <path d="M15 12.9l-3.902 -3.899l-7.513 8.584a2 2 0 1 0 2.827 2.83l8.588 -7.515" />
    </Svg>
  )
}

// Fiesta / discoteca (copa)
export function IconFiesta(props) {
  return (
    <Svg {...props}>
      <path d="M8 21h8" />
      <path d="M12 15v6" />
      <path d="M5 5a7 2 0 1 0 14 0a7 2 0 1 0 -14 0" />
      <path d="M5 5v.388c0 .432 .126 .853 .362 1.206l5 7.509c.633 .951 1.88 1.183 2.785 .517c.191 -.141 .358 -.316 .491 -.517l5 -7.509c.236 -.353 .362 -.774 .362 -1.206v-.388" />
    </Svg>
  )
}

export function IconDestacado(props) {
  return (
    <Svg {...props}>
      <path d="M16 18a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m0 -12a2 2 0 0 1 2 2a2 2 0 0 1 2 -2a2 2 0 0 1 -2 -2a2 2 0 0 1 -2 2m-7 12a6 6 0 0 1 6 -6a6 6 0 0 1 -6 -6a6 6 0 0 1 -6 6a6 6 0 0 1 6 6" />
    </Svg>
  )
}

export function IconPin(props) {
  return (
    <Svg {...props}>
      <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
      <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0" />
    </Svg>
  )
}

// Icono según el tipo de local: copa para discotecas, micrófono para salas
export function IconoLocal({ nombre, ...props }) {
  return salas[nombre]?.tipo === TIPO_DISCOTECA ? <IconFiesta {...props} /> : <IconMic {...props} />
}
