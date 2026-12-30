import { useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { posts } from '../data/portfolio'
import { PostageStamp } from './Doodles'

export default function Blog() {
  const [reading, setReading] = useState(null)

  return (
    <section id="writing" className="border-t-2 border-ink sketch-paper">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-soft">
              04 / Journal &amp; Essays
            </p>
            <h2 className="mt-2 font-pixel text-4xl font-bold uppercase tracking-tight text-ink sm:text-5xl">
              Writing
            </h2>
          </div>
          <span
            className="inline-block self-start font-hand text-2xl font-bold text-coral sm:self-auto"
            style={{ transform: 'rotate(-3deg)' }}
          >
            long-form field notes ↙
          </span>
        </div>

        <div className="divide-y-2 divide-dashed divide-ink/35 border-y-2 border-ink">
          {posts.map((post) => (
            <button
              type="button"
              key={post.id}
              onClick={() => setReading(post)}
              className="group flex w-full cursor-pointer flex-col justify-between gap-4 px-2 py-7 text-left transition-colors hover:bg-sun-soft/55 sm:flex-row sm:items-center sm:px-5"
            >
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-3">
                  <PostageStamp bg={post.stampBg} rotate="-1.5deg">
                    {post.stamp}
                  </PostageStamp>
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-ink-soft">
                    {post.date} · {post.readTime}
                  </span>
                </div>

                <h3 className="mt-3 font-sans text-xl font-extrabold text-ink group-hover:underline decoration-2 underline-offset-4 sm:text-2xl">
                  {post.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                  {post.excerpt}
                </p>
              </div>

              <span className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-ink bg-card text-ink transition-all group-hover:bg-ink group-hover:text-paper group-hover:sketch-shadow-sm">
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {reading && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-xs"
          onClick={() => setReading(null)}
        >
          <article
            role="dialog"
            aria-modal="true"
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto border-2 border-ink bg-paper p-7 sketch-shadow-lg sm:p-10 sketch-paper"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setReading(null)}
              aria-label="Close article"
              className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center border-2 border-ink bg-card text-ink hover:bg-sun"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-3">
              <PostageStamp bg={reading.stampBg} rotate="-2deg">
                {reading.stamp}
              </PostageStamp>
              <span className="font-mono text-xs uppercase text-ink-soft">
                {reading.date} · {reading.readTime}
              </span>
            </div>

            <h3 className="mt-5 pr-8 font-sans text-3xl font-extrabold leading-tight text-ink">
              {reading.title}
            </h3>

            <div className="mt-6 space-y-4 border-t-2 border-dashed border-ink/30 pt-6 text-base leading-relaxed text-ink-soft">
              {reading.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </article>
        </div>
      )}
    </section>
  )
}
