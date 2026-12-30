import { useCallback } from 'react'

/**
 * Tracks pointer or touch position over an element and writes CSS variables
 * for a radial copper spotlight and a subtle 3D tilt. No preventDefault, so
 * vertical touch scrolling remains completely natural.
 */
export function useSpotlight(maxTilt = 2.5) {
  const onPointerMove = useCallback(
    (e) => {
      const el = e.currentTarget
      const rect = el.getBoundingClientRect()
      const x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
      const y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height))

      el.style.setProperty('--px', `${x * 100}%`)
      el.style.setProperty('--py', `${y * 100}%`)
      el.style.setProperty('--tiltX', `${(0.5 - y) * maxTilt * 2}deg`)
      el.style.setProperty('--tiltY', `${(x - 0.5) * maxTilt * 2}deg`)
      el.classList.add('is-active')
    },
    [maxTilt]
  )

  const reset = useCallback((e) => {
    const el = e.currentTarget
    el.classList.remove('is-active')
    el.style.setProperty('--tiltX', '0deg')
    el.style.setProperty('--tiltY', '0deg')
  }, [])

  const onPointerUp = useCallback(
    (e) => {
      if (e.pointerType !== 'mouse') reset(e)
    },
    [reset]
  )

  return {
    onPointerMove,
    onPointerLeave: reset,
    onPointerCancel: reset,
    onPointerUp,
  }
}
