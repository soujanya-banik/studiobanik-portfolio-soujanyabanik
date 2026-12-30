import { ArrowUp, Mail } from 'lucide-react'
import { navLinks, profile, socials } from '../data/portfolio'
import { InstagramIcon, LinkedInIcon, PinterestIcon } from './Doodles'

function SocialGlyph({ id }) {
  if (id === 'linkedin') return <LinkedInIcon className="h-4 w-4" />
  if (id === 'instagram') return <InstagramIcon className="h-4 w-4" />
  if (id === 'pinterest') return <PinterestIcon className="h-4 w-4" />
  return <Mail className="h-4 w-4" />
}

export default function Footer({ onNavigate }) {
  return (
    <footer className="border-t-2 border-ink bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 py-10 md:flex-row md:items-end">
        <div>
          <p className="font-pixel text-3xl font-bold uppercase tracking-tight text-ink">
            {profile.brand}
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-ink-soft">
            {profile.name} · {profile.role} · {profile.location}
          </p>
        </div>

        <div className="flex flex-col items-start gap-4 md:items-end">
          <div className="flex flex-wrap gap-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
            {navLinks.slice(1).map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  if (link.route === 'experience') {
                    onNavigate('experience')
                  } else {
                    onNavigate('home', link.href)
                  }
                }}
                className="hover:text-ink hover:underline"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                aria-label={social.label}
                title={social.label}
                className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-ink transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: social.bg, color: social.ink }}
              >
                <SocialGlyph id={social.id} />
              </a>
            ))}

            <button
              type="button"
              onClick={() => onNavigate('home', '#top')}
              aria-label="Back to top"
              className="ml-2 flex h-8 w-8 cursor-pointer items-center justify-center border-2 border-ink bg-card text-ink transition-colors hover:bg-sun"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-dashed border-ink/25 py-4 text-center font-mono text-[10px] uppercase tracking-widest text-ink-soft">
        © {new Date().getFullYear()} {profile.brand} · {profile.name} · Built like a sketchbook
      </div>
    </footer>
  )
}
