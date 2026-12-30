import React, { useState, useRef, useEffect } from 'react'
import { ArrowUpRight, ChevronDown, Github, ExternalLink } from 'lucide-react'
import { useInView } from '../hooks/useInView'
import { useSpotlight } from '../hooks/useSpotlight'
import { caseStudyLens, projects } from '../data/projects'
import RevealWords from './RevealWords'

const ProjectIframe = ({ url, title }) => {
  const containerRef = useRef(null)
  const [scale, setScale] = useState(0.25)

  useEffect(() => {
    if (!window.ResizeObserver) return
    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const width = entry.contentRect.width
        // Force the iframe to think it is 1280px wide, and scale it to fit the container precisely
        setScale(width / 1280)
      }
    })
    if (containerRef.current) observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden bg-canvas">
      <iframe
        src={url}
        title={title}
        className="absolute top-0 left-0 border-none origin-top-left pointer-events-none transition-transform duration-700 group-hover:scale-[1.03]"
        style={{
          width: '1280px',
          height: '1024px', // Give it enough height to cover the container vertically
          transform: `scale(${scale})`,
          backgroundColor: '#151D28',
        }}
        tabIndex={-1}
        loading="lazy"
      />
    </div>
  )
}

const PreviewBar = ({ label, action, dark = false }) => (
  <div
    className={`flex items-center justify-between gap-3 h-9 px-4 border-b shrink-0 ${
      dark ? 'border-night-line bg-night-soft' : 'border-line bg-surface'
    }`}
  >
    <div className="flex items-center gap-1.5 min-w-0" aria-hidden="true">
      <span
        className={`h-2 w-2 rounded-full ${
          dark ? 'bg-night-line' : 'bg-line-strong'
        }`}
      />
      <span
        className={`h-2 w-2 rounded-full ${
          dark ? 'bg-night-line' : 'bg-line-strong'
        }`}
      />
      <span
        className={`h-2 w-2 rounded-full ${
          dark ? 'bg-night-line' : 'bg-line-strong'
        }`}
      />
      <span
        className={`ml-3 font-mono text-[10px] truncate ${
          dark ? 'text-night-muted' : 'text-ink-faint'
        }`}
      >
        {label}
      </span>
    </div>
    <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-accent shrink-0">
      {action}
      <ArrowUpRight className="w-3 h-3" />
    </span>
  </div>
)

const BrowserPreview = ({ url, title }) => {
  let host = url
  try {
    host = new URL(url).hostname.replace(/^www\./, '')
  } catch {
    // Keep raw string if URL parsing fails
  }

  return (
    <div className="absolute inset-0 flex flex-col bg-canvas overflow-hidden">
      <PreviewBar label={host} action="Open live" />
      <div className="relative flex-1 overflow-hidden">
        <ProjectIframe url={url} title={title} />
      </div>
    </div>
  )
}

const CodePreview = ({ project }) => (
  <div className="absolute inset-0 flex flex-col bg-night text-ink overflow-hidden">
    <PreviewBar label="github.com/primexk5" action="View repo" dark />
    <div className="relative flex-1 flex flex-col justify-center px-6 sm:px-8 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.15] bg-[radial-gradient(circle_at_top_right,var(--tw-gradient-stops))] from-accent via-transparent to-transparent pointer-events-none" />
      <div className="relative z-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent mb-2">
          Code-first · {project.tags[0]}
        </p>
        <p className="font-serif text-2xl sm:text-3xl italic text-ink">
          {project.title}
        </p>
        <p className="mt-2 flex flex-wrap gap-x-2 text-[11px] font-mono text-night-muted">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag}>/ {tag}</span>
          ))}
        </p>
      </div>
    </div>
  </div>
)

const ProjectPreview = ({ project, className = '' }) => (
  <div
    className={`relative flex items-center justify-center overflow-hidden bg-canvas ${className}`}
  >
    {project.live ? (
      <BrowserPreview url={project.live} title={project.title} />
    ) : (
      <CodePreview project={project} />
    )}
  </div>
)

const CaseBlock = ({ number, label, text, highlight = false }) => (
  <div
    className={
      highlight
        ? 'rounded-xl border border-accent/20 border-l-2 border-l-accent bg-accent-soft/60 p-4 sm:p-5'
        : 'p-1'
    }
  >
    <div className="flex items-center gap-2 mb-2">
      <span className="font-mono text-[10px] tracking-[0.2em] text-accent">
        {number}
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-faint">
        {label}
      </span>
    </div>
    <p className="text-sm text-ink-muted leading-relaxed">{text}</p>
  </div>
)

const MetricsStrip = ({ metrics }) => {
  if (!metrics || metrics.length === 0) return null
  return (
    <div className="flex flex-wrap gap-3 pt-2">
      {metrics.map((m) => (
        <div
          key={m.label}
          className="rounded-lg border border-line bg-canvas px-3.5 py-2"
        >
          <span className="font-serif text-lg text-ink">{m.value}</span>
          <span className="ml-2 text-[11px] text-ink-faint">{m.label}</span>
        </div>
      ))}
    </div>
  )
}

const CaseStudyBody = ({ project, className = '' }) => (
  <div className={`grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 ${className}`}>
    <CaseBlock number="01" label="The problem" text={project.problem} />
    <CaseBlock number="02" label="What I built" text={project.built} />
    <CaseBlock number="03" label="The impact" text={project.impact} />
    <CaseBlock
      number="04"
      label="Value created"
      text={project.value}
      highlight
    />
    {project.metrics?.length > 0 && (
      <div className="sm:col-span-2">
        <MetricsStrip metrics={project.metrics} />
      </div>
    )}
  </div>
)

const FeaturedCard = ({ project, index, wide }) => {
  const primaryUrl = project.live || project.github
  const spotlight = useSpotlight()

  return (
    <article
      id={project.slug}
      {...spotlight}
      className={`group spotlight-card scroll-mt-24 rounded-2xl border border-line bg-surface overflow-hidden shadow-soft ${
        wide ? 'md:col-span-2' : ''
      }`}
    >
      <a
        href={primaryUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        <ProjectPreview
          project={project}
          className={`w-full ${
            index === 0
              ? 'h-56 sm:h-72 lg:h-80'
              : wide
              ? 'h-48 sm:h-56 md:h-64'
              : 'h-48 sm:h-56'
          }`}
        />
      </a>
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint mb-1.5">
              Case {String(index + 1).padStart(2, '0')}
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-ink tracking-tight group-hover:text-accent transition-colors duration-300">
              {project.title}
            </h3>
          </div>
          <div className="flex items-center gap-2 shrink-0 pt-1">
            {project.github && project.github !== '#' && project.live && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source`}
                className="p-1.5 rounded-full text-ink-faint hover:text-ink hover:bg-canvas transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            <a
              href={primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title}`}
              className="inline-flex items-center gap-1 rounded-full border border-line bg-canvas px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-ink-soft hover:border-accent/40 hover:text-accent transition-colors"
            >
              {project.live ? 'Live' : 'Code'}
              {project.live ? (
                <ArrowUpRight className="w-3.5 h-3.5" />
              ) : (
                <Github className="w-3.5 h-3.5" />
              )}
            </a>
          </div>
        </div>

        <div className="border-t border-line pt-6">
          <CaseStudyBody project={project} />
        </div>

        <div className="flex flex-wrap gap-1.5 mt-6 pt-5 border-t border-line">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

const CompactCard = ({ project }) => {
  const [expanded, setExpanded] = useState(false)
  const detailsId = `case-study-${project.id}`
  const primaryUrl = project.live || project.github

  return (
    <article className="group rounded-xl border border-line bg-surface overflow-hidden hover:border-line-strong hover:shadow-soft transition-all duration-300">
      <div className="flex flex-col sm:flex-row gap-0">
        <a
          href={primaryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="sm:w-44 shrink-0"
        >
          <ProjectPreview
            project={project}
            className="w-full h-36 sm:h-full min-h-[9rem]"
          />
        </a>
        <div className="flex flex-col flex-1 p-5">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className="text-base font-semibold text-ink group-hover:text-accent transition-colors">
              {project.title}
            </h3>
            <a
              href={primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-faint hover:text-ink transition-colors shrink-0"
              aria-label={`Open ${project.title}`}
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <p className="text-xs text-ink-faint line-clamp-2 flex-1 mb-3 leading-relaxed">
            {project.problem}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {project.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              aria-controls={detailsId}
              className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-accent hover:text-accent-hover transition-colors"
            >
              {expanded ? 'Close' : 'Case study'}
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  expanded ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {expanded && (
        <div
          id={detailsId}
          className="px-5 pb-6 pt-5 border-t border-line bg-canvas/50"
        >
          <CaseStudyBody project={project} />
        </div>
      )}
    </article>
  )
}

const Projects = () => {
  const [headRef, headVisible] = useInView()
  const [showAll, setShowAll] = useState(false)
  const [activeTag, setActiveTag] = useState('All')

  const featured = projects.filter((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)
  const tagCounts = rest.flatMap((p) => p.tags).reduce((acc, tag) => {
    acc[tag] = (acc[tag] || 0) + 1
    return acc
  }, {})
  const allTags = [
    'All',
    ...Object.entries(tagCounts)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 8)
      .map(([tag]) => tag),
  ]
  const filtered = activeTag === 'All' ? rest : rest.filter((p) => p.tags.includes(activeTag))
  const visibleRest = showAll ? filtered : filtered.slice(0, 4)

  const handleTag = (tag) => {
    setActiveTag(tag)
    setShowAll(false)
  }

  return (
    <section id="projects" className="section bg-canvas relative">
      <div className="container-page">
        <div
          ref={headRef}
          className={`reveal ${headVisible ? 'visible' : ''}`}
        >
          <p className="section-label">Portfolio · Case studies</p>
          <RevealWords
            as="h2"
            className="section-title"
            lines={[
              [{ text: 'Problems solved.' }],
              [{ text: 'Value created.', className: 'italic text-accent' }],
            ]}
          />
          <p className="section-desc max-w-2xl">
            I build products for the messiness of real life — not just clean
            screenshots. Every case below starts with the problem people face,
            shows what I shipped, and explains the impact and how the work keeps
            creating value for the communities and organizations behind it.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">
            <span>{projects.length} case studies</span>
            <span className="text-line-strong">/</span>
            <span>{featured.length} featured</span>
            <span className="text-line-strong">/</span>
            <span>Web · Mobile · On-chain</span>
          </div>

          {/* The lens employers can read every project through */}
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {caseStudyLens.map((item) => (
              <div
                key={item.number}
                className="rounded-xl border border-line bg-surface p-4"
              >
                <span className="font-mono text-[10px] tracking-[0.2em] text-accent">
                  {item.number}
                </span>
                <p className="mt-1.5 text-sm font-semibold text-ink">
                  {item.label}
                </p>
                <p className="mt-0.5 text-xs text-ink-faint">{item.hint}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Featured case studies */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mt-10">
          {featured.map((project, i) => (
            <FeaturedCard
              key={project.id}
              project={project}
              index={i}
              wide={i === 0 || i === featured.length - 1}
            />
          ))}
        </div>

        {/* More work */}
        <div className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
            <h3 className="text-sm font-medium text-ink-faint uppercase tracking-wider">
              More case studies
            </h3>
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter projects by tag"
            >
              {allTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleTag(tag)}
                  aria-pressed={activeTag === tag}
                  className={`px-3 py-1.5 rounded-full border text-xs font-mono transition-all duration-200 ${
                    activeTag === tag
                      ? 'bg-ink text-canvas border-ink'
                      : 'border-line text-ink-muted hover:text-ink hover:border-line-strong'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <p className="text-sm text-ink-muted text-center py-10">
              No projects with that tag yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {visibleRest.map((project) => (
                <CompactCard key={project.id} project={project} />
              ))}
            </div>
          )}

          {filtered.length > 4 && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                className="btn-secondary"
              >
                {showAll ? 'Show less' : `View all ${filtered.length} projects`}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Projects
