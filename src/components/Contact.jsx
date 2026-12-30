import { useState } from 'react'
import { Check, Copy, Download, Mail, Send } from 'lucide-react'
import { profile } from '../data/portfolio'
import { InstagramIcon, LinkedInIcon, SmileySticker } from './Doodles'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [formOpen, setFormOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="border-t-2 border-ink sketch-paper">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-6 py-24 text-center md:py-32">
        {/* Iconic smiley + LET'S TALK intro */}
        <SmileySticker className="float-slow h-24 w-24 sm:h-28 sm:w-28" />

        <h2 className="mt-6 font-pixel text-5xl font-bold uppercase tracking-tight text-ink sm:text-6xl">
          Let&apos;s Talk
        </h2>
        <p className="mt-3 max-w-md font-hand text-2xl font-semibold text-ink-soft sm:text-3xl">
          Got a project, a wild idea, or just want to say hi? Drop a line — I read every note.
        </p>

        {/* Big yellow sticky-note contact card + overlapping periwinkle mini note */}
        <div className="relative mt-14 w-full max-w-2xl">
          <div
            className="hidden max-w-[200px] border-2 border-ink bg-cobalt-soft p-3.5 text-left sketch-shadow-sm sm:block sm:absolute sm:-left-10 sm:-top-10 sm:z-10"
            style={{ transform: 'rotate(-5deg)' }}
          >
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink">
              {profile.name}
            </p>
            <p className="mt-1 font-hand text-lg font-bold leading-snug text-ink">
              {profile.availability}!
            </p>
          </div>

          <div
            className="wobbly-frame relative border-2 border-ink bg-sun px-6 py-12 sketch-shadow-lg sm:px-12 sm:py-16"
            style={{ transform: 'rotate(-0.6deg)' }}
          >
            <p className="font-hand text-2xl font-bold text-ink">
              let&apos;s make something together
            </p>
            <p className="mt-2 font-pixel text-5xl font-bold uppercase tracking-[0.14em] text-ink sm:text-7xl">
              CONTACT
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 border-2 border-ink bg-ink px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-paper sketch-shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-cobalt"
              >
                <Mail className="h-4 w-4" />
                {profile.email}
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex cursor-pointer items-center gap-2 border-2 border-ink bg-card px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink sketch-shadow-sm transition-transform hover:-translate-y-0.5"
              >
                {copied ? <Check className="h-4 w-4 text-emerald" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-5">
              <button
                type="button"
                onClick={() => {
                  setFormOpen((v) => !v)
                  setSubmitted(false)
                }}
                className="cursor-pointer font-hand text-2xl font-bold text-ink underline decoration-2 underline-offset-[6px] [text-decoration-skip-ink:auto] hover:text-cobalt"
              >
                {formOpen ? 'hide note form' : 'or write a quick note here →'}
              </button>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink hover:text-cobalt hover:underline"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                LinkedIn ↗
              </a>

              <a
                href={profile.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink hover:text-coral hover:underline"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                Instagram ↗
              </a>

              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink hover:underline"
              >
                <Download className="h-3.5 w-3.5" />
                Resume PDF
              </a>
            </div>

            {/* Quick sketchbook note form */}
            {formOpen && (
              <div className="mt-8 border-t-2 border-dashed border-ink/40 pt-6 text-left">
                {submitted ? (
                  <div className="border-2 border-ink bg-card p-5 text-center sketch-shadow-sm">
                    <p className="font-hand text-3xl font-bold text-emerald">
                      Note saved locally!
                    </p>
                    <p className="mt-1 text-sm text-ink-soft">
                      Connect this form to Formspree/Resend later, or email directly at{' '}
                      <a href={`mailto:${profile.email}`} className="font-semibold text-ink underline">
                        {profile.email}
                      </a>
                      .
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="block">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink">
                          Your Name
                        </span>
                        <input
                          required
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Maya / Alex"
                          className="mt-1 w-full border-2 border-ink bg-card px-3 py-2 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-cobalt"
                        />
                      </label>
                      <label className="block">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink">
                          Email
                        </span>
                        <input
                          required
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@domain.com"
                          className="mt-1 w-full border-2 border-ink bg-card px-3 py-2 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-cobalt"
                        />
                      </label>
                    </div>
                    <label className="block">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink">
                        Message
                      </span>
                      <textarea
                        required
                        rows={3}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Tell me about the idea, timeline, or just say hi..."
                        className="mt-1 w-full border-2 border-ink bg-card px-3 py-2 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-cobalt"
                      />
                    </label>
                    <button
                      type="submit"
                      className="inline-flex cursor-pointer items-center gap-2 border-2 border-ink bg-ink px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-paper sketch-shadow-sm hover:bg-cobalt"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Send Note
                    </button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
