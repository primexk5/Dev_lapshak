import { useEffect, useState } from 'react'

const SECTIONS = ['home', 'projects', 'skills', 'about', 'contact']

export function useScrollProgress() {
  const [state, setState] = useState({ progress: 0, active: 'home' })

  useEffect(() => {
    let frame = null

    const update = () => {
      frame = null
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const progress =
        scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0

      const pivot = window.innerHeight * 0.35
      let active = 'home'
      for (const id of SECTIONS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= pivot) active = id
      }

      setState((prev) =>
        prev.progress === progress && prev.active === active
          ? prev
          : { progress, active }
      )
    }

    const onScroll = () => {
      if (frame == null) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame != null) window.cancelAnimationFrame(frame)
    }
  }, [])

  return state
}
