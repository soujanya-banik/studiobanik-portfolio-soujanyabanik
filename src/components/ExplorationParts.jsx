import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { PostageStamp } from './Doodles'

// Bold cover palettes inspired by Studio Banik + Swiss editorial reference
export const BOOK_THEMES = {
  'E-01': {
    spineBg: '#c8422a',
    spineInk: '#fff7f2',
    coverBg: '#e4573d',
    coverInk: '#191816',
    coverMuted: '#3b150e',
    gridLine: 'rgba(25,24,22,0.16)',
    pattern: 'swiss-grid',
  },
  'E-02': {
    spineBg: '#272624',
    spineInk: '#faf7f0',
    coverBg: '#f8f6f0',
    coverInk: '#191816',
    coverMuted: '#4e4b45',
    gridLine: 'rgba(25,24,22,0.08)',
    pattern: 'minimal-line',
  },
  'E-03': {
    spineBg: '#176c41',
    spineInk: '#f4fbf7',
    coverBg: '#1f8a54',
    coverInk: '#fffdf8',
    coverMuted: '#d6f5e3',
    gridLine: 'rgba(255,253,248,0.16)',
    pattern: 'swiss-grid',
  },
  'E-04': {
    spineBg: '#1b4cb8',
    spineInk: '#eff6ff',
    coverBg: '#2563eb',
    coverInk: '#fffdf8',
    coverMuted: '#dbeafe',
    gridLine: 'rgba(255,253,248,0.16)',
    pattern: 'dot-matrix',
  },
  'E-05': {
    spineBg: '#cf9e14',
    spineInk: '#191816',
    coverBg: '#f6c945',
    coverInk: '#191816',
    coverMuted: '#403412',
    gridLine: 'rgba(25,24,22,0.14)',
    pattern: 'diagonal',
  },
  'E-06': {
    spineBg: '#e2ded5',
    spineInk: '#191816',
    coverBg: '#1f1e1c',
    coverInk: '#faf7f0',
    coverMuted: '#c8c2b6',
    gridLine: 'rgba(250,247,240,0.12)',
    pattern: 'minimal-line',
  },
}

const FALLBACK_THEMES = Object.values(BOOK_THEMES)

export function getBookTheme(item, index = 0) {
  return BOOK_THEMES[item.id] || FALLBACK_THEMES[index % FALLBACK_THEMES.length]
}

// Collapsed book spine matches each book's accent color (Rock recs stays light stone)
export function getClosedSpineStyle(item, theme) {
  if (item.id === 'E-06') {
    return { bg: '#dad6ce', ink: '#191816', border: 'rgba(25,24,22,0.16)' }
  }
  const darkText =
    item.id === 'E-01' ||
    item.id === 'E-02' ||
    item.id === 'E-05' ||
    theme.coverInk === '#191816'
  return {
    bg: theme.coverBg,
    ink: darkText ? '#191816' : '#fffdf8',
    border: darkText ? 'rgba(25,24,22,0.18)' : 'rgba(255,255,255,0.14)',
  }
}

export function CoverPattern({ type, color }) {
  if (type === 'swiss-grid') {
    return (
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(to right, ${color} 1px, transparent 1px), linear-gradient(to bottom, ${color} 1px, transparent 1px)`,
          backgroundSize: '26px 26px',
        }}
        aria-hidden="true"
      />
    )
  }
  if (type === 'dot-matrix') {
    return (
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(${color} 1.4px, transparent 1.4px)`,
          backgroundSize: '18px 18px',
        }}
        aria-hidden="true"
      />
    )
  }
  if (type === 'diagonal') {
    return (
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `repeating-linear-gradient(-45deg, ${color} 0px, ${color} 1px, transparent 1px, transparent 14px)`,
        }}
        aria-hidden="true"
      />
    )
  }
  return (
    <div
      className="pointer-events-none absolute bottom-12 left-5 right-5 h-px"
      style={{ backgroundColor: color }}
      aria-hidden="true"
    />
  )
}

export function BookShelf({
  items,
  label = 'Book Shelf',
  startIndex = 0,
  activeId,
  onSelectBook,
  onOpenReader,
}) {
  const activeIdx = Math.max(
    0,
    items.findIndex((item) => item.id === activeId),
  )
  const activeBook = items[activeIdx] || items[0]

  const goPrev = () => {
    const next = (activeIdx - 1 + items.length) % items.length
    onSelectBook(items[next].id)
  }

  const goNext = () => {
    const next = (activeIdx + 1) % items.length
    onSelectBook(items[next].id)
  }

  return (
    <div className="relative overflow-hidden border-2 border-ink bg-[#0d0d0c] px-4 py-12 sketch-shadow-lg sm:px-10 sm:py-14">
      {/* Editorial flanking-line shelf label */}
      <div className="mb-10 flex items-center justify-center gap-4 sm:mb-12">
        <span className="h-px w-12 bg-paper/25 sm:w-20" aria-hidden="true" />
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-paper/65 sm:text-[11px]">
          {label} · {activeIdx + 1} / {items.length}
        </span>
        <span className="h-px w-12 bg-paper/25 sm:w-20" aria-hidden="true" />
      </div>

      {/* Interactive 3D Spine-to-Cover Shelf */}
      <div className="flex justify-center">
        <div className="flex max-w-full items-end gap-2.5 overflow-x-auto px-2 pb-4 pt-2 sm:gap-3.5 sm:overflow-visible">
          {items.map((item, idx) => {
            const globalNum = String(startIndex + idx + 1).padStart(2, '0')
            const isOpen = activeBook && activeBook.id === item.id
            const theme = getBookTheme(item, startIndex + idx)
            const closed = getClosedSpineStyle(item, theme)

            return (
              <div
                key={item.id}
                className={`relative shrink-0 transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen ? 'w-[228px] sm:w-[258px]' : 'w-[44px] sm:w-[52px]'
                }`}
                style={{ perspective: '1000px' }}
              >
                {isOpen ? (
                  <button
                    type="button"
                    onClick={() => onOpenReader(item)}
                    className="group relative flex h-[296px] w-full cursor-pointer items-stretch text-left transition-transform duration-500 sm:h-[336px]"
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: 'rotateY(-6deg) translateY(-6px)',
                    }}
                  >
                    {/* Angled left book spine */}
                    <div
                      className="relative flex w-[36px] shrink-0 flex-col items-center justify-between py-4 sm:w-[42px]"
                      style={{
                        backgroundColor: theme.spineBg,
                        color: theme.spineInk,
                        transformOrigin: 'right center',
                        transform: 'rotateY(-38deg)',
                        boxShadow: 'inset -6px 0 12px rgba(0,0,0,0.22)',
                      }}
                    >
                      <span className="font-mono text-[8px] font-bold tracking-widest opacity-80">
                        {globalNum}
                      </span>
                      <span
                        className="line-clamp-1 max-h-[195px] overflow-hidden font-sans text-[10px] font-semibold tracking-wider sm:max-h-[220px] sm:text-[11px]"
                        style={{ writingMode: 'vertical-rl' }}
                      >
                        {item.title}
                      </span>
                      <span className="font-mono text-[8px] font-bold uppercase opacity-75">
                        {item.kind === 'Essay' ? 'E' : 'N'}
                      </span>
                    </div>

                    {/* Front cover face */}
                    <div
                      className="relative flex flex-1 flex-col justify-between overflow-hidden p-5 sm:p-6"
                      style={{
                        backgroundColor: theme.coverBg,
                        color: theme.coverInk,
                        boxShadow:
                          'inset 4px 0 10px rgba(0,0,0,0.16), 8px 14px 28px rgba(0,0,0,0.55)',
                      }}
                    >
                      <CoverPattern type={theme.pattern} color={theme.gridLine} />

                      <div className="relative z-10 flex items-center justify-between gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.16em]">
                        <span style={{ color: theme.coverMuted }}>
                          {item.kind} · {item.tag}
                        </span>
                        <span style={{ color: theme.coverMuted }}>{item.readTime}</span>
                      </div>

                      <div className="relative z-10 my-auto py-3">
                        <h3 className="font-sans text-xl font-extrabold leading-[1.12] tracking-tight sm:text-[1.45rem]">
                          {item.title}
                        </h3>
                        <p
                          className="mt-3 line-clamp-3 text-[12px] leading-relaxed sm:text-[12.5px]"
                          style={{ color: theme.coverMuted }}
                        >
                          {item.excerpt}
                        </p>
                      </div>

                      <div className="relative z-10 flex items-center justify-between border-t border-current/25 pt-3 font-mono text-[9.5px] font-bold uppercase tracking-[0.18em]">
                        <span>{item.date}</span>
                        <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-0.5">
                          Read <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>

                      <span
                        className="pointer-events-none absolute bottom-0 right-0 top-0 w-[3px] bg-white/35"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSelectBook(item.id)}
                    title={`Open "${item.title}"`}
                    className="group relative flex h-[296px] w-full cursor-pointer flex-col items-center justify-between border-r py-4 transition-all duration-300 hover:-translate-y-2 sm:h-[336px]"
                    style={{
                      backgroundColor: closed.bg,
                      color: closed.ink,
                      borderColor: closed.border,
                    }}
                  >
                    <span className="font-mono text-[9px] font-bold tracking-widest opacity-70 group-hover:opacity-100">
                      {globalNum}
                    </span>
                    <span
                      className="max-h-[195px] overflow-hidden text-ellipsis whitespace-nowrap font-sans text-[11px] font-semibold tracking-wide sm:max-h-[220px] sm:text-xs"
                      style={{ writingMode: 'vertical-rl' }}
                    >
                      {item.title}
                    </span>
                    <span
                      className="h-2 w-2 rounded-full opacity-75 transition-transform group-hover:scale-125"
                      style={{ backgroundColor: closed.ink }}
                      aria-hidden="true"
                    />
                  </button>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Subtle shelf ledge + prev/next controls */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-paper/15 pt-5">
        <button
          type="button"
          onClick={goPrev}
          className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-paper/70 transition-colors hover:text-paper"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Prev
        </button>

        <button
          type="button"
          onClick={() => activeBook && onOpenReader(activeBook)}
          className="cursor-pointer font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-sun transition-colors hover:text-paper"
        >
          Open “{activeBook?.title}” →
        </button>

        <button
          type="button"
          onClick={goNext}
          className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-paper/70 transition-colors hover:text-paper"
        >
          Next
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  )
}

export function BookReaderModal({ reading, onClose }) {
  if (!reading) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-xs"
      onClick={onClose}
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
          onClick={onClose}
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
  )
}
