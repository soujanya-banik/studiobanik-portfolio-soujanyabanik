import { useState } from 'react'
import { ArrowRight, Camera, FolderOpen, Paperclip, Sparkles, X } from 'lucide-react'
import { projects } from '../data/portfolio'
import { BinderClipDoodle, PostageStamp } from './Doodles'

const FOLDER_PALETTES = {
  sun: { bg: '#f6c945', ink: '#191816', muted: '#3b331c', chipBg: 'rgba(255,255,255,0.48)', chipBorder: 'rgba(25,24,22,0.35)' },
  ink: { bg: '#191816', ink: '#faf7f0', muted: '#d6cebf', chipBg: 'rgba(250,247,240,0.12)', chipBorder: 'rgba(250,247,240,0.35)' },
  coral: { bg: '#e4573d', ink: '#191816', muted: '#3a140d', chipBg: 'rgba(255,255,255,0.4)', chipBorder: 'rgba(25,24,22,0.35)' },
  cobalt: { bg: '#2563eb', ink: '#fffdf8', muted: '#dbeafe', chipBg: 'rgba(255,255,255,0.16)', chipBorder: 'rgba(255,255,255,0.4)' },
  emerald: { bg: '#1f8a54', ink: '#fffdf8', muted: '#d7f3e4', chipBg: 'rgba(255,255,255,0.16)', chipBorder: 'rgba(255,255,255,0.4)' },
}

function getPalette(project, index) {
  if (project.id === '01') return FOLDER_PALETTES.sun
  if (project.id === '02') return FOLDER_PALETTES.ink
  if (project.id === '03') return FOLDER_PALETTES.emerald
  if (project.id === '04') return FOLDER_PALETTES.cobalt
  const cycle = [
    FOLDER_PALETTES.coral,
    FOLDER_PALETTES.sun,
    FOLDER_PALETTES.ink,
    FOLDER_PALETTES.cobalt,
    FOLDER_PALETTES.emerald,
  ]
  return cycle[index % cycle.length]
}

function SmoothTabEdge({ color, textColor = '#191816', dotColor = '#191816', side = 'left', label }) {
  const isLeft = side === 'left'
  return (
    <div
      className={`flex w-full items-end ${isLeft ? 'justify-start' : 'justify-end'}`}
    >
      <div className="relative inline-flex items-end">
        {!isLeft && (
          <svg
            viewBox="0 0 56 42"
            className="-mr-px h-10 w-14 shrink-0"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0,42 C26,42 26,0 56,0 L56,42 Z" fill={color} />
          </svg>
        )}

        <div
          className={`flex h-10 items-center gap-2 px-5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] sm:px-7 ${
            isLeft ? 'rounded-tl-2xl' : 'rounded-tr-2xl'
          }`}
          style={{ backgroundColor: color, color: textColor }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: dotColor }}
          />
          <span className="whitespace-nowrap">{label}</span>
        </div>

        {isLeft && (
          <svg
            viewBox="0 0 56 42"
            className="-ml-px h-10 w-14 shrink-0"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0,0 C30,0 30,42 56,42 L0,42 Z" fill={color} />
          </svg>
        )}
      </div>
    </div>
  )
}

function ModalPreview({ project, palette }) {
  if (project.image) {
    return (
      <div className="relative overflow-hidden rounded-lg border-2 border-ink bg-paper-warm">
        <img
          src={project.image}
          alt={project.title}
          className="block max-h-[360px] w-full object-contain bg-[#0c315e]"
        />
      </div>
    )
  }

  return (
    <div
      className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-lg border-2 border-ink p-4"
      style={{ backgroundColor: '#faf7f0' }}
    >
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border border-ink bg-coral" />
          <span className="h-2.5 w-2.5 rounded-full border border-ink bg-sun" />
          <span className="h-2.5 w-2.5 rounded-full border border-ink bg-mint" />
        </div>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-soft">
          {project.tabLabel} / preview
        </span>
      </div>

      <div className="mt-3 grid flex-1 grid-cols-12 gap-3">
        <div
          className="col-span-4 flex flex-col justify-between rounded border-2 border-ink p-3"
          style={{ backgroundColor: palette.bg, color: palette.ink }}
        >
          <Sparkles className="h-4 w-4" />
          <span className="font-pixel text-2xl font-bold leading-none">
            {project.id}
          </span>
        </div>
        <div className="col-span-8 flex flex-col items-center justify-center gap-1.5 rounded border-2 border-dashed border-ink/40 bg-paper-warm p-3 text-center text-ink-soft">
          <Camera className="h-5 w-5 opacity-70" />
          <span className="font-hand text-xl font-semibold text-ink">
            drop project visual or mockup here
          </span>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)
  const [selectedPalette, setSelectedPalette] = useState(FOLDER_PALETTES.sun)
  const [archiveOpen, setArchiveOpen] = useState(false)
  const [archiveFilter, setArchiveFilter] = useState('All')

  const featured = projects.filter((p) => p.featured).slice(0, 2)
  const archiveCategories = ['All', ...new Set(projects.map((p) => p.category))]
  const filteredArchive =
    archiveFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === archiveFilter)

  const openProject = (project, palette) => {
    setSelectedPalette(palette)
    setSelected(project)
  }

  return (
    <section id="projects" className="border-t-2 border-ink sketch-paper">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        {/* Header row */}
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
              02 / Selected Work
            </p>
            <h2 className="mt-2 font-pixel text-4xl font-bold uppercase tracking-tight text-ink sm:text-5xl">
              Featured Projects
            </h2>
            <p className="mt-2 font-hand text-2xl text-ink-soft">
              pulled straight from my filing folder — click any tab to open
            </p>
          </div>

          <button
            type="button"
            onClick={() => setArchiveOpen(true)}
            className="inline-flex cursor-pointer items-center gap-2 self-start border-2 border-ink bg-card px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink sketch-shadow-sm transition-all hover:-translate-y-0.5 hover:bg-sun md:self-auto"
          >
            <FolderOpen className="h-4 w-4" />
            All Projects ({projects.length})
          </button>
        </div>

        {/* Tight, bold retro-palette curved manila folders */}
        <div className="space-y-6 sm:space-y-7">
          {featured.map((project, idx) => {
            const palette = getPalette(project, idx)
            const isLeft = idx % 2 === 0
            const side = isLeft ? 'left' : 'right'
            const isDark = palette.bg === '#191816'

            return (
              <article
                key={project.id}
                onClick={() => openProject(project, palette)}
                className="group relative cursor-pointer"
              >
                {/* Peeking white paperclipped quote note tucked cleanly along the top edge */}
                <div
                  className={`pointer-events-none absolute -top-3 z-10 hidden border border-ink/20 bg-card px-3.5 py-1.5 shadow-sm sm:block ${
                    isLeft ? 'right-12 rotate-2' : 'left-12 -rotate-2'
                  }`}
                  aria-hidden="true"
                >
                  <Paperclip className="absolute -top-3 left-3 h-5 w-5 -rotate-12 text-ink/60" />
                  <p className="font-hand text-base font-bold leading-tight text-ink">
                    {project.id === '01'
                      ? '“art history, ink & form.”'
                      : '“stories off the textbook.”'}
                  </p>
                </div>

                {/* Smooth curved manila tab */}
                <SmoothTabEdge
                  color={palette.bg}
                  textColor={palette.ink}
                  dotColor={isDark ? '#2563eb' : '#191816'}
                  side={side}
                  label={project.id === '01' ? 'FEATURED · 01' : 'BUILDING NOW · 02'}
                />

                {/* Folder body */}
                <div
                  className={`relative grid gap-6 px-6 py-7 shadow-[0_14px_26px_-14px_rgba(25,24,22,0.42)] transition-transform duration-200 group-hover:-translate-y-1 sm:px-10 sm:py-8 md:grid-cols-12 md:items-center ${
                    isLeft
                      ? 'rounded-b-2xl rounded-tr-2xl'
                      : 'rounded-b-2xl rounded-tl-2xl'
                  }`}
                  style={{ backgroundColor: palette.bg, color: palette.ink }}
                >
                  {/* Subtle top cardstock lip */}
                  <div
                    className={`pointer-events-none absolute left-4 right-4 top-0 h-1 rounded-b ${
                      isDark ? 'bg-cobalt' : 'bg-white/55'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="space-y-3.5 md:col-span-7">
                    <p
                      className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em]"
                      style={{ color: palette.muted }}
                    >
                      {project.date} · {project.category}
                    </p>

                    <h3 className="font-sans text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                      {project.title}
                    </h3>

                    <p
                      className="max-w-xl text-base leading-relaxed"
                      style={{ color: palette.muted }}
                    >
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-0.5">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-full border px-3 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider"
                          style={{
                            backgroundColor: palette.chipBg,
                            borderColor: palette.chipBorder,
                            color: palette.ink,
                          }}
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <div className="pt-1.5">
                      <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest underline decoration-2 underline-offset-4">
                        Open Folder
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>

                  {/* Taped Polaroid / visual slot resting inside the folder */}
                  <div className="flex justify-center md:col-span-5 md:justify-end">
                    <div
                      className="relative w-full max-w-[240px] border border-ink/25 bg-white p-2 pb-5 shadow-md transition-transform duration-200 group-hover:rotate-0"
                      style={{
                        transform: isLeft ? 'rotate(2.2deg)' : 'rotate(-2.4deg)',
                      }}
                    >
                      <div
                        className="tape pointer-events-none absolute -top-2.5 right-6 h-5 w-14"
                        style={{ transform: 'rotate(14deg)' }}
                        aria-hidden="true"
                      />
                      <div className="flex aspect-[4/3] flex-col items-center justify-center gap-1.5 overflow-hidden border border-ink/25 bg-paper-warm text-center text-ink-soft">
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={project.title}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <>
                            <Camera className="h-5 w-5 opacity-65" />
                            <span className="font-mono text-[9.5px] uppercase tracking-wider px-3">
                              {project.id === '01' ? 'art portfolio preview' : `${project.title} visual`}
                            </span>
                          </>
                        )}
                      </div>
                      <p className="mt-2 text-center font-hand text-lg font-bold leading-none text-ink">
                        {project.id === '01' ? 'art & design ↓' : 'ep. 01 soon'}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}

          {/* Bottom Signal Coral Folder peeking open into All Projects */}
          <div
            onClick={() => setArchiveOpen(true)}
            className="group relative cursor-pointer"
          >
            <SmoothTabEdge
              color={FOLDER_PALETTES.coral.bg}
              textColor={FOLDER_PALETTES.coral.ink}
              dotColor="#191816"
              side="left"
              label="+ A FEW MORE"
            />
            <div
              className="relative flex flex-col items-start justify-between gap-6 rounded-b-2xl rounded-tr-2xl px-6 py-7 shadow-[0_14px_26px_-14px_rgba(25,24,22,0.42)] transition-transform duration-200 group-hover:-translate-y-1 sm:flex-row sm:items-center sm:px-10 sm:py-8"
              style={{ backgroundColor: FOLDER_PALETTES.coral.bg }}
            >
              <div
                className="pointer-events-none absolute left-4 right-4 top-0 h-1 rounded-b bg-white/45"
                aria-hidden="true"
              />

              <div className="flex items-center gap-5">
                <div className="hidden rounded bg-card px-3 py-2 shadow-sm sm:block">
                  <p className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-ink">
                    banik
                  </p>
                  <div className="mt-1 flex h-5 items-end gap-[2px]" aria-hidden="true">
                    {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2, 1, 3, 1].map((w, i) => (
                      <span
                        key={i}
                        className="h-full bg-ink"
                        style={{ width: `${w}px` }}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-sans text-2xl font-extrabold text-ink sm:text-3xl">
                    Open the rest of the drawer
                  </h3>
                  <p className="mt-1 text-sm text-[#3a140d]">
                    Sustainable Packaging Research, Newton&apos;s Fractals, Athneon 2.0, Metamorphic Merch &amp; LCE Magazine.
                  </p>
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center gap-2 border-2 border-ink bg-ink px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-widest text-paper sketch-shadow-sm transition-colors group-hover:bg-sun group-hover:text-ink">
                All Projects ({projects.length})
                <ArrowRight className="h-4 w-4" />
              </span>

              <BinderClipDoodle className="pointer-events-none absolute -top-5 right-8 hidden h-12 w-10 rotate-6 sm:block" />
            </div>
          </div>
        </div>
      </div>

      {/* All Projects Archive Modal — Bold retro palette curved folders */}
      {archiveOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-xs"
          onClick={() => setArchiveOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="All Projects Archive"
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border-2 border-ink bg-paper p-6 sketch-shadow-lg sm:p-8 sketch-paper"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setArchiveOpen(false)}
              aria-label="Close archive"
              className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center border-2 border-ink bg-card text-ink hover:bg-sun"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
              Full Project Index
            </p>
            <h3 className="mt-1 font-pixel text-3xl font-bold uppercase tracking-tight text-ink sm:text-4xl">
              All Projects
            </h3>

            {/* Category filter tabs */}
            <div className="mt-5 flex flex-wrap gap-2">
              {archiveCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setArchiveFilter(cat)}
                  className={`cursor-pointer border-2 border-ink px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider transition-all ${
                    archiveFilter === cat
                      ? 'bg-sun text-ink sketch-shadow-sm'
                      : 'bg-card text-ink-soft hover:bg-paper-warm hover:text-ink'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {filteredArchive.map((project, idx) => {
                const palette = getPalette(project, idx)
                const isLeft = idx % 2 === 0
                return (
                  <button
                    type="button"
                    key={project.id}
                    onClick={() => {
                      setArchiveOpen(false)
                      openProject(project, palette)
                    }}
                    className="group flex cursor-pointer flex-col text-left"
                  >
                    <SmoothTabEdge
                      color={palette.bg}
                      textColor={palette.ink}
                      dotColor={palette.ink}
                      side={isLeft ? 'left' : 'right'}
                      label={project.tabLabel}
                    />
                    <div
                      className={`flex h-full w-full flex-col justify-between p-5 shadow-md transition-transform duration-200 group-hover:-translate-y-1 ${
                        isLeft
                          ? 'rounded-b-xl rounded-tr-xl'
                          : 'rounded-b-xl rounded-tl-xl'
                      }`}
                      style={{ backgroundColor: palette.bg, color: palette.ink }}
                    >
                      <div>
                        <p
                          className="font-mono text-[10px] font-semibold uppercase tracking-wider"
                          style={{ color: palette.muted }}
                        >
                          {project.date}
                          {project.featured ? ' · FEATURED' : ''}
                        </p>
                        <h4 className="mt-1.5 font-sans text-xl font-extrabold leading-snug group-hover:underline">
                          {project.title}
                        </h4>
                        <p
                          className="mt-2 line-clamp-3 text-sm leading-relaxed"
                          style={{ color: palette.muted }}
                        >
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-current/25 pt-3 font-mono text-[10px] font-semibold uppercase tracking-wider">
                        <span>{project.category}</span>
                        <span className="inline-flex items-center gap-1">
                          Open <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* Project Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-xs"
          onClick={() => setSelected(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border-2 border-ink bg-paper p-6 sketch-shadow-lg sm:p-8 sketch-paper"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close project"
              className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center border-2 border-ink bg-card text-ink transition-colors hover:bg-sun"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-3">
              <PostageStamp bg={selectedPalette.bg} rotate="-2deg">
                <span style={{ color: selectedPalette.ink }}>{selected.tabLabel}</span>
              </PostageStamp>
              <span className="font-mono text-xs text-ink-soft">
                {selected.year} · {selected.role}
              </span>
            </div>

            <h3 className="mt-4 pr-10 font-sans text-3xl font-extrabold tracking-tight text-ink">
              {selected.title}
            </h3>

            <div className="mt-5">
              <ModalPreview project={selected} palette={selectedPalette} />
            </div>

            <div className="mt-6 space-y-5 text-ink">
              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-coral">
                  01 / The Spark &amp; Problem
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                  {selected.problem}
                </p>
              </div>
              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-cobalt">
                  02 / Process &amp; Exploration
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                  {selected.process}
                </p>
              </div>
              <div>
                <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-emerald">
                  03 / Outcome &amp; Takeaways
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                  {selected.outcome}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-ink/30 pt-5">
              <div className="flex flex-wrap gap-2">
                {selected.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-ink bg-sun-soft px-3 py-0.5 font-mono text-[10.5px] font-semibold uppercase"
                  >
                    {tool}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="cursor-pointer border-2 border-ink bg-ink px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-paper hover:bg-cobalt"
              >
                Close Folder
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
