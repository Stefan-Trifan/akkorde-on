import { useEffect, useRef, useState } from 'react'

// Aparecer al hacer scroll: marca con .is-visible cada [data-reveal] cuando entra en pantalla.
// Los que entran a la vez (una fila de tarjetas) salen escalonados, 90 ms entre uno y otro
export function useReveal(dependencias = []) {
  useEffect(() => {
    const elementos = document.querySelectorAll('[data-reveal]:not(.is-visible)')
    if (!('IntersectionObserver' in window)) {
      elementos.forEach((el) => el.classList.add('is-visible'))
      return undefined
    }
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas
          .filter((entrada) => entrada.isIntersecting)
          .forEach((entrada, i) => {
            entrada.target.style.animationDelay = `${i * 90}ms`
            entrada.target.classList.add('is-visible')
            observador.unobserve(entrada.target) // solo la primera vez
          })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    elementos.forEach((el) => observador.observe(el))
    return () => observador.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencias)
}

// Numero que sube de 0 a «hasta» cuando se ve (la cifra de la OCU). Con «reducir movimiento», sale directo
export function useContador(hasta, duracion = 1400) {
  const ref = useRef(null)
  // sin animacion posible, se empieza ya en el valor final
  const [sinAnimar] = useState(
    () => matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window),
  )
  const [valor, setValor] = useState(sinAnimar ? hasta : 0)

  useEffect(() => {
    const el = ref.current
    if (!el || sinAnimar) return undefined
    let frame
    const observador = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting) return
      observador.disconnect()
      const inicio = performance.now()
      const paso = (ahora) => {
        const t = Math.min((ahora - inicio) / duracion, 1)
        setValor(hasta * (1 - (1 - t) ** 3)) // frena al final
        if (t < 1) frame = requestAnimationFrame(paso)
      }
      frame = requestAnimationFrame(paso)
    })
    observador.observe(el)
    return () => {
      observador.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [hasta, duracion, sinAnimar])

  return [ref, valor]
}

// Modo claro/oscuro: cambia .dark en <html> y lo guarda (en privado puede fallar: cambia igual)
export function useTema() {
  const [oscuro, setOscuro] = useState(() => document.documentElement.classList.contains('dark'))

  function cambiar() {
    const nuevo = !oscuro
    document.documentElement.classList.toggle('dark', nuevo)
    try {
      localStorage.setItem('tema', nuevo ? 'dark' : 'light')
    } catch {
      // sin localStorage: no se recuerda, pero cambia
    }
    setOscuro(nuevo)
  }

  return [oscuro, cambiar]
}
