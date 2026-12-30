import { ArrowRight } from 'lucide-react'
import { experience } from '../data/portfolio'

export default function ExperiencePreview({ onOpenExperience }) {
  return (
    <section id="experience" className="border-t-2 border-ink bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
              03 / Chapters
            </p>
            <h2 className="mt-2 font-pixel text-4xl font-bold uppercase tracking-tight text-ink sm:text-5xl">
              Experience
            </h2>
            <p className="mt-1.5 font-hand text-2xl text-ink-soft">
              the short version — open any bar to read the full story
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenExperience()}
            className="inline-flex cursor-pointer items-center gap-2 self-start border-2 border-ink bg-sun px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink sketch-shadow-sm transition-transform hover:-translate-y-0.5 sm:self-auto"
          >
            Full Experience Page
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Compact slim horizontal experience bars */}
        <div className="space-y-3">
          {experience.map((entry) => (
            <button
              type="button"
              key={entry.id}
              onClick={() => onOpenExperience(entry.id)}
              className="group flex w-full cursor-pointer flex-col gap-2 border-2 border-ink bg-card px-4 py-3.5 text-left sketch-shadow-sm transition-all hover:-translate-y-0.5 hover:bg-sun-soft/55 hover:sketch-shadow sm:flex-row sm:items-center sm:justify-between sm:px-5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className="h-3 w-3 shrink-0 rounded-full border-2 border-ink"
                  style={{ backgroundColor: entry.dotColor }}
                  aria-hidden="true"
                />
                <span className="truncate font-sans text-base font-extrabold text-ink">
                  {entry.role}
                </span>
                <span className="hidden text-ink-soft sm:inline">·</span>
                <span className="truncate font-hand text-xl font-bold text-coral">
                  {entry.company}
                </span>
              </div>

              <div className="flex shrink-0 items-center justify-between gap-4 pl-6 sm:justify-end sm:pl-0">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-soft">
                  {entry.period}
                </span>
                <span className="inline-flex items-center gap-1 whitespace-nowrap font-mono text-[11px] font-bold uppercase tracking-wider text-ink underline decoration-2 underline-offset-4 group-hover:text-cobalt">
                  Read more
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
