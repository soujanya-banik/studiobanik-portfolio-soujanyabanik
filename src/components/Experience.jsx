import { Award, Camera } from 'lucide-react'
import { awards, experience, leadership, skillGroups } from '../data/portfolio'

function ExperiencePhotoSlot({ photoUrl, photoLabel, alt }) {
  return (
    <div className="relative mt-4 sm:mt-0 sm:w-36 sm:shrink-0">
      <div
        className="tape pointer-events-none absolute -top-2.5 left-1/2 z-10 h-4 w-12 -translate-x-1/2"
        style={{ transform: 'translateX(-50%) rotate(-3deg)' }}
        aria-hidden="true"
      />
      <div
        className="aspect-[4/3] overflow-hidden border-2 border-ink bg-paper-warm p-1 shadow-xs"
        style={{ transform: 'rotate(1.5deg)' }}
      >
        {photoUrl ? (
          <img
            src={photoUrl}
            alt={alt}
            className="h-full w-full object-cover"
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
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="border-t-2 border-ink bg-paper">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid gap-14 md:grid-cols-12">
          {/* Left: Toolkit + Leadership */}
          <div className="space-y-8 md:col-span-5">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
                03 / Toolkit
              </p>
              <h2 className="mt-2 font-pixel text-3xl font-bold uppercase tracking-tight text-ink sm:text-4xl">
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

            {/* Leadership snapshot card */}
            <div className="border-2 border-ink bg-sun-soft p-5 sketch-shadow-sm">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-ink">
                Leadership &amp; Clubs
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-ink">
                {leadership.map((item) => (
                  <li
                    key={item.org}
                    className="flex items-baseline justify-between gap-3 border-b border-dashed border-ink/25 pb-1.5 last:border-b-0 last:pb-0"
                  >
                    <span className="font-bold">{item.role}</span>
                    <span className="text-right text-xs text-ink-soft">{item.org}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Hand-drawn sketchbook timeline with photo slots */}
          <div className="md:col-span-7">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
              03 / Chapters
            </p>
            <h2 className="mt-2 font-pixel text-3xl font-bold uppercase tracking-tight text-ink sm:text-4xl">
              Experience
            </h2>

            <ol className="relative mt-6 space-y-6 border-l-2 border-dashed border-ink pl-7">
              {experience.map((entry) => (
                <li
                  key={`${entry.role}-${entry.company}-${entry.period}`}
                  className="relative border-2 border-ink bg-card p-5 sketch-shadow-sm"
                >
                  <span
                    className="absolute -left-[39px] top-6 h-5 w-5 rounded-full border-2 border-ink"
                    style={{ backgroundColor: entry.dotColor }}
                    aria-hidden="true"
                  />

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-soft">
                        {entry.period}
                      </p>
                      <h3 className="mt-1 font-sans text-xl font-extrabold text-ink">
                        {entry.role}
                      </h3>
                      <p className="font-hand text-xl font-bold leading-snug text-coral">
                        {entry.company}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                        {entry.summary}
                      </p>
                      {entry.bullets && entry.bullets.length > 0 && (
                        <ul className="mt-2.5 space-y-1.5 text-sm leading-relaxed text-ink-soft">
                          {entry.bullets.map((b, i) => (
                            <li key={i} className="flex items-start gap-2">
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
                      alt={`${entry.role} at ${entry.company}`}
                    />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Full-width Awards & Honours strip */}
        <div className="mt-14 border-2 border-ink bg-card p-6 sketch-shadow sm:p-7">
          <div className="mb-4 flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink bg-sun text-ink">
              <Award className="h-4 w-4" />
            </span>
            <h3 className="font-pixel text-2xl font-bold uppercase tracking-tight text-ink">
              Awards &amp; Honours
            </h3>
            <span className="hidden font-hand text-xl font-semibold text-ink-soft sm:inline">
              (classes 9–11)
            </span>
          </div>
          <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {awards.map((award) => (
              <li
                key={award}
                className="flex items-start gap-2 text-sm text-ink-soft"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                <span>{award}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
