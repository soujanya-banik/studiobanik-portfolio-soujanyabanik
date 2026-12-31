import { useState, useEffect } from 'react'
import { Download, Menu, X, Mail } from 'lucide-react'
import { navLinks, profile } from '../data/portfolio'
import { InstagramIcon, LinkedInIcon, PinterestIcon } from './Doodles'

export default function Navbar({ page, onNavigate }) {
  const [active, setActive] = useState('#top')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    if (page === 'about') {
      setActive('#about')
      return
    }
    if (page === 'projects') {
      setActive('#projects')
      return
    }
    if (page === 'art-design') {
      setActive('#art-design')
      return
    }
    if (page === 'exploration') {
      setActive('#exploration')
      return
    }
    if (page === 'experience') {
      setActive('#experience')
      return
    }
    const ids = ['top', 'about', 'projects', 'art-design', 'experience', 'exploration']
    const onScroll = () => {
      let current = '#top'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= 140) current = `#${id}`
      }
      setActive(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [page])

  const handleLinkClick = (e, link) => {
    e.preventDefault()
    setMobileOpen(false)
    if (link.route === 'experience') {
      onNavigate('experience')
    } else {
      onNavigate('home', link.href)
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Left: Pixel Studio Banik wordmark + Desktop Nav (lg+ avoids tablet crowding) */}
        <div className="flex min-w-0 items-center gap-4 lg:gap-6">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('home', '#top')
            }}
            aria-label="Studio Banik home"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-pixel text-lg font-bold uppercase tracking-tight text-ink transition-colors hover:text-cobalt sm:text-xl"
          >
            <span
              className="inline-block h-2.5 w-2.5 rounded-full border-2 border-ink bg-cobalt"
              aria-hidden="true"
            />
            Studio Banik
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive =
                link.route === 'experience'
                  ? page === 'experience'
                  : link.href === '#about' && page === 'about'
                    ? true
                    : link.href === '#projects' && page === 'projects'
                      ? true
                      : link.href === '#art-design' && page === 'art-design'
                      ? true
                      : link.href === '#experience' && page === 'experience'
                        ? true
                        : link.href === '#exploration' && page === 'exploration'
                          ? true
                          : page === 'home' && active === link.href
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`whitespace-nowrap px-2.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider transition-all ${
                    isActive
                      ? 'border-2 border-ink bg-sun text-ink sketch-shadow-sm'
                      : 'border-2 border-transparent text-ink-soft hover:border-ink/25 hover:bg-paper-warm hover:text-ink'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>
        </div>

        {/* Right: Real LinkedIn & Instagram icons + Contact + Resume */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            title="LinkedIn"
            aria-label="LinkedIn"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-cobalt text-paper transition-transform hover:-translate-y-0.5 hover:rotate-6"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>

          <a
            href={profile.instagramUrl}
            target="_blank"
            rel="noreferrer"
            title="Instagram"
            aria-label="Instagram"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-pink text-ink transition-transform hover:-translate-y-0.5 hover:-rotate-6"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>

          <a
            href={profile.pinterestUrl}
            target="_blank"
            rel="noreferrer"
            title="Pinterest"
            aria-label="Pinterest"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-coral text-paper transition-transform hover:-translate-y-0.5 hover:rotate-6"
          >
            <PinterestIcon className="h-4 w-4" />
          </a>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('home', '#contact')
            }}
            className="hidden items-center gap-1.5 whitespace-nowrap border-2 border-ink bg-card px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink transition-all hover:bg-ink hover:text-paper sm:inline-flex"
          >
            <Mail className="h-3.5 w-3.5" />
            Contact
          </a>

          <a
            href={profile.resumeUrl}
            download
            className="inline-flex items-center gap-1.5 whitespace-nowrap border-2 border-ink bg-sun px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink sketch-shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="flex h-8 w-8 shrink-0 items-center justify-center border-2 border-ink bg-card text-ink lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Tablet & mobile drawer */}
      {mobileOpen && (
        <div className="border-t-2 border-ink bg-paper px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const isActive =
                link.route === 'experience'
                  ? page === 'experience'
                  : link.href === '#about' && page === 'about'
                    ? true
                    : link.href === '#projects' && page === 'projects'
                      ? true
                      : link.href === '#art-design' && page === 'art-design'
                      ? true
                      : link.href === '#experience' && page === 'experience'
                        ? true
                        : link.href === '#exploration' && page === 'exploration'
                          ? true
                          : page === 'home' && active === link.href
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`px-3 py-2 font-mono text-xs font-semibold uppercase tracking-wider ${
                    isActive
                      ? 'border-2 border-ink bg-sun text-ink'
                      : 'text-ink-soft hover:bg-paper-warm hover:text-ink'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                setMobileOpen(false)
                onNavigate('home', '#contact')
              }}
              className="mt-2 border-2 border-ink bg-ink px-3 py-2 text-center font-mono text-xs font-semibold uppercase tracking-wider text-paper"
            >
              Contact Me
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
