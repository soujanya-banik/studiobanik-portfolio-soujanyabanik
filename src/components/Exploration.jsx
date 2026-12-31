import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { explorations } from '../data/portfolio'
import { BookReaderModal, BookShelf } from './ExplorationParts'

const filters = ['All', 'Note', 'Essay']

export default function Exploration({ onOpenLibrary }) {
  const [activeFilter, setActiveFilter] = useState('All')
  const [activeId, setActiveId] = useState(explorations[0]?.id || 'E-01')
  const [reading, setReading] = useState(null)

  const filtered =
    activeFilter === 'All'
      ? explorations
      : explorations.filter((item) => item.kind === activeFilter)

  // Homepage showcases the first shelf (up to 6 books); "Enter My Head" opens the full multi-shelf library
  const homeShelf = filtered.slice(0, 6)

  return (
    <section id="exploration" className="border-t-2 border-ink dot-paper">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 md:py-28">
        <div className="mb-10 flex flex-col items-center text-center">
          <div className="flex w-full max-w-md items-center gap-4">
            <span className="h-px flex-1 bg-ink/35" aria-hidden="true" />
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-soft">
              05 / Thoughts &amp; Writing
            </p>
            <span className="h-px flex-1 bg-ink/35" aria-hidden="true" />
          </div>

          <h2 className="mt-3 font-pixel text-4xl font-bold uppercase tracking-tight text-ink sm:text-5xl">
            Exploration
          </h2>
          <p className="mt-2 max-w-lg font-hand text-2xl font-semibold text-ink-soft">
            notes, essays &amp; half-formed ideas shelved like books — click any spine to turn it open
          </p>

          {/* Filter pills: All / Notes / Essays */}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setActiveFilter(f)
                  const nextList =
                    f === 'All'
                      ? explorations
                      : explorations.filter((item) => item.kind === f)
                  if (nextList.length > 0) setActiveId(nextList[0].id)
                }}
                className={`cursor-pointer border-2 border-ink px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition-all ${
                  activeFilter === f
                    ? 'bg-ink text-paper sketch-shadow-sm'
                    : 'bg-card text-ink hover:bg-sun-soft'
                }`}
              >
                {f === 'All' ? 'All' : `${f}s`}
              </button>
            ))}
          </div>
        </div>

        <BookShelf
          items={homeShelf}
          label="Book Shelf"
          startIndex={0}
          activeId={activeId}
          onSelectBook={setActiveId}
          onOpenReader={setReading}
        />

        {/* "Explore | Enter My Head" opens dedicated full Library page */}
        {onOpenLibrary && (
          <div className="mt-9 flex justify-center">
            <button
              type="button"
              onClick={onOpenLibrary}
              className="group inline-flex cursor-pointer items-center gap-3 border-2 border-ink bg-sun px-6 py-2.5 sketch-shadow-sm transition-all hover:-translate-y-0.5 hover:bg-card"
            >
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
                Explore
              </span>
              <span className="h-3.5 w-px bg-ink/35" aria-hidden="true" />
              <span className="font-hand text-2xl font-bold leading-none text-ink">
                Enter My Head
              </span>
              <ArrowRight className="h-4 w-4 text-ink transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        )}
      </div>

      <BookReaderModal reading={reading} onClose={() => setReading(null)} />
    </section>
  )
}
