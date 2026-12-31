import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { projects } from '../data/portfolio'
import { HandUnderline } from './Doodles'
import {
  FOLDER_PALETTES,
  FolderShoulderTab,
  ProjectDetailModal,
  getPalette,
} from './ProjectsParts'

export default function ProjectsPage({ onBackHome }) {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)
  const [selectedPalette, setSelectedPalette] = useState(FOLDER_PALETTES.sun)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const categories = ['All', ...new Set(projects.map((p) => p.category))]
  const filtered =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.category === filter)

  const openProject = (project, palette) => {
    setSelectedPalette(palette)
    setSelected(project)
  }

  return (
    <div className="min-h-screen sketch-paper">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 md:py-16">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex cursor-pointer items-center gap-2 border-2 border-ink bg-card px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink sketch-shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-sun"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </button>

        <header className="mt-10 border-b-2 border-dashed border-ink/35 pb-10">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
            02 / Full Project Index · {projects.length} Folders
          </p>
          <h1 className="mt-2 font-pixel text-5xl font-bold uppercase tracking-tight text-ink sm:text-6xl">
            All Projects
          </h1>
          <HandUnderline className="mt-1 h-3 w-44" color="#f6c945" />
          <p className="mt-3 max-w-2xl font-hand text-2xl font-semibold text-ink-soft">
            every build, research project &amp; creative experiment — click any folder to open it
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`cursor-pointer border-2 border-ink px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition-all ${
                  filter === cat
                    ? 'bg-ink text-paper sketch-shadow-sm'
                    : 'bg-card text-ink-soft hover:bg-sun-soft hover:text-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </header>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {filtered.map((project, idx) => {
            const palette = getPalette(project, idx)
            const isLeft = idx % 2 === 0
            return (
              <button
                type="button"
                key={project.id}
                onClick={() => openProject(project, palette)}
                className="group flex cursor-pointer flex-col text-left focus:outline-none"
              >
                <FolderShoulderTab
                  color={palette.bg}
                  textColor={palette.ink}
                  side={isLeft ? 'left' : 'right'}
                  label={project.tabLabel}
                />
                <div
                  className={`flex h-full w-full flex-col justify-between p-6 shadow-[0_12px_24px_-12px_rgba(25,24,22,0.4)] transition-transform duration-200 group-hover:-translate-y-1 ${
                    isLeft
                      ? 'rounded-b-2xl rounded-tr-2xl'
                      : 'rounded-b-2xl rounded-tl-2xl'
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
                    <h2 className="mt-1.5 font-sans text-2xl font-extrabold leading-snug group-hover:underline">
                      {project.title}
                    </h2>
                    <p
                      className="mt-2 text-sm leading-relaxed"
                      style={{ color: palette.muted }}
                    >
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-current/25 pt-3.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider">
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

        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex cursor-pointer items-center gap-2 border-2 border-ink bg-ink px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-widest text-paper sketch-shadow-sm hover:bg-cobalt"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>
        </div>
      </div>

      <ProjectDetailModal
        project={selected}
        palette={selectedPalette}
        onClose={() => setSelected(null)}
      />
    </div>
  )
}
