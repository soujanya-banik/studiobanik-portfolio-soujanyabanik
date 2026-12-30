import { useEffect } from 'react'
import { ArrowLeft, Award, Camera } from 'lucide-react'
import { awards, experience, leadership, skillGroups } from '../data/portfolio'
import { HandUnderline } from './Doodles'

function ExperiencePhotoSlot({ photoUrl, photoLabel, photoPortrait, photoCaption, alt }) {
  return (
    <div className={`relative mt-4 sm:mt-0 sm:shrink-0 ${photoPortrait ? 'sm:w-44' : 'sm:w-40'}`}>
      <div
        className="tape pointer-events-none absolute -top-2.5 left-1/2 z-10 h-4 w-12 -translate-x-1/2"
        style={{ transform: 'translateX(-50%) rotate(-3deg)' }}
        aria-hidden="true"
      />
      <figure
        className={`border-2 border-ink bg-white shadow-sm ${
          photoPortrait ? 'p-2 pb-5' : 'bg-paper-warm p-1'
        }`}
        style={{ transform: 'rotate(1.5deg)' }}
      >
        <div
          className={`overflow-hidden ${
            photoPortrait
              ? 'aspect-[3/4] border border-ink/20 bg-paper-warm'
              : 'aspect-[4/3]'
          }`}
        >
          {photoUrl ? (
            <img
              src={photoUrl}
              alt={alt}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1 border border-dashed border-ink/35 px-1 text-center text-ink-soft">
              <Camera className="h-4 w-4 opacity-70" />
              <span className="font-mono text-[9px] uppercase leading-tight tracking-wider">
                {photoLabel}
              </span>
            </div>
          )}
        </div>
        {photoCaption && (
          <figcaption className="mt-1.5 text-center font-hand text-base font-bold leading-none text-ink">
            {photoCaption}
          </figcaption>
        )}
      </figure>
    </div>
  )
}

export default function ExperiencePage({ focusId, onBackHome }) {
  useEffect(() => {
    if (focusId) {
      const el = document.getElementById(`exp-${focusId}`)
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' })
        }, 80)
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [focusId])

  return (
    <div className="min-h-screen sketch-paper">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        {/* Back button */}
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex cursor-pointer items-center gap-2 border-2 border-ink bg-card px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink sketch-shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-sun"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </button>

        {/* Page title */}
        <header className="mt-10 border-b-2 border-dashed border-ink/35 pb-10">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
            Full Experience Log
          </p>
          <h1 className="mt-2 font-pixel text-5xl font-bold uppercase tracking-tight text-ink sm:text-6xl">
            Experience
          </h1>
          <HandUnderline className="mt-1 h-3 w-40" color="#e4573d" />
          <p className="mt-3 max-w-2xl font-hand text-2xl font-semibold text-ink-soft">
            the long version — research programs, internships, clubs, awards &amp; the photos along the way
          </p>
        </header>

        {/* Full Timeline + Toolkit Grid */}
        <div className="mt-12 grid gap-14 lg:grid-cols-12">
          {/* Left: Detailed timeline with photo slots */}
          <div className="lg:col-span-8">
            <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">
              Roles, Internships &amp; Research
            </h2>

            <ol className="relative mt-6 space-y-7 border-l-2 border-dashed border-ink pl-7">
              {experience.map((entry) => (
                <li
                  key={entry.id}
                  id={`exp-${entry.id}`}
                  className={`relative border-2 border-ink bg-card p-6 sketch-shadow-sm transition-all ${
                    focusId === entry.id ? 'ring-4 ring-sun' : ''
                  }`}
                >
                  <span
                    className="absolute -left-[39px] top-6 h-5 w-5 rounded-full border-2 border-ink"
                    style={{ backgroundColor: entry.dotColor }}
                    aria-hidden="true"
                  />

                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-soft">
                        {entry.period}
                      </p>
                      <h3 className="mt-1 font-sans text-2xl font-extrabold text-ink">
                        {entry.role}
                      </h3>
                      <p className="font-hand text-2xl font-bold leading-snug text-coral">
                        {entry.company}
                      </p>
                      {entry.subtitle && (
                        <p className="mt-0.5 font-mono text-[11px] font-medium text-ink-soft">
                          {entry.subtitle}
                        </p>
                      )}
                      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                        {entry.summary}
                      </p>
                      {entry.bullets && entry.bullets.length > 0 && (
                        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-soft">
                          {entry.bullets.map((b, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                                style={{ backgroundColor: entry.dotColor }}
                              />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <ExperiencePhotoSlot
                      photoUrl={entry.photoUrl}
                      photoLabel={entry.photoLabel}
                      photoPortrait={entry.photoPortrait}
                      photoCaption={entry.photoCaption}
                      alt={`${entry.role} at ${entry.company}`}
                    />
                  </div>

                  {entry.gallery && entry.gallery.length > 0 && (
                    <div className="mt-6 border-t-2 border-dashed border-ink/25 pt-5">
                      <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
                        Snapshots
                      </p>
                      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                        {entry.gallery.map((photo, gIdx) => (
                          <figure
                            key={photo.url || gIdx}
                            className="relative border-2 border-ink bg-white p-1.5 pb-4 shadow-sm"
                            style={{
                              transform: `rotate(${gIdx % 2 === 0 ? '-1.6deg' : '1.4deg'})`,
                            }}
                          >
                            <div
                              className="tape pointer-events-none absolute -top-2 left-1/2 z-10 h-3.5 w-10 -translate-x-1/2"
                              aria-hidden="true"
                            />
                            <div className="aspect-[4/3] overflow-hidden border border-ink/20 bg-paper-warm">
                              <img
                                src={photo.url}
                                alt={photo.caption || `${entry.company} photo ${gIdx + 1}`}
                                className="h-full w-full object-cover object-top"
                              />
                            </div>
                            {photo.caption && (
                              <figcaption className="mt-1.5 text-center font-hand text-sm font-bold leading-none text-ink">
                                {photo.caption}
                              </figcaption>
                            )}
                          </figure>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </div>

          {/* Right: Toolkit + Leadership */}
          <aside className="space-y-8 lg:col-span-4">
            <div>
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">
                Interests &amp; Skills
              </h2>
              <div className="mt-6 space-y-5">
                {skillGroups.map((group) => (
                  <div
                    key={group.group}
                    className="border-2 border-ink bg-card p-5 sketch-shadow-sm"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-block h-3 w-3 rounded-full border border-ink"
                        style={{ backgroundColor: group.color }}
                      />
                      <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-ink">
                        {group.group}
                      </h3>
                    </div>
                    <ul className="mt-3.5 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="border border-ink bg-paper px-2.5 py-1 font-mono text-[11px] font-medium text-ink"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-2 border-ink bg-sun-soft p-5 sketch-shadow-sm">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-ink">
                Leadership &amp; Clubs
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-ink">
                {leadership.map((item) => (
                  <li
                    key={item.org}
                    className="border-b border-dashed border-ink/25 pb-2 last:border-b-0 last:pb-0"
                  >
                    <p className="font-bold">{item.role}</p>
                    <p className="text-xs text-ink-soft">{item.org}</p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* Awards & Honours */}
        <section className="mt-14 border-2 border-ink bg-card p-6 sketch-shadow sm:p-8">
          <div className="mb-4 flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink bg-sun text-ink">
              <Award className="h-4 w-4" />
            </span>
            <h2 className="font-pixel text-2xl font-bold uppercase tracking-tight text-ink">
              Awards &amp; Honours
            </h2>
            <span className="hidden font-hand text-xl font-semibold text-ink-soft sm:inline">
              (classes 9–11)
            </span>
          </div>
          <ul className="grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
            {awards.map((award) => (
              <li
                key={award}
                className="flex items-start gap-2.5 text-sm text-ink-soft"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                <span>{award}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-10 flex justify-center">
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
    </div>
  )
}
