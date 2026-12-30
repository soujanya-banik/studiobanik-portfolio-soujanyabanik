import { Camera } from 'lucide-react'
import { profile, skillStickers } from '../data/portfolio'
import { HandUnderline } from './Doodles'

function PhotoSlotPolaroid({ label, caption, tapeClass, rotate, className = '' }) {
  return (
    <figure
      className={`sketch-card-tilt relative border-2 border-ink bg-card p-2.5 pb-6 sketch-shadow ${className}`}
      style={{ transform: `rotate(${rotate})` }}
    >
      <div
        className={`${tapeClass} absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2`}
        style={{ transform: 'translateX(-50%) rotate(2deg)' }}
        aria-hidden="true"
      />
      <div className="flex aspect-[4/4.3] flex-col items-center justify-center gap-1.5 border-2 border-ink bg-paper-warm px-2 text-center text-ink-soft">
        <Camera className="h-5 w-5 opacity-70" />
        <span className="font-mono text-[10px] uppercase tracking-wider">
          {label}
        </span>
      </div>
      <figcaption className="mt-2.5 text-center font-hand text-lg font-semibold text-ink">
        {caption}
      </figcaption>
    </figure>
  )
}

export default function About() {
  return (
    <section id="about" className="border-t-2 border-ink sketch-paper">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        {/* Two-line calm heading */}
        <div className="mb-12 flex flex-col items-center text-center">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
            01 / About Me
          </p>
          <h2 className="mt-2 font-pixel text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            {profile.aboutHeading}
          </h2>
          <p className="mt-2 font-hand text-2xl font-bold text-coral sm:text-3xl">
            {profile.aboutSubline}
          </p>
        </div>

        {/* Airy 3-column spread (bottom 4-polaroid strip removed) */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* Left column: Real Polaroid portrait */}
          <div className="flex justify-center lg:col-span-3">
            <figure
              className="sketch-card-tilt relative w-52 border-2 border-ink bg-white sketch-shadow"
              style={{ transform: 'rotate(-3deg)' }}
            >
              <div
                className="tape-blue absolute -top-3.5 left-1/2 z-10 h-6 w-20 -translate-x-1/2"
                style={{ transform: 'translateX(-50%) rotate(2deg)' }}
                aria-hidden="true"
              />
              <img
                src={profile.portraitUrl}
                alt="Soujanya Banik holding a warm drink at a cafe — Polaroid portrait"
                className="block h-auto w-full object-cover"
              />
              <figcaption className="pointer-events-none absolute bottom-3 left-0 right-0 text-center font-hand text-xl font-bold text-ink/90">
                banik · kolkata
              </figcaption>
            </figure>
          </div>

          {/* Center short handwritten intro + motto + education + stickers */}
          <div className="mx-auto max-w-xl text-center lg:col-span-6">
            <p className="whitespace-pre-line font-hand text-[clamp(1.5rem,2.2vw,1.95rem)] font-semibold leading-[1.35] text-ink">
              {profile.aboutShort}
            </p>

            <div className="mt-5 flex flex-col items-center">
              <span className="inline-block border-2 border-ink bg-sun-soft px-4 py-1 font-hand text-2xl font-bold text-ink sketch-shadow-sm">
                “{profile.aboutMotto}”
              </span>
              <HandUnderline className="mt-2 h-3 w-36" color="#e4573d" />
            </div>

            {/* Education pills */}
            <div className="mt-7 grid gap-3 text-left sm:grid-cols-2">
              {profile.education.map((edu) => (
                <div
                  key={edu.school}
                  className="border-2 border-ink bg-card px-4 py-3 sketch-shadow-sm"
                >
                  <p className="font-sans text-sm font-bold text-ink">{edu.school}</p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-ink-soft">
                    {edu.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Craft & interest stickers */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
              {skillStickers.map((sticker) => (
                <span
                  key={sticker.label}
                  className="inline-block border-2 border-ink px-3.5 py-1.5 font-sans text-sm font-bold sketch-shadow-sm transition-transform hover:-translate-y-0.5 hover:rotate-0"
                  style={{
                    backgroundColor: sticker.bg,
                    color: sticker.ink,
                    transform: `rotate(${sticker.rotate})`,
                  }}
                >
                  {sticker.label}
                </span>
              ))}
            </div>
          </div>

          {/* Right column: Second real portrait Polaroid */}
          <div className="flex justify-center lg:col-span-3">
            <figure
              className="sketch-card-tilt relative w-52 border-2 border-ink bg-white p-2.5 pb-6 sketch-shadow"
              style={{ transform: 'rotate(2.6deg)' }}
            >
              <div
                className="tape-yellow absolute -top-3 left-1/2 z-10 h-5 w-16 -translate-x-1/2"
                style={{ transform: 'translateX(-50%) rotate(2deg)' }}
                aria-hidden="true"
              />
              <div className="aspect-[4/4.3] overflow-hidden border border-ink/25 bg-paper-warm">
                <img
                  src="/images/lodha-campus.jpg"
                  alt="Soujanya smiling on campus wearing her Lodha Genius Programme lanyard"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-2.5 text-center font-hand text-xl font-bold leading-none text-ink">
                lgp campus
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
