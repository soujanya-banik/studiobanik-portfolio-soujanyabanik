import { ArrowRight } from 'lucide-react'
import { profile, skillStickers } from '../data/portfolio'
import { HandUnderline } from './Doodles'

export default function About({ onOpenAbout }) {
  return (
    <section id="about" className="border-t-2 border-ink sketch-paper">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        {/* Two-line calm heading */}
        <div className="mb-10 flex flex-col items-center text-center md:mb-12">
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

        {/* Phone/Tablet: 2 Polaroids side-by-side above bio; Laptop (lg+): 3-column spread unchanged */}
        <div className="grid grid-cols-2 items-center gap-x-4 gap-y-10 sm:gap-x-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Polaroid (#1 on mobile/tablet, slightly higher on laptop) */}
          <div className="order-1 col-span-1 flex justify-center lg:order-1 lg:col-span-3 lg:self-start lg:-mt-6">
            <figure
              className="sketch-card-tilt relative w-full max-w-[175px] border-2 border-ink bg-white p-2 pb-5 sketch-shadow sm:max-w-[208px] sm:p-2.5 sm:pb-6 lg:w-52"
              style={{ transform: 'rotate(-3deg)' }}
            >
              <div
                className="tape-blue absolute -top-3 left-1/2 z-10 h-5 w-14 -translate-x-1/2 sm:w-16"
                style={{ transform: 'translateX(-50%) rotate(2deg)' }}
                aria-hidden="true"
              />
              <div className="aspect-[4/4.3] overflow-hidden border border-ink/25 bg-paper-warm">
                <img
                  src={profile.portraitUrl}
                  alt="Soujanya Banik holding a warm drink at a cafe"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="mt-2 text-center font-hand text-base font-bold leading-none text-ink sm:mt-2.5 sm:text-xl">
                banik · kolkata
              </figcaption>
            </figure>
          </div>

          {/* Right Polaroid (#2 side-by-side on mobile/tablet, right col on laptop) */}
          <div className="order-2 col-span-1 flex justify-center lg:order-3 lg:col-span-3">
            <figure
              className="sketch-card-tilt relative w-full max-w-[175px] border-2 border-ink bg-white p-2 pb-5 sketch-shadow sm:max-w-[208px] sm:p-2.5 sm:pb-6 lg:w-52"
              style={{ transform: 'rotate(2.6deg)' }}
            >
              <div
                className="tape-yellow absolute -top-3 left-1/2 z-10 h-5 w-14 -translate-x-1/2 sm:w-16"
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
              <figcaption className="mt-2 text-center font-hand text-sm font-bold leading-tight text-ink sm:mt-2.5 sm:text-base">
                at Ashoka University, LGP &apos;26
              </figcaption>
            </figure>
          </div>

          {/* Center bio + motto + education + stickers (below photos on mobile/tablet, middle col on laptop) */}
          <div className="order-3 col-span-2 mx-auto max-w-xl text-center lg:order-2 lg:col-span-6">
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

            {/* Small Read more link opening full About Me page */}
            {onOpenAbout && (
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={onOpenAbout}
                  className="group inline-flex cursor-pointer items-center gap-1.5 border-2 border-ink bg-card px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink sketch-shadow-sm transition-all hover:-translate-y-0.5 hover:bg-sun"
                >
                  Read more
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
