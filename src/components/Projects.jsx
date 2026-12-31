import { useState } from 'react'
import { ArrowRight, Camera, FolderOpen } from 'lucide-react'
import { projects } from '../data/portfolio'
import { BinderClipDoodle } from './Doodles'
import {
  FOLDER_PALETTES,
  FolderShoulderTab,
  ProjectDetailModal,
} from './ProjectsParts'

function FolderPolaroid({
  image,
  placeholder,
  caption,
  rotate = '3deg',
  tapeClass = 'tape-yellow',
  darkFrameBg = false,
  className = '',
}) {
  return (
    <figure
      className={`relative w-[156px] border border-ink/20 bg-white p-2 pb-4 shadow-[0_12px_22px_rgba(25,24,22,0.28)] transition-transform duration-200 group-hover:rotate-0 sm:w-[172px] ${className}`}
      style={{ transform: `rotate(${rotate})` }}
    >
      <span
        className={`${tapeClass} pointer-events-none absolute -top-2.5 left-1/2 z-20 h-4 w-12 -translate-x-1/2`}
        style={{ transform: 'translateX(-50%) rotate(-3deg)' }}
        aria-hidden="true"
      />
      <div
        className={`flex aspect-square flex-col items-center justify-center gap-1.5 overflow-hidden border border-ink/20 text-center text-ink-soft ${
          darkFrameBg ? 'bg-[#0c315e]' : 'bg-paper-warm'
        }`}
      >
        {image ? (
          <img src={image} alt={caption || ''} className="h-full w-full object-cover" />
        ) : (
          <>
            <Camera className="h-5 w-5 opacity-60" />
            <span className="px-2 font-mono text-[9px] uppercase leading-tight tracking-wider">
              {placeholder}
            </span>
          </>
        )}
      </div>
      {caption && (
        <figcaption className="mt-1.5 text-center font-hand text-base font-bold leading-none text-ink">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}

export default function Projects({ onOpenAllProjects }) {
  const [selected, setSelected] = useState(null)
  const [selectedPalette, setSelectedPalette] = useState(FOLDER_PALETTES.sun)

  // Up to 3 featured projects stacked directly on plain ruled paper
  const homeStack = projects.slice(0, 3)

  const openProject = (project, palette) => {
    setSelectedPalette(palette)
    setSelected(project)
  }

  const p1 = homeStack[0]
  const p2 = homeStack[1]
  const p3 = homeStack[2]

  return (
    <section id="projects" className="border-t-2 border-ink sketch-paper">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-24">
        {/* Clean section heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
              02 / Selected Work
            </p>
            <h2 className="mt-2 font-pixel text-4xl font-bold uppercase tracking-tight text-ink sm:text-5xl">
              Featured Projects
            </h2>
            <p className="mt-2 font-hand text-2xl text-ink-soft">
              click any folder tab to open
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAllProjects}
            className="inline-flex cursor-pointer items-center gap-2 self-start border-2 border-ink bg-card px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink sketch-shadow-sm transition-all hover:-translate-y-0.5 hover:bg-sun md:self-auto"
          >
            <FolderOpen className="h-4 w-4" />
            All Projects ({projects.length})
          </button>
        </div>

        {/* Pure stacked folders directly on plain ruled paper */}
        <div className="relative">
          {/* ── FOLDER 1: SUNBURST YELLOW — ART PORTFOLIO ── */}
          {p1 && (
            <div className="relative z-10">
              <div
                role="button"
                tabIndex={0}
                onClick={() => openProject(p1, FOLDER_PALETTES.sun)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') openProject(p1, FOLDER_PALETTES.sun)
                }}
                className="group cursor-pointer focus:outline-none"
              >
                <FolderShoulderTab
                  color={FOLDER_PALETTES.sun.bg}
                  textColor={FOLDER_PALETTES.sun.ink}
                  side="left"
                  label="01 · ART PORTFOLIO"
                />

                <div
                  className="relative rounded-tr-2xl px-6 pb-16 pt-6 shadow-[0_10px_24px_-12px_rgba(25,24,22,0.35)] sm:px-10 sm:pb-20 sm:pt-7"
                  style={{ backgroundColor: FOLDER_PALETTES.sun.bg, color: FOLDER_PALETTES.sun.ink }}
                >
                  <div className="grid items-center gap-6 md:grid-cols-12">
                    <div className="md:col-span-8">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#3b331c]">
                        {p1.date} · {p1.category}
                      </p>
                      <h3 className="mt-1 font-sans text-2xl font-extrabold tracking-tight sm:text-4xl">
                        {p1.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#3b331c] sm:text-base">
                        {p1.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        {p1.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-full border border-ink/30 bg-white/45 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink"
                          >
                            {tool}
                          </span>
                        ))}
                        <span className="ml-1 inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-widest underline decoration-2 underline-offset-4">
                          Open <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>

                    {/* Art Portfolio Polaroid sitting above the BUILDING NOW tab of Off Syllabus */}
                    <div className="flex justify-center md:col-span-4 md:justify-end">
                      <FolderPolaroid
                        image={p1.image}
                        placeholder="art portfolio visual"
                        caption="art & design"
                        rotate="3.5deg"
                        tapeClass="tape-blue"
                        className="md:-mt-16"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── FOLDER 2: COBALT BLUE — OFF SYLLABUS ── */}
          {p2 && (
            <div className="relative z-20 -mt-11">
              <div
                role="button"
                tabIndex={0}
                onClick={() => openProject(p2, FOLDER_PALETTES.cobalt)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') openProject(p2, FOLDER_PALETTES.cobalt)
                }}
                className="group cursor-pointer focus:outline-none"
              >
                <FolderShoulderTab
                  color={FOLDER_PALETTES.cobalt.bg}
                  textColor={FOLDER_PALETTES.cobalt.ink}
                  side="right"
                  label="02 · BUILDING NOW"
                />

                <div
                  className="relative rounded-tl-2xl px-6 pb-16 pt-6 shadow-[0_10px_24px_-12px_rgba(25,24,22,0.4)] sm:px-10 sm:pb-20 sm:pt-7"
                  style={{
                    backgroundColor: FOLDER_PALETTES.cobalt.bg,
                    color: FOLDER_PALETTES.cobalt.ink,
                  }}
                >
                  <div className="grid items-center gap-6 md:grid-cols-12">
                    <div className="order-2 flex justify-center md:order-1 md:col-span-4 md:justify-start">
                      <FolderPolaroid
                        image={p2.image}
                        placeholder="off syllabus visual"
                        caption="ep. 01 soon"
                        rotate="-3deg"
                        tapeClass="tape-yellow"
                        darkFrameBg
                      />
                    </div>

                    <div className="order-1 md:order-2 md:col-span-8">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#dbeafe]">
                        {p2.date} · {p2.category}
                      </p>
                      <h3 className="mt-1 font-sans text-2xl font-extrabold tracking-tight sm:text-4xl">
                        {p2.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#dbeafe] sm:text-base">
                        {p2.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        {p2.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-full border border-white/35 bg-white/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white"
                          >
                            {tool}
                          </span>
                        ))}
                        <span className="ml-1 inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-widest text-sun underline decoration-2 underline-offset-4">
                          Open <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── FOLDER 3: EMERALD GREEN — SUSTAINABLE PACKAGING RESEARCH ── */}
          {p3 && (
            <div className="relative z-30 -mt-11">
              <div
                role="button"
                tabIndex={0}
                onClick={() => openProject(p3, FOLDER_PALETTES.emerald)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') openProject(p3, FOLDER_PALETTES.emerald)
                }}
                className="group cursor-pointer focus:outline-none"
              >
                <FolderShoulderTab
                  color={FOLDER_PALETTES.emerald.bg}
                  textColor={FOLDER_PALETTES.emerald.ink}
                  side="left"
                  label="03 · BUILDING"
                />

                <div
                  className="relative rounded-tr-2xl px-6 pb-16 pt-6 shadow-[0_10px_24px_-12px_rgba(25,24,22,0.4)] sm:px-10 sm:pb-20 sm:pt-7"
                  style={{
                    backgroundColor: FOLDER_PALETTES.emerald.bg,
                    color: FOLDER_PALETTES.emerald.ink,
                  }}
                >
                  <div className="grid items-center gap-6 md:grid-cols-12">
                    <div className="md:col-span-8">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#d7f3e4]">
                        {p3.date} · {p3.category}
                      </p>
                      <h3 className="mt-1 font-sans text-2xl font-extrabold tracking-tight sm:text-4xl">
                        {p3.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#d7f3e4] sm:text-base">
                        {p3.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        {p3.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-full border border-white/35 bg-white/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white"
                          >
                            {tool}
                          </span>
                        ))}
                        <span className="ml-1 inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-widest text-sun underline decoration-2 underline-offset-4">
                          Open <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </div>

                    <div className="flex justify-center md:col-span-4 md:justify-end">
                      <FolderPolaroid
                        image={p3.image}
                        placeholder="packaging photo"
                        caption="research wip"
                        rotate="2.6deg"
                        tapeClass="tape-mint"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── BOTTOM DRAWER FOLDER: SIGNAL CORAL — ALL PROJECTS PAGE ── */}
          <div
            role="button"
            tabIndex={0}
            onClick={onOpenAllProjects}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onOpenAllProjects()
            }}
            className="group relative z-40 -mt-11 cursor-pointer focus:outline-none"
          >
            <FolderShoulderTab
              color={FOLDER_PALETTES.coral.bg}
              textColor={FOLDER_PALETTES.coral.ink}
              side="left"
              label="+ A FEW MORE"
            />

            <div
              className="relative rounded-b-2xl rounded-tr-2xl px-6 pb-9 pt-6 shadow-[0_14px_28px_-14px_rgba(25,24,22,0.42)] sm:px-10 sm:pb-11 sm:pt-8"
              style={{
                backgroundColor: FOLDER_PALETTES.coral.bg,
                color: FOLDER_PALETTES.coral.ink,
              }}
            >
              {/* Binder clip + vertical mini photo strip hanging on right edge */}
              <div
                className="pointer-events-none absolute -top-9 right-6 z-40 hidden flex-col items-center sm:flex md:right-12"
                aria-hidden="true"
              >
                <BinderClipDoodle className="h-12 w-10 drop-shadow-md" />
                <div className="-mt-1 w-14 space-y-1 border-2 border-white bg-white p-1 shadow-[0_8px_18px_rgba(0,0,0,0.28)]">
                  <img
                    src="/images/soujanya-cafe.jpg"
                    alt=""
                    className="aspect-square w-full object-cover"
                  />
                  <img
                    src="/images/off-syllabus.jpg"
                    alt=""
                    className="aspect-square w-full object-cover"
                  />
                  <img
                    src="/images/lodha-campus.jpg"
                    alt=""
                    className="aspect-square w-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="flex flex-col items-start justify-between gap-6 pr-0 sm:flex-row sm:items-end sm:pr-24 md:pr-32">
                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end">
                  {/* Curled-corner BANIK barcode sticker */}
                  <div className="relative w-[172px] shrink-0 overflow-hidden bg-gradient-to-br from-[#f2f0eb] to-[#dcd8d0] px-4 py-3 shadow-[0_8px_18px_rgba(0,0,0,0.2)]">
                    <span
                      className="pointer-events-none absolute right-0 top-0 h-8 w-8 bg-gradient-to-bl from-[#e4573d] via-[#cf3f28] to-white"
                      style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
                      aria-hidden="true"
                    />
                    <span
                      className="pointer-events-none absolute right-0 top-0 h-8 w-8 bg-gradient-to-tr from-[#bdb9b0] to-[#fffdf8]"
                      style={{ clipPath: 'polygon(0 0, 0 100%, 100% 100%)' }}
                      aria-hidden="true"
                    />
                    <p className="font-mono text-sm font-bold tracking-[0.22em] text-ink">
                      BANIK
                    </p>
                    <div className="mt-1.5 flex h-6 items-end gap-[2px]" aria-hidden="true">
                      {[2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 2, 1, 3, 1, 2, 1].map((w, i) => (
                        <span
                          key={i}
                          className="h-full bg-ink"
                          style={{ width: `${w}px` }}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-sans text-xl font-extrabold text-ink sm:text-2xl">
                      Open the rest of the drawer
                    </h3>
                    <p className="mt-1 max-w-md text-xs leading-relaxed text-[#3a140d] sm:text-sm">
                      Newton&apos;s Fractals, Athneon 2.0, Metamorphic Merch, LCE Magazine &amp; every other build — click to open all {projects.length} project folders.
                    </p>
                  </div>
                </div>

                <span className="inline-flex shrink-0 items-center gap-2 border-2 border-ink bg-ink px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-widest text-paper sketch-shadow-sm transition-colors group-hover:bg-sun group-hover:text-ink">
                  All Projects ({projects.length})
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ProjectDetailModal
        project={selected}
        palette={selectedPalette}
        onClose={() => setSelected(null)}
      />
    </section>
  )
}
