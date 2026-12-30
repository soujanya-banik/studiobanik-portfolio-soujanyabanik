import { useState } from 'react'
import { Camera } from 'lucide-react'
import { artAndDesign } from '../data/portfolio'
import { HandUnderline } from './Doodles'

const filters = ['All', 'Art', 'Design']

export default function ArtDesign() {
  const [filter, setFilter] = useState('All')

  const visible =
    filter === 'All'
      ? artAndDesign
      : artAndDesign.filter((item) => item.kind === filter)

  return (
    <section id="art-design" className="border-t-2 border-ink bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
              03 / Visual Archive
            </p>
            <h2 className="mt-2 font-pixel text-4xl font-bold uppercase tracking-tight text-ink sm:text-5xl">
              Art &amp; Design
            </h2>
            <HandUnderline className="mt-1 h-2.5 w-36" color="#e4573d" />
            <p className="mt-2 font-hand text-2xl text-ink-soft">
              drawings, studies, posters &amp; visual craft — pinned right off my desk
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`cursor-pointer border-2 border-ink px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition-all ${
                  filter === f
                    ? 'bg-ink text-paper sketch-shadow-sm'
                    : 'bg-card text-ink hover:bg-sun-soft'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((piece) => (
            <figure
              key={piece.id}
              className="sketch-card-tilt relative border-2 border-ink bg-white p-2.5 pb-6 sketch-shadow"
              style={{ transform: `rotate(${piece.rotate})` }}
            >
              <div
                className={`${piece.tapeClass} pointer-events-none absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2`}
                style={{ transform: 'translateX(-50%) rotate(2deg)' }}
                aria-hidden="true"
              />
              <div className="flex aspect-[4/5] flex-col items-center justify-center gap-2 overflow-hidden border border-dashed border-ink/35 bg-paper-warm px-3 text-center text-ink-soft">
                {piece.image ? (
                  <img
                    src={piece.image}
                    alt={piece.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <>
                    <Camera className="h-5 w-5 opacity-70" />
                    <span className="font-mono text-[10px] uppercase tracking-wider">
                      {piece.kind} slot
                    </span>
                    <span className="text-[11px] leading-snug text-ink-soft/80">
                      {piece.note}
                    </span>
                  </>
                )}
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-2 px-0.5">
                <span className="font-hand text-xl font-bold leading-none text-ink">
                  {piece.title}
                </span>
                <span className="font-mono text-[9.5px] font-semibold uppercase text-coral">
                  {piece.kind}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
