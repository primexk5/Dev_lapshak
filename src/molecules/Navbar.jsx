import React, { useState, useEffect, useRef, useCallback } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const navLinks = [
  { name: 'Work', href: '#projects', section: 'projects' },
  { name: 'Skills', href: '#skills', section: 'skills' },
  { name: 'About', href: '#about', section: 'about' },
  { name: 'Resume', href: '/Barnabas_Resume.pdf', external: true },
  { name: 'Contact', href: '#contact', section: 'contact' },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const toggleRef = useRef(null)
  const closeBtnRef = useRef(null)

  const closeAndFocus = useCallback(() => {
    setIsOpen(false)
    toggleRef.current?.focus()
  }, [])

  const closeMenu = useCallback(() => setIsOpen(false), [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = ['home', 'projects', 'skills', 'about', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!sections.length || !window.IntersectionObserver) return

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (current) setActiveSection(current.target.id)
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.1, 0.25] }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = (e) => {
      if (e.matches) setIsOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    closeBtnRef.current?.focus()
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeAndFocus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen, closeAndFocus])

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${
        isOpen
          ? 'bg-canvas border-b border-line'
          : scrolled
          ? 'bg-canvas/90 backdrop-blur-xl border-b border-line shadow-soft'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container-page relative z-50">
        <div className="flex items-center justify-between h-[4.5rem]">
          <a href="#home" className="flex items-center gap-3 group relative z-50">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-canvas font-serif text-lg leading-none tracking-tight shadow-glow group-hover:bg-accent-hover transition-colors duration-300">
              DL
            </span>
            <span className="text-xl font-serif tracking-tight text-ink">
              Dev_lapshak
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {navLinks.map((link) => {
              const isActive = link.section && activeSection === link.section
              return (
                <a
                  key={link.name}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative px-3.5 py-2 text-[13px] font-medium transition-colors duration-200 ${
                    isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute left-3.5 right-3.5 -bottom-0.5 h-px bg-accent" />
                  )}
                </a>
              )
            })}
            <a href="#contact" className="btn-primary ml-3 !py-2.5 !px-5 text-[13px]">
              Hire me
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setIsOpen(true)}
            className="md:hidden relative z-50 p-2 -mr-2 text-ink outline-none"
            aria-label="Open menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Backdrop */}
      <div
        className={`md:hidden fixed inset-0 z-[105] bg-ink/10 backdrop-blur-sm transition-all duration-300 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
        onClick={closeAndFocus}
        aria-hidden="true"
      />

      {/* Side drawer */}
      <div
        id="mobile-menu"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`md:hidden fixed top-0 right-0 h-screen h-[100svh] w-[85vw] max-w-sm z-[110] bg-canvas border-l border-line shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-end h-[4.5rem] px-6 sm:px-8">
          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeAndFocus}
            className="p-2 -mr-2 text-ink outline-none"
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="pt-6 pb-10 px-6 sm:px-8 flex flex-col h-full overflow-y-auto">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {navLinks.map((link, i) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="font-serif text-3xl sm:text-4xl text-ink py-4 border-b border-line"
                style={{
                  transitionDelay: isOpen ? `${i * 45}ms` : '0ms',
                  opacity: isOpen ? 1 : 0,
                  transform: isOpen ? 'translateX(0)' : 'translateX(16px)',
                  transition: 'opacity 0.4s ease, transform 0.4s ease',
                }}
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="mt-auto pt-8">
            <a href="#contact" onClick={closeMenu} className="btn-accent w-full">
              Hire me
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <p className="mt-4 text-center text-sm text-ink-faint">
              Open to full-time &amp; contract roles
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
