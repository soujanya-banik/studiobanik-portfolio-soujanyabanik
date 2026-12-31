import { useRef, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import { profile } from '../data/portfolio'

const topTicks = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60]

function DraggablePolaroid({
  src,
  alt,
  caption,
  initialPos,
  rotate,
  objectPos = 'object-center',
  zIndex,
  onFocus,
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const dragRef = useRef({ px: 0, py: 0, ox: 0, oy: 0 })

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    onFocus()
    dragRef.current = { px: e.clientX, py: e.clientY, ox: offset.x, oy: offset.y }
    setDragging(true)
  }

  const onPointerMove = (e) => {
    if (!dragging) return
    setOffset({
      x: dragRef.current.ox + (e.clientX - dragRef.current.px),
      y: dragRef.current.oy + (e.clientY - dragRef.current.py),
    })
  }

  const onPointerUp = (e) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    setDragging(false)
  }

  return (
    <figure
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      role="img"
      aria-label={`${caption} — drag to move on the cutting mat`}
      className={`mat-polaroid absolute select-none touch-none border-2 border-ink bg-white p-2 pb-5 shadow-[0_14px_26px_rgba(8,24,16,0.4)] transition-shadow md:w-[138px] lg:w-[152px] xl:w-[172px] ${
        dragging ? 'cursor-grabbing shadow-[0_22px_34px_rgba(8,24,16,0.52)]' : 'cursor-grab'
      } ${initialPos}`}
      style={{
        zIndex,
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0) rotate(${dragging ? 0 : rotate}deg)`,
        transition: dragging ? 'none' : 'transform 180ms ease-out',
      }}
    >
      <div
        className="tape pointer-events-none absolute -top-2.5 left-1/2 z-10 h-4 w-12 -translate-x-1/2"
        style={{ transform: 'translateX(-50%) rotate(-3deg)' }}
        aria-hidden="true"
      />
      <div className="aspect-[4/4.5] overflow-hidden border border-ink/20 bg-paper-warm">
        <img
          src={src}
          alt={alt}
          draggable={false}
          className={`pointer-events-none h-full w-full object-cover ${objectPos}`}
        />
      </div>
      <figcaption className="mt-2 text-center font-hand text-[13px] font-bold leading-tight text-ink sm:text-sm">
        {caption}
      </figcaption>
    </figure>
  )
}

export default function Hero() {
  const [topPolaroid, setTopPolaroid] = useState('moon')

  return (
    <section
      id="top"
      className="relative overflow-hidden warm-table px-3 py-5 sm:px-5 sm:py-6 lg:px-6 lg:py-6"
    >
      {/* FULL-WIDTH deep architectural green cutting mat on warm paper table */}
      <div
        className="arch-mat relative flex min-h-[calc(100vh-116px)] w-full items-center justify-center rounded-xl border-2 border-ink px-4 py-12 sm:px-8 sm:py-14 md:px-12 lg:min-h-[690px]"
        style={{ transform: 'rotate(-0.4deg)' }}
      >
        {/* Crisp printed inner mat border */}
        <div
          className="pointer-events-none absolute inset-3 rounded-md border border-mat-line/45 sm:inset-4 md:inset-5"
          aria-hidden="true"
        />

        {/* Diagonal angle guide lines */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
          preserveAspectRatio="none"
          viewBox="0 0 1400 760"
          fill="none"
          aria-hidden="true"
        >
          <line x1="0" y1="760" x2="860" y2="0" stroke="#d4ebdd" strokeWidth="1" strokeDasharray="6 6" />
          <line x1="540" y1="760" x2="1400" y2="0" stroke="#d4ebdd" strokeWidth="1" strokeDasharray="6 6" />
          <line x1="0" y1="0" x2="860" y2="760" stroke="#d4ebdd" strokeWidth="1" strokeDasharray="6 6" />
        </svg>

        {/* Top ruler scale markings */}
        <div
          className="pointer-events-none absolute left-8 right-8 top-4 hidden items-end justify-between font-mono text-[10px] font-semibold tracking-widest text-mat-line/75 md:flex lg:top-5"
          aria-hidden="true"
        >
          {topTicks.map((n) => (
            <div key={n} className="flex flex-col items-center gap-0.5">
              <span>{n}</span>
              <span className="h-2 w-px bg-mat-line/65" />
            </div>
          ))}
        </div>

        {/* Bottom-left mat spec markings */}
        <div
          className="pointer-events-none absolute bottom-3 left-7 hidden items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-mat-line/75 sm:flex"
          aria-hidden="true"
        >
          <span>A2 Cutting Mat</span>
          <span className="text-mat-line/40">·</span>
          <span>Grid 10mm</span>
        </div>

        {/* Subtle bottom-center hint */}
        <div
          className="mat-polaroid pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 font-mono text-[9.5px] font-semibold uppercase tracking-[0.18em] text-mat-line/70"
          aria-hidden="true"
        >
          drag polaroids around the mat
        </div>

        {/* Bottom-right mat scale */}
        <div
          className="pointer-events-none absolute bottom-3 right-7 hidden font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-mat-line/75 sm:block"
          aria-hidden="true"
        >
          Scale 1:1 · cm
        </div>

        {/* Movable Polaroid #1: LGP '26 Certificate (top-left mat space) */}
        <DraggablePolaroid
          src="/images/lgp/lgp-certificate.jpg"
          alt="Soujanya Banik holding her Lodha Genius Programme 2026 Certificate"
          caption="lgp '26"
          initialPos="md:left-4 md:top-12 lg:left-8 lg:top-16"
          rotate={-6}
          objectPos="object-top"
          zIndex={topPolaroid === 'cert' ? 35 : 22}
          onFocus={() => setTopPolaroid('cert')}
        />

        {/* Movable Polaroid #2: Telescope Viewing (bottom-left mat space) */}
        <DraggablePolaroid
          src="/images/lgp/lgp-telescope.jpg"
          alt="Soujanya viewing the night sky through binoculars next to a telescope at LGP"
          caption="stargazing night"
          initialPos="md:left-6 md:bottom-10 lg:left-14 lg:bottom-12"
          rotate={4.5}
          objectPos="object-center"
          zIndex={topPolaroid === 'telescope' ? 35 : 22}
          onFocus={() => setTopPolaroid('telescope')}
        />

        {/* Movable Polaroid #3: Moon via Telescope (top-right, above "serve the people around it.") */}
        <DraggablePolaroid
          src="/images/lgp/lgp-moon.jpg"
          alt="Moon taken from my phone via telescope at LGP"
          caption="Moon taken from my phone via telescope"
          initialPos="md:right-4 md:top-14 lg:right-8 lg:top-20"
          rotate={6}
          objectPos="object-center"
          zIndex={topPolaroid === 'moon' ? 35 : 22}
          onFocus={() => setTopPolaroid('moon')}
        />

        {/* CENTER: Normal off-white slightly crumpled paper + two masking tapes */}
        <div
          className="relative z-10 mx-auto w-full max-w-[720px]"
          style={{ transform: 'rotate(-0.4deg)' }}
        >
          {/* Top-right masking tape */}
          <div
            className="tape pointer-events-none absolute -right-5 -top-3 z-30 h-8 w-28"
            style={{ transform: 'rotate(38deg)' }}
            aria-hidden="true"
          />

          {/* Bottom-left masking tape */}
          <div
            className="tape pointer-events-none absolute -bottom-3 -left-5 z-30 h-8 w-28"
            style={{ transform: 'rotate(38deg)' }}
            aria-hidden="true"
          />

          {/* Torn top blue-ink cutout label */}
          <div className="relative z-20 -mb-5 flex justify-center">
            <span
              className="torn-strip inline-block bg-white px-6 py-1.5 font-hand text-2xl font-bold text-zine-blue sm:text-3xl"
              style={{
                transform: 'rotate(-3deg)',
                filter: 'drop-shadow(0 3px 5px rgba(10, 28, 16, 0.22))',
              }}
            >
              {profile.role}
            </span>
          </div>

          {/* Clean normal slightly crumpled white paper sheet */}
          <div className="torn-paper sheet-shadow relative z-10 border-2 border-ink/85 px-8 pb-12 pt-12 sm:px-14 sm:pb-14 sm:pt-14">
            <div className="flex flex-col items-center text-center">
              {/* Equal-size bold signal-red pixelated "SOUJANYA BANIK" */}
              <h1
                className="font-pixel text-[clamp(3.4rem,10.5vw,6.6rem)] font-bold uppercase leading-[0.88] tracking-[0.03em] text-zine-red"
                style={{ transform: 'rotate(-1deg)' }}
              >
                <span className="block" style={{ transform: 'rotate(-0.8deg)' }}>
                  {profile.firstName}
                </span>
                <span className="mt-1 block" style={{ transform: 'rotate(1.2deg)' }}>
                  {profile.lastName}
                </span>
              </h1>

              {/* Torn bottom blue-ink cutout strip */}
              <div className="relative z-20 mt-4">
                <span
                  className="torn-strip inline-block bg-white px-6 py-1 font-hand text-2xl font-bold text-zine-blue sm:text-[1.75rem]"
                  style={{
                    transform: 'rotate(1.4deg)',
                    filter: 'drop-shadow(0 3px 5px rgba(10, 28, 16, 0.2))',
                  }}
                >
                  {profile.brand} · {profile.location}
                </span>
              </div>

              {/* Quiet availability + philosophy */}
              <p className="mt-5 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-soft">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-zine-blue" />
                {profile.availability}
              </p>

              <p className="mt-3 max-w-xl font-sans text-lg font-bold leading-snug tracking-tight text-ink sm:text-[1.28rem]">
                {profile.taglinePrefix}{' '}
                <span className="highlighter-sun whitespace-nowrap">
                  {profile.taglineHighlight}
                </span>{' '}
                {profile.taglineEnd}
              </p>

              <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-mono text-[10px] font-medium uppercase tracking-widest text-ink-soft">
                {profile.heroInterests.map((interest, idx) => (
                  <span key={interest} className="inline-flex items-center gap-2">
                    <span>{interest}</span>
                    {idx < profile.heroInterests.length - 1 && (
                      <span className="text-zine-red" aria-hidden="true">·</span>
                    )}
                  </span>
                ))}
              </div>

              {/* Quiet scroll down cue */}
              <a
                href="#about"
                className="group mt-6 inline-flex flex-col items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-soft transition-colors hover:text-ink"
              >
                <span>Scroll down</span>
                <ArrowDown className="h-4 w-4 text-zine-blue transition-transform group-hover:translate-y-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
