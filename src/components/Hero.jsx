import React, { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useInView } from '../hooks/useInView'
import { highlightedProjects } from '../data/projects'
import RevealWords from './RevealWords'

const Hero = () => {
  const [ref, visible] = useInView(0.05)
  const sectionRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = null
    const update = () => {
      frame = null
      const p = Math.min(1, Math.max(0, window.scrollY / window.innerHeight))
      sectionRef.current?.style.setProperty('--p', String(p))
    }
    const onScroll = () => {
      if (frame == null) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame != null) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[100svh] pt-28 px-4 pb-6 md:pt-28 md:px-8 md:pb-8 flex flex-col bg-canvas bg-hero-glow"
    >
      <div className="absolute inset-0 grain pointer-events-none" aria-hidden />

      <div
        ref={ref}
        className={`relative z-10 flex-1 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-4 md:grid-rows-[auto_auto_auto] gap-4 reveal ${
          visible ? 'visible' : ''
        }`}
      >
        {/* Main Statement Box - Spans 3 cols */}
        <div
          style={{ '--depth': '-10px' }}
          className="md:col-span-3 md:row-span-2 border border-line bg-surface p-8 md:p-10 flex flex-col justify-between gap-8 parallax-layer hover:border-line-strong group"
        >
          <div className="flex items-center justify-between gap-4">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-ink-faint">
              01 / Vision
            </span>
            <a
              href="/Barnabas_Resume.pdf"
              download="Barnabas_Resume.pdf"
              className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.2em] text-accent hover:text-accent-hover transition-colors duration-300"
            >
              Resume (PDF) →
            </a>
          </div>
          <div className="border-t border-line pt-8">
            <RevealWords
              as="h1"
              className="font-serif text-[2.6rem] md:text-6xl lg:text-[4.5rem] text-ink leading-[1.05] tracking-tight"
              lines={[
                [{ text: 'Engineering products for' }],
                [{ text: 'web, mobile, & blockchain.', className: 'italic text-accent' }],
              ]}
            />
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono uppercase tracking-[0.14em] text-ink-faint">
            <span className="text-ink-muted">Trusted by</span>
            <span>Benue SEMA</span>
            <span className="text-line-strong">/</span>
            <span>Divine Mandate</span>
            <span className="text-line-strong">/</span>
            <span>Elysian Beddings</span>
            <span className="text-line-strong">/</span>
            <span>IO Fellowship</span>
          </div>
        </div>

        {/* Availability Box */}
        <div
          style={{ '--depth': '8px' }}
          className="border border-line bg-surface p-8 flex flex-col justify-between gap-10 parallax-layer hover:border-line-strong"
        >
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-ink-faint">
            02 / Status
          </span>
          <div className="flex flex-col items-start gap-4">
            <span className="relative flex h-3 w-3" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-accent" />
            </span>
            <div>
              <h3 className="font-bold text-ink text-lg">Available</h3>
              <p className="text-sm text-ink-muted mt-1 leading-relaxed">
                Open to new full-time and contract opportunities.
              </p>
            </div>
          </div>
        </div>

        {/* Location Box */}
        <div
          style={{ '--depth': '14px' }}
          className="border border-line bg-surface p-8 flex flex-col justify-between gap-10 parallax-layer hover:border-line-strong overflow-hidden relative"
        >
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-ink via-transparent to-transparent pointer-events-none" />
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-ink-faint relative z-10">
            03 / Location
          </span>
          <div className="relative z-10">
            <h3 className="font-bold text-ink text-xl">Jos, Nigeria</h3>
            <p className="text-sm text-ink-muted mt-1">Remote worldwide</p>
          </div>
        </div>

        {/* About Box - Spans 2 cols */}
        <div
          style={{ '--depth': '-6px' }}
          className="md:col-span-2 border border-line bg-surface p-8 md:p-10 flex flex-col justify-start gap-8 parallax-layer hover:border-line-strong"
        >
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-ink-faint">
            04 / About
          </span>
          <p className="text-xl md:text-2xl text-ink-muted leading-relaxed font-medium">
            I&apos;m <span className="text-ink font-bold">Barnabas Lapshak</span>. I build web apps, mobile apps, and smart contracts across Base, Solana, and Starknet. <br className="hidden md:block" />
            <span className="text-ink-soft">Solidity, Cairo, React, and Node.js.</span>
          </p>
        </div>

        {/* Trust & Actions - Spans 2 cols */}
        <div className="md:col-span-2 grid grid-rows-2 gap-4">
          {/* Flagship work highlight */}
          <div
            style={{ '--depth': '10px' }}
            className="border border-line bg-surface p-6 flex flex-col justify-between parallax-layer hover:border-line-strong"
          >
            <div className="flex items-center justify-between gap-4 mb-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-ink-faint">
                05 / Best work
              </span>
              <a
                href="#projects"
                className="text-[11px] font-mono uppercase tracking-[0.18em] text-accent hover:text-accent-hover transition-colors"
              >
                All case studies →
              </a>
            </div>
            <ul className="divide-y divide-line">
              {highlightedProjects.map((project, i) => (
                <li key={project.id}>
                  <a
                    href={`#${project.slug}`}
                    className="group flex items-center justify-between gap-3 py-2 transition-colors"
                  >
                    <span className="flex items-baseline gap-3 min-w-0">
                      <span className="font-mono text-[10px] text-accent shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="text-sm font-semibold text-ink group-hover:text-accent transition-colors truncate">
                        {project.title}
                      </span>
                      <span className="hidden xl:inline text-xs text-ink-faint truncate">
                        — {project.highlight}
                      </span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-ink-faint group-hover:text-accent transition-colors shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Action buttons inside bento */}
          <div className="flex gap-4">
            <a
              href="#projects"
              className="flex-1 border border-line bg-ink text-canvas flex flex-col items-center justify-center p-5 hover:bg-ink-soft transition-all active:scale-[0.98] group"
            >
              <span className="inline-flex items-center gap-2 font-bold text-lg">
                See case studies
                <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </span>
              <span className="text-xs text-canvas/70 mt-1 uppercase tracking-widest font-mono">
                Problem → Impact → Value
              </span>
            </a>
            <a
              href="https://github.com/primexk5"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 border border-line bg-surface text-ink flex flex-col items-center justify-center p-5 hover:bg-line/50 transition-all active:scale-[0.98]"
            >
              <ArrowUpRight className="w-5 h-5 mb-1 text-ink-muted" />
              <span className="font-bold">GitHub</span>
            </a>
          </div>
        </div>
      </div>

      <a
        href="#projects"
        aria-label="Scroll to work"
        className="hidden md:flex flex-col items-center gap-2.5 pt-8 text-ink-faint hover:text-ink transition-colors duration-300"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="h-10 w-px bg-gradient-to-b from-ink-faint to-transparent" />
      </a>
    </section>
  )
}

export default Hero
