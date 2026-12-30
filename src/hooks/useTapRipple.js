import { useEffect } from 'react'

/** Adds a copper ripple at the touch/click point on primary buttons. */
export function useTapRipple() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const onPointerDown = (e) => {
      const target = e.target.closest(
        'button, .btn-primary, .btn-accent, .btn-secondary'
      )
      if (!target) return

      const rect = target.getBoundingClientRect()
      const size = Math.max(rect.width, rect.height) * 1.5
      const ripple = document.createElement('span')
      ripple.className = 'tap-ripple'
      ripple.style.width = `${size}px`
      ripple.style.height = `${size}px`
      ripple.style.left = `${e.clientX - rect.left}px`
      ripple.style.top = `${e.clientY - rect.top}px`

      if (getComputedStyle(target).position === 'static') {
        target.style.position = 'relative'
      }

      target.appendChild(ripple)
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true })
    }

    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [])
}
