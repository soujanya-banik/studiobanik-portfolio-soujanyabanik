import { useState } from 'react'
import { X } from 'lucide-react'
import { thoughts } from '../data/portfolio'
import { HandUnderline, SketchSparkle } from './Doodles'

export default function Thoughts() {
  const [activeNote, setActiveNote] = useState(null)

  return (
    <section id="thoughts" className="border-t-2 border-ink dot-paper">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mb-14 flex flex-col items-center text-center">
          <p className="font-hand text-2xl font-bold text-ink-soft">
            playground &amp; lab notes
          </p>
          <HandUnderline className="mb-1 h-2.5 w-28" color="#2563eb" />
          <h2 className="flex items-center gap-3 font-pixel text-4xl font-bold uppercase tracking-tight text-ink sm:text-5xl">
            <SketchSparkle className="h-6 w-6" color="#f6c945" />
            Just For Fun
            <SketchSparkle className="h-6 w-6" color="#ee6396" />
          </h2>
          <p className="mt-2 max-w-lg text-sm text-ink-soft">
            Half-baked thoughts, sketchbook fragments, visual curiosities, and design explorations pinned to the board.
          </p>
        </div>

        {/* Scattered tilted scrapbook cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {thoughts.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setActiveNote(item)}
              className="sketch-card-tilt relative cursor-pointer border-2 border-ink p-5 pt-7 text-left sketch-shadow"
              style={{
                backgroundColor: item.cardBg,
                color: item.dark ? '#faf7f0' : '#191816',
                transform: `rotate(${item.rotate})`,
              }}
            >
              {/* Masking tape sticky label */}
              <span
                className={`${item.tapeClass} absolute -top-3.5 left-5 px-3 py-0.5 font-hand text-lg font-bold leading-tight text-ink`}
                style={{ transform: 'rotate(-1.5deg)' }}
              >
                {item.sticky}
              </span>

              <div className="flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-widest opacity-70">
                <span>{item.id} · {item.tag}</span>
                <span>{item.date}</span>
              </div>

              <h3 className="mt-3 font-sans text-lg font-bold leading-snug">
                {item.title}
              </h3>

              <p
                className={`mt-2 line-clamp-3 text-sm leading-relaxed ${
                  item.dark ? 'text-paper/80' : 'text-ink-soft'
                }`}
              >
                {item.note}
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-dashed border-current/25 pt-3">
                <span
                  className="inline-block h-3 w-3 rounded-full border border-ink"
                  style={{ backgroundColor: item.accentBg }}
                />
                <span className="font-hand text-lg font-bold underline decoration-dotted underline-offset-4">
                  read note →
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Thought Detail Popover */}
      {activeNote && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-xs"
          onClick={() => setActiveNote(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="relative w-full max-w-lg border-2 border-ink p-7 sketch-shadow-lg"
            style={{
              backgroundColor: activeNote.cardBg,
              color: activeNote.dark ? '#faf7f0' : '#191816',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <span
              className={`${activeNote.tapeClass} absolute -top-3.5 left-6 px-4 py-0.5 font-hand text-xl font-bold text-ink`}
            >
              {activeNote.sticky}
            </span>

            <button
              type="button"
              onClick={() => setActiveNote(null)}
              aria-label="Close note"
              className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center border-2 border-ink bg-card text-ink hover:bg-sun"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="mt-2 font-mono text-[11px] uppercase tracking-widest opacity-70">
              {activeNote.id} · {activeNote.tag} · {activeNote.date}
            </p>
            <h3 className="mt-2 font-sans text-2xl font-extrabold">
              {activeNote.title}
            </h3>
            <p
              className={`mt-4 text-base leading-relaxed ${
                activeNote.dark ? 'text-paper/85' : 'text-ink-soft'
              }`}
            >
              {activeNote.note}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
