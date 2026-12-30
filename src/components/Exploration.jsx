import { useState } from 'react'
import { ArrowRight, X } from 'lucide-react'
import { explorations } from '../data/portfolio'
import { HandUnderline, PostageStamp } from './Doodles'

const filters = ['All', 'Note', 'Essay']

export default function Exploration() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [expanded, setExpanded] = useState(false)
  const [reading, setReading] = useState(null)

  const filtered =
    activeFilter === 'All'
      ? explorations
      : explorations.filter((item) => item.kind === activeFilter)

  const hasMore = filtered.length > 4
  const visible = expanded ? filtered : filtered.slice(0, 4)

  return (
    <section id="exploration" className="border-t-2 border-ink dot-paper">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mb-12 flex flex-col items-center text-center">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
            05 / Thoughts &amp; Writing
          </p>
          <h2 className="mt-2 font-pixel text-4xl font-bold uppercase tracking-tight text-ink sm:text-5xl">
            Exploration
          </h2>
          <HandUnderline className="mt-1 h-2.5 w-32" color="#2563eb" />
          <p className="mt-3 max-w-lg font-hand text-2xl font-semibold text-ink-soft">
            notes, sketches, half-formed ideas &amp; longer essays all pinned together
          </p>

          {/* Filter pills: All / Note / Essay */}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setActiveFilter(f)
                  setExpanded(false)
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

        {/* Combined tilted sketchbook cards (4 tiles shown by default) */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setReading(item)}
              className="sketch-card-tilt relative flex cursor-pointer flex-col justify-between border-2 border-ink p-5 pt-7 text-left sketch-shadow"
              style={{
                backgroundColor: item.cardBg,
                color: item.dark ? '#faf7f0' : '#191816',
                transform: `rotate(${item.rotate})`,
              }}
            >
              <span
                className={`${item.tapeClass} absolute -top-3.5 left-5 px-3 py-0.5 font-hand text-lg font-bold leading-tight text-ink`}
                style={{ transform: 'rotate(-1.5deg)' }}
              >
                {item.sticky}
              </span>

              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-semibold uppercase tracking-widest opacity-75">
                  <span>
                    {item.kind} · {item.tag}
                  </span>
                  <span>{item.date}</span>
                </div>

                <h3 className="mt-3 font-sans text-lg font-extrabold leading-snug">
                  {item.title}
                </h3>

                <p
                  className={`mt-2 line-clamp-3 text-sm leading-relaxed ${
                    item.dark ? 'text-paper/80' : 'text-ink-soft'
                  }`}
                >
                  {item.excerpt}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-dashed border-current/25 pt-3">
                <span className="font-mono text-[10px] uppercase tracking-wider opacity-70">
                  {item.readTime} read
                </span>
                <span className="font-hand text-lg font-bold underline decoration-dotted underline-offset-[6px] [text-decoration-skip-ink:auto]">
                  open {item.kind.toLowerCase()} →
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Compact bar below the 4 tiles to expand the rest */}
        {hasMore && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="group inline-flex cursor-pointer items-center gap-3 border-2 border-ink bg-sun px-6 py-2.5 sketch-shadow-sm transition-all hover:-translate-y-0.5 hover:bg-card"
            >
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
                Explore
              </span>
              <span className="h-3.5 w-px bg-ink/35" aria-hidden="true" />
              <span className="font-hand text-2xl font-bold leading-none text-ink">
                {expanded ? 'Show fewer' : 'Enter My Head'}
              </span>
              <ArrowRight
                className={`h-4 w-4 text-ink transition-transform ${
                  expanded ? '-rotate-90' : 'group-hover:translate-x-1'
                }`}
              />
            </button>
          </div>
        )}
      </div>

      {/* Exploration Reader Modal */}
      {reading && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-xs"
          onClick={() => setReading(null)}
        >
          <article
            role="dialog"
            aria-modal="true"
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto border-2 border-ink p-7 sketch-shadow-lg sm:p-10"
            style={{
              backgroundColor: reading.cardBg,
              color: reading.dark ? '#faf7f0' : '#191816',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <span
              className={`${reading.tapeClass} absolute -top-3.5 left-6 px-4 py-0.5 font-hand text-xl font-bold text-ink`}
            >
              {reading.sticky}
            </span>

            <button
              type="button"
              onClick={() => setReading(null)}
              aria-label="Close entry"
              className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center border-2 border-ink bg-card text-ink hover:bg-sun"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mt-2 flex flex-wrap items-center gap-3">
              <PostageStamp bg={reading.accentBg} rotate="-2deg">
                <span className="text-ink">{reading.kind}</span>
              </PostageStamp>
              <span className="font-mono text-xs uppercase opacity-75">
                {reading.tag} · {reading.date} · {reading.readTime} read
              </span>
            </div>

            <h3 className="mt-4 pr-8 font-sans text-3xl font-extrabold leading-tight">
              {reading.title}
            </h3>

            <div
              className={`mt-6 space-y-4 border-t-2 border-dashed border-current/25 pt-6 text-base leading-relaxed ${
                reading.dark ? 'text-paper/85' : 'text-ink-soft'
              }`}
            >
              {reading.body.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </article>
        </div>
      )}
    </section>
  )
}
