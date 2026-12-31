import { useEffect, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { artAndDesign } from '../data/portfolio'
import { HandUnderline } from './Doodles'
import { ArtDetailModal, ArtPolaroid } from './ArtDesignParts'

const filters = ['All', 'Art', 'Design']

export default function ArtDesignPage({ onBackHome }) {
  const [filter, setFilter] = useState('All')
  const [activeId, setActiveId] = useState(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const filtered =
    filter === 'All'
      ? artAndDesign
      : artAndDesign.filter((item) => item.kind === filter)

  const activeIndex = filtered.findIndex((item) => item.id === activeId)
  const activePiece = activeIndex >= 0 ? filtered[activeIndex] : null

  const goPrev = () => {
    if (activeIndex < 0) return
    setActiveId(filtered[(activeIndex - 1 + filtered.length) % filtered.length].id)
  }

  const goNext = () => {
    if (activeIndex < 0) return
    setActiveId(filtered[(activeIndex + 1) % filtered.length].id)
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

        <header className="mt-10 flex flex-col justify-between gap-6 border-b-2 border-dashed border-ink/35 pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
              03 / Complete Visual Archive
            </p>
            <h1 className="mt-2 font-pixel text-5xl font-bold uppercase tracking-tight text-ink sm:text-6xl">
              Art &amp; Design
            </h1>
            <HandUnderline className="mt-1 h-3 w-44" color="#e4573d" />
            <p className="mt-3 max-w-xl font-hand text-2xl font-semibold text-ink-soft">
              every artwork &amp; design study in one wall — click any polaroid for more pictures &amp; my artist note
            </p>
          </div>

          <div className="flex shrink-0 flex-nowrap gap-2">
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
        </header>

        {/* All Polaroids — Phone: 2 | Tablet: 4 | Laptop: 5 */}
        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-4 sm:gap-5 lg:grid-cols-5 lg:gap-6">
          {filtered.map((piece) => (
            <ArtPolaroid
              key={piece.id}
              piece={piece}
              onClick={setActiveId}
              className="flex"
            />
          ))}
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

      <ArtDetailModal
        piece={activePiece}
        onClose={() => setActiveId(null)}
        onPrev={goPrev}
        onNext={goNext}
      />
    </div>
  )
}
