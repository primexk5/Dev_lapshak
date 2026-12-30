import React from 'react'
import { useScrollProgress } from '../hooks/useScrollProgress'

const chapters = [
  { id: 'home', label: 'Intro' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

const ScrollRail = () => {
  const { progress, active } = useScrollProgress()

  return (
    <>
      {/* Hairline reading progress across the top, visible on every screen */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 z-[120] h-[2px] bg-accent/80 transition-[width] duration-150 ease-out"
        style={{ width: `${progress * 100}%` }}
      />

      {/* Chapter rail in the desktop gutter */}
      <aside
        aria-label="Page chapters"
        className="fixed left-5 top-1/2 -translate-y-1/2 z-40 hidden xl:block"
      >
        <div className="relative flex flex-col justify-between h-56">
          <span
            aria-hidden="true"
            className="absolute left-[3px] top-0 bottom-0 w-px bg-line"
          />
          <span
            aria-hidden="true"
            className="absolute left-[3px] top-0 w-px bg-accent transition-[height] duration-150 ease-out"
            style={{ height: `${progress * 100}%` }}
          />
          {chapters.map((chapter) => {
            const isActive = active === chapter.id
            return (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                aria-label={`Go to ${chapter.label}`}
                aria-current={isActive ? 'location' : undefined}
                className="group relative z-10 flex items-center gap-3"
              >
                <span
                  className={`h-[7px] w-[7px] rounded-full transition-all duration-300 ${
                    isActive
                      ? 'bg-accent scale-150 shadow-glow'
                      : 'bg-line-strong group-hover:bg-accent'
                  }`}
                />
                <span
                  className={`font-mono text-[9px] uppercase tracking-[0.2em] transition-all duration-300 ${
                    isActive
                      ? 'text-accent opacity-100'
                      : 'text-ink-faint opacity-0 group-hover:opacity-100'
                  }`}
                >
                  {chapter.label}
                </span>
              </a>
            )
          })}
        </div>
      </aside>
    </>
  )
}

export default ScrollRail
