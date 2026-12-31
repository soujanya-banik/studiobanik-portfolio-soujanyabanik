import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { artAndDesign } from '../data/portfolio'
import { HandUnderline } from './Doodles'
import { ArtDetailModal, ArtPolaroid } from './ArtDesignParts'

const filters = ['All', 'Art', 'Design']

export default function ArtDesign({ onOpenArtPage }) {
  const [filter, setFilter] = useState('All')
  const [activeId, setActiveId] = useState(null)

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
    <section id="art-design" className="border-t-2 border-ink bg-paper">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 md:py-24">
        <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
              03 / Visual Archive
            </p>
            <h2 className="mt-2 font-pixel text-4xl font-bold uppercase tracking-tight text-ink sm:text-5xl">
              Art &amp; Design
            </h2>
            <HandUnderline className="mt-1 h-2.5 w-36" color="#e4573d" />
            <p className="mt-2 font-hand text-2xl text-ink-soft">
              taped right off my desk — click any polaroid for more pictures &amp; my artist note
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
        </div>

        {/* Polaroids only (masking tape on every one) — Phone: 2 | Tablet: 4 | Laptop: 5 */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-4 lg:grid-cols-5 lg:gap-5">
          {filtered.slice(0, 5).map((piece, idx) => {
            const visibilityClass = idx === 4 ? 'hidden lg:flex' : 'flex'
            return (
              <ArtPolaroid
                key={piece.id}
                piece={piece}
                onClick={setActiveId}
                className={visibilityClass}
              />
            )
          })}
        </div>

        {/* Explore More opens dedicated Art & Design page showing all works */}
        {onOpenArtPage && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={onOpenArtPage}
              className="group inline-flex cursor-pointer items-center gap-2 border-2 border-ink bg-sun px-6 py-2.5 font-mono text-[11px] font-bold uppercase tracking-widest text-ink sketch-shadow-sm transition-all hover:-translate-y-0.5 hover:bg-card"
            >
              Explore More
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        )}
      </div>

      <ArtDetailModal
        piece={activePiece}
        onClose={() => setActiveId(null)}
        onPrev={goPrev}
        onNext={goNext}
      />
    </section>
  )
}
