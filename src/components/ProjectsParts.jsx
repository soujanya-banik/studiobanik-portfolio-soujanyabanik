import { Camera, Sparkles, X } from 'lucide-react'
import { PostageStamp } from './Doodles'

export const FOLDER_PALETTES = {
  sun: {
    bg: '#f6c945',
    ink: '#191816',
    muted: '#3b331c',
  },
  cobalt: {
    bg: '#2563eb',
    ink: '#fffdf8',
    muted: '#dbeafe',
  },
  emerald: {
    bg: '#1f8a54',
    ink: '#fffdf8',
    muted: '#d7f3e4',
  },
  coral: {
    bg: '#e4573d',
    ink: '#191816',
    muted: '#3a140d',
  },
  ink: {
    bg: '#191816',
    ink: '#faf7f0',
    muted: '#d6cebf',
  },
}

export function getPalette(project, index) {
  if (project.id === '01') return FOLDER_PALETTES.sun
  if (project.id === '02') return FOLDER_PALETTES.cobalt
  if (project.id === '03') return FOLDER_PALETTES.emerald
  if (project.id === '04') return FOLDER_PALETTES.ink
  const cycle = [
    FOLDER_PALETTES.coral,
    FOLDER_PALETTES.sun,
    FOLDER_PALETTES.cobalt,
    FOLDER_PALETTES.emerald,
    FOLDER_PALETTES.ink,
  ]
  return cycle[index % cycle.length]
}

export function FolderShoulderTab({ color, textColor, side = 'left', label }) {
  const isLeft = side === 'left'
  return (
    <div className={`relative flex w-full items-end ${isLeft ? 'justify-start' : 'justify-end'}`}>
      <div className="relative inline-flex items-end">
        {!isLeft && (
          <svg
            viewBox="0 0 64 44"
            className="-mr-px h-10 w-14 shrink-0 sm:h-11 sm:w-16"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0,44 C30,44 30,0 64,0 L64,44 Z" fill={color} />
          </svg>
        )}

        <div
          className={`flex h-10 items-center px-5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] sm:h-11 sm:px-8 sm:text-xs ${
            isLeft ? 'rounded-tl-2xl' : 'rounded-tr-2xl'
          }`}
          style={{ backgroundColor: color, color: textColor }}
        >
          <span className="whitespace-nowrap">{label}</span>
        </div>

        {isLeft && (
          <svg
            viewBox="0 0 64 44"
            className="-ml-px h-10 w-14 shrink-0 sm:h-11 sm:w-16"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0,0 C34,0 34,44 64,44 L0,44 Z" fill={color} />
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
          className="block max-h-[360px] w-full bg-[#0c315e] object-contain"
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

export function ProjectDetailModal({ project, palette, onClose }) {
  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border-2 border-ink bg-paper p-6 sketch-shadow-lg sm:p-8 sketch-paper"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project"
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center border-2 border-ink bg-card text-ink transition-colors hover:bg-sun"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <PostageStamp bg={palette.bg} rotate="-2deg">
            <span style={{ color: palette.ink }}>{project.tabLabel}</span>
          </PostageStamp>
          <span className="font-mono text-xs text-ink-soft">
            {project.year} · {project.role}
          </span>
        </div>

        <h3 className="mt-4 pr-10 font-sans text-3xl font-extrabold tracking-tight text-ink">
          {project.title}
        </h3>

        <div className="mt-5">
          <ModalPreview project={project} palette={palette} />
        </div>

        <div className="mt-6 space-y-5 text-ink">
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-coral">
              01 / The Spark &amp; Problem
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
              {project.problem}
            </p>
          </div>
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-cobalt">
              02 / Process &amp; Exploration
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
              {project.process}
            </p>
          </div>
          <div>
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-emerald">
              03 / Outcome &amp; Takeaways
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
              {project.outcome}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-ink/30 pt-5">
          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool) => (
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
            onClick={onClose}
            className="cursor-pointer border-2 border-ink bg-ink px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-paper hover:bg-cobalt"
          >
            Close Folder
          </button>
        </div>
      </div>
    </div>
  )
}
