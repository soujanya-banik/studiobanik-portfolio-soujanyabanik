import { useEffect, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { explorations } from '../data/portfolio'
import { HandUnderline } from './Doodles'
import { BookReaderModal, BookShelf } from './ExplorationParts'

const filters = ['All', 'Note', 'Essay']
const BOOKS_PER_SHELF = 6

function chunkIntoShelves(list, size) {
  const shelves = []
  for (let i = 0; i < list.length; i += size) {
    shelves.push(list.slice(i, i + size))
  }
  return shelves
}

export default function ExplorationPage({ onBackHome }) {
  const [activeFilter, setActiveFilter] = useState('All')
  const [activeByShelf, setActiveByShelf] = useState({})
  const [reading, setReading] = useState(null)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const filtered =
    activeFilter === 'All'
      ? explorations
      : explorations.filter((item) => item.kind === activeFilter)

  // Automatically splits into 1, 2, 3... bookshelves as more books are added
  const shelves = chunkIntoShelves(filtered, BOOKS_PER_SHELF)

  return (
    <div className="min-h-screen dot-paper">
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
              05 / Full Library · {filtered.length} {filtered.length === 1 ? 'book' : 'books'} ·{' '}
              {shelves.length} {shelves.length === 1 ? 'shelf' : 'shelves'}
            </p>
            <h1 className="mt-2 font-pixel text-5xl font-bold uppercase tracking-tight text-ink sm:text-6xl">
              Enter My Head
            </h1>
            <HandUnderline className="mt-1 h-3 w-48" color="#2563eb" />
            <p className="mt-3 max-w-xl font-hand text-2xl font-semibold text-ink-soft">
              every note &amp; essay shelved together — click any spine to swing it open, then tap the cover to read
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setActiveFilter(f)
                  setActiveByShelf({})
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
        </header>

        {/* Automatically stacked multi-shelf library (6 books per shelf) */}
        <div className="mt-12 space-y-12">
          {shelves.map((shelfItems, shelfIdx) => {
            const shelfKey = `${activeFilter}-${shelfIdx}`
            const activeId = activeByShelf[shelfKey] || shelfItems[0]?.id

            return (
              <BookShelf
                key={shelfKey}
                items={shelfItems}
                label={`Shelf ${String(shelfIdx + 1).padStart(2, '0')}`}
                startIndex={shelfIdx * BOOKS_PER_SHELF}
                activeId={activeId}
                onSelectBook={(id) =>
                  setActiveByShelf((prev) => ({ ...prev, [shelfKey]: id }))
                }
                onOpenReader={setReading}
              />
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

      <BookReaderModal reading={reading} onClose={() => setReading(null)} />
    </div>
  )
}
