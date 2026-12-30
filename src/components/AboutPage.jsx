import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react'
import { profile, skillStickers } from '../data/portfolio'
import { HandUnderline } from './Doodles'

const quickFacts = [
  {
    label: 'Based in',
    value: 'Kolkata, India',
    tape: 'tape-yellow',
    bg: '#faf3dc',
    rotate: '-1.4deg',
  },
  {
    label: 'Nickname',
    value: 'Banik / "Bone-ick"',
    tape: 'tape-blue',
    bg: '#eef4ff',
    rotate: '1.2deg',
  },
  {
    label: 'Core curiosity',
    value: 'History × Culture × Design × Tech × Economics',
    tape: 'tape-mint',
    bg: '#f0fbf4',
    rotate: '-0.8deg',
  },
  {
    label: 'Off-hours',
    value: 'Coffee, Gilmore Girls, badminton, evening swims & rock recs',
    tape: 'tape',
    bg: '#fffdf8',
    rotate: '1.5deg',
  },
]

export default function AboutPage({ onBackHome, onOpenExperience }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  return (
    <div className="min-h-screen sketch-paper">
      <div className="mx-auto max-w-5xl px-6 py-12 md:py-16">
        {/* Back button */}
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex cursor-pointer items-center gap-2 border-2 border-ink bg-card px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink sketch-shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-sun"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </button>

        {/* Header */}
        <header className="mt-10 border-b-2 border-dashed border-ink/35 pb-10">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
            01 / Full Story
          </p>
          <h1 className="mt-2 font-pixel text-5xl font-bold uppercase tracking-tight text-ink sm:text-6xl">
            About Me
          </h1>
          <HandUnderline className="mt-1 h-3 w-40" color="#e4573d" />
          <p className="mt-3 font-hand text-2xl font-bold text-coral sm:text-3xl">
            {profile.aboutSubline}
          </p>
        </header>

        {/* Photos + Full Bio */}
        <section className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          {/* Polaroids stack */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-5 lg:grid-cols-1 lg:gap-8">
            <figure
              className="relative mx-auto w-full max-w-[240px] border-2 border-ink bg-white p-2.5 pb-6 sketch-shadow"
              style={{ transform: 'rotate(-2.4deg)' }}
            >
              <div
                className="tape-blue absolute -top-3 left-1/2 z-10 h-5 w-16 -translate-x-1/2"
                aria-hidden="true"
              />
              <div className="aspect-[4/4.3] overflow-hidden border border-ink/25 bg-paper-warm">
                <img
                  src={profile.portraitUrl}
                  alt="Soujanya Banik holding a warm drink at a cafe"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <figcaption className="mt-2.5 text-center font-hand text-lg font-bold leading-none text-ink">
                banik · kolkata
              </figcaption>
            </figure>

            <figure
              className="relative mx-auto w-full max-w-[240px] border-2 border-ink bg-white p-2.5 pb-6 sketch-shadow"
              style={{ transform: 'rotate(2.1deg)' }}
            >
              <div
                className="tape-yellow absolute -top-3 left-1/2 z-10 h-5 w-16 -translate-x-1/2"
                aria-hidden="true"
              />
              <div className="aspect-[4/4.3] overflow-hidden border border-ink/25 bg-paper-warm">
                <img
                  src="/images/lodha-campus.jpg"
                  alt="Soujanya smiling on campus wearing her Lodha Genius Programme lanyard"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-2.5 text-center font-hand text-base font-bold leading-tight text-ink">
                at Ashoka University, LGP &apos;26
              </figcaption>
            </figure>
          </div>

          {/* Written story */}
          <div className="space-y-8 lg:col-span-7">
            <div className="border-2 border-ink bg-card p-6 sketch-shadow sm:p-8">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-cobalt">
                The Short &amp; Honest Version
              </p>
              <p className="mt-4 whitespace-pre-line font-hand text-[clamp(1.5rem,2.4vw,1.9rem)] font-semibold leading-[1.4] text-ink">
                {profile.aboutShort}
              </p>
              <div className="mt-6 inline-block border-2 border-ink bg-sun-soft px-4 py-1.5 font-hand text-2xl font-bold text-ink sketch-shadow-sm">
                “{profile.aboutMotto}”
              </div>
            </div>

            <div className="border-2 border-ink bg-paper-warm p-6 sketch-shadow-sm sm:p-7">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-coral" />
                <h2 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-ink">
                  How I Think &amp; Build
                </h2>
              </div>
              <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-ink-soft sm:text-base">
                <p>
                  For a while I thought I had to pick just one lane — art, math, computer science,
                  economics, or design. Now I&apos;m convinced the most interesting work lives right
                  where they overlap.
                </p>
                <p>
                  I like studying where ideas come from — especially South Asian art history and
                  everyday culture — and pairing that perspective with hands-on prototyping, systems
                  thinking, and technology that serves real people.
                </p>
                <p>
                  I still start projects before I fully know how I&apos;ll finish them. More room for
                  your full story can go right here whenever you want to expand it!
                </p>
              </div>
            </div>

            {/* Interests & Disciplines stickers */}
            <div>
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">
                Things I&apos;m Exploring
              </h2>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {skillStickers.map((sticker) => (
                  <span
                    key={sticker.label}
                    className="inline-block border-2 border-ink px-4 py-1.5 font-sans text-sm font-bold sketch-shadow-sm transition-transform hover:-translate-y-0.5 hover:rotate-0"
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

            {/* Education */}
            <div>
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">
                Education
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {profile.education.map((edu) => (
                  <div
                    key={edu.school}
                    className="border-2 border-ink bg-card px-5 py-4 sketch-shadow-sm"
                  >
                    <p className="font-sans text-base font-extrabold text-ink">{edu.school}</p>
                    <p className="mt-1 font-mono text-[10.5px] uppercase tracking-wider text-ink-soft">
                      {edu.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Pinned Quick Facts */}
        <section className="mt-16">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink-soft">
            Field Notes About Me
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {quickFacts.map((fact) => (
              <div
                key={fact.label}
                className="relative border-2 border-ink p-5 pt-6 sketch-shadow-sm"
                style={{ backgroundColor: fact.bg, transform: `rotate(${fact.rotate})` }}
              >
                <span
                  className={`${fact.tape} absolute -top-3 left-5 h-5 w-14`}
                  aria-hidden="true"
                />
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink-soft">
                  {fact.label}
                </p>
                <p className="mt-2 font-hand text-xl font-bold leading-snug text-ink">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom actions */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex cursor-pointer items-center gap-2 border-2 border-ink bg-card px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-widest text-ink sketch-shadow-sm hover:bg-sun"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>
          <button
            type="button"
            onClick={onOpenExperience}
            className="inline-flex cursor-pointer items-center gap-2 border-2 border-ink bg-ink px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-widest text-paper sketch-shadow-sm hover:bg-cobalt"
          >
            Read Experience Log
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
