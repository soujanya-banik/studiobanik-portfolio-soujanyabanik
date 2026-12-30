export function HandUnderline({ className = 'w-24 h-3', color = '#191816' }) {
  return (
    <svg
      viewBox="0 0 120 14"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 9.5C28 4.5 74 3.5 117 7.5"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M16 12C45 8.5 82 8 104 10.5"
        stroke={color}
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  )
}

export function HandArrow({
  className = 'w-12 h-8',
  direction = 'right-up',
  color = '#191816',
}) {
  const transforms = {
    'right-up': '',
    'left-up': 'scaleX(-1)',
    'right-down': 'scaleY(-1)',
    'left-down': 'scale(-1, -1)',
  }

  return (
    <svg
      viewBox="0 0 64 42"
      fill="none"
      className={className}
      style={{ transform: transforms[direction] || undefined }}
      aria-hidden="true"
    >
      <path
        d="M4 36C22 33 38 22 55 7"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M44 6.5L56 6.2L53.5 18"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function HandRectFrame({ className = '', stroke = '#e4573d' }) {
  return (
    <svg
      viewBox="0 0 420 148"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M10 14C96 8 326 5 410 12C414 48 413 102 408 136C314 142 108 144 12 138C6 104 6 48 10 14Z"
        stroke={stroke}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 9C112 5 318 8 404 16"
        stroke={stroke}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.4"
      />
    </svg>
  )
}

export function SmileySticker({ className = 'w-20 h-20' }) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="48"
        cy="48"
        r="41"
        fill="#f6c945"
        stroke="#191816"
        strokeWidth="3"
      />
      <path
        d="M18 35C22 22 33 13 48 12"
        stroke="#fff6cc"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.8"
      />
      <ellipse cx="34" cy="40" rx="4.2" ry="6.5" fill="#191816" />
      <ellipse cx="62" cy="40" rx="4.2" ry="6.5" fill="#191816" />
      <path
        d="M27 57C34 71 62 71 69 57"
        stroke="#191816"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M23 55C26 57 28 58 29 59M67 59C68 58 70 57 73 55"
        stroke="#191816"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function TargetSticker({ className = 'w-9 h-9' }) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="22" cy="22" r="18" fill="#1f8a54" stroke="#191816" strokeWidth="2" />
      <circle cx="22" cy="22" r="11" fill="#faf7f0" stroke="#191816" strokeWidth="1.6" />
      <circle cx="22" cy="22" r="5" fill="#1f8a54" />
    </svg>
  )
}

export function FlowerSticker({ className = 'w-9 h-9' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <ellipse
          key={deg}
          cx="24"
          cy="11"
          rx="4.6"
          ry="8.5"
          fill="#ee6396"
          stroke="#191816"
          strokeWidth="1.4"
          transform={`rotate(${deg} 24 24)`}
        />
      ))}
      <circle cx="24" cy="24" r="6" fill="#f6c945" stroke="#191816" strokeWidth="1.8" />
    </svg>
  )
}

export function SketchSparkle({ className = 'w-6 h-6', color = '#2563eb' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 2C16.8 10 20 14.2 30 16C20 17.8 16.8 22 16 30C15.2 22 12 17.8 2 16C12 14.2 15.2 10 16 2Z"
        fill={color}
        stroke="#191816"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function RetroCrtDoodle({ className = 'w-full h-full' }) {
  return (
    <svg
      viewBox="0 0 220 170"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Background sketchbook paper wash */}
      <rect width="220" height="170" fill="#ebe4d3" />
      <path d="M18 134H202" stroke="#191816" strokeWidth="2" strokeDasharray="5 4" opacity="0.35" />
      {/* Retro monitor body */}
      <rect
        x="48"
        y="26"
        width="124"
        height="102"
        rx="10"
        fill="#faf7f0"
        stroke="#191816"
        strokeWidth="2.8"
      />
      <rect
        x="62"
        y="40"
        width="96"
        height="66"
        rx="6"
        fill="#191816"
        stroke="#191816"
        strokeWidth="2"
      />
      {/* Happy screen text */}
      <text
        x="110"
        y="79"
        textAnchor="middle"
        fill="#f6c945"
        style={{ fontFamily: "'Caveat', cursive", fontSize: '26px', fontWeight: 700 }}
      >
        hello!
      </text>
      {/* Floppy slot & indicator */}
      <rect x="64" y="114" width="38" height="5" rx="1.5" fill="#191816" />
      <circle cx="152" cy="116.5" r="3" fill="#1f8a54" />
      {/* Base stand */}
      <path
        d="M56 128L48 142H172L164 128"
        fill="#d8cfbd"
        stroke="#191816"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Tiny floating doodle stars */}
      <path d="M26 42L29 50L37 53L29 56L26 64L23 56L15 53L23 50Z" fill="#e4573d" stroke="#191816" strokeWidth="1.2" />
      <circle cx="192" cy="36" r="5" fill="#2563eb" stroke="#191816" strokeWidth="1.4" />
    </svg>
  )
}

export function SketchbookDoodle({ className = 'w-full h-full' }) {
  return (
    <svg
      viewBox="0 0 220 170"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="220" height="170" fill="#2563eb" />
      {/* Open notebook */}
      <rect
        x="34"
        y="34"
        width="152"
        height="102"
        rx="6"
        fill="#faf7f0"
        stroke="#191816"
        strokeWidth="2.8"
        transform="rotate(-4 110 85)"
      />
      <line x1="110" y1="31" x2="114" y2="138" stroke="#191816" strokeWidth="2" opacity="0.5" />
      {/* Left page wireframe sketch */}
      <rect x="49" y="52" width="46" height="18" rx="3" fill="#f6c945" stroke="#191816" strokeWidth="1.6" transform="rotate(-4 72 61)" />
      <rect x="52" y="78" width="42" height="6" rx="2" fill="#191816" opacity="0.2" transform="rotate(-4 73 81)" />
      <rect x="53" y="90" width="32" height="6" rx="2" fill="#191816" opacity="0.2" transform="rotate(-4 69 93)" />
      <circle cx="62" cy="112" r="8" fill="#ee6396" stroke="#191816" strokeWidth="1.6" />
      {/* Right page scribbles */}
      <circle cx="148" cy="68" r="14" fill="#9cdbb2" stroke="#191816" strokeWidth="1.8" />
      <path d="M126 98C136 90 156 106 168 94" stroke="#e4573d" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M128 112H164" stroke="#191816" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
      {/* Pencil */}
      <g transform="translate(154 22) rotate(32)">
        <rect x="0" y="0" width="12" height="64" rx="2" fill="#f6c945" stroke="#191816" strokeWidth="2" />
        <rect x="0" y="0" width="12" height="10" fill="#ee6396" stroke="#191816" strokeWidth="2" />
        <polygon points="0,64 12,64 6,78" fill="#f3ede0" stroke="#191816" strokeWidth="2" />
        <polygon points="4,73 8,73 6,78" fill="#191816" />
      </g>
    </svg>
  )
}

export function PostageStamp({ children, className = '', bg = '#fffdf8', rotate = '-4deg' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink stamp-border ${className}`}
      style={{ backgroundColor: bg, transform: `rotate(${rotate})` }}
    >
      {children}
    </span>
  )
}

export function DraftingPencil({ className = 'w-56 h-8' }) {
  return (
    <svg
      viewBox="0 0 260 30"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle contact shadow */}
      <rect x="6" y="13" width="242" height="12" rx="4" fill="#102c22" opacity="0.35" />
      {/* Eraser */}
      <rect x="2" y="7" width="18" height="14" rx="3" fill="#ee6396" stroke="#191816" strokeWidth="2" />
      {/* Metal ferrule */}
      <rect x="18" y="7" width="16" height="14" fill="#d9d5cc" stroke="#191816" strokeWidth="2" />
      <line x1="23" y1="7" x2="23" y2="21" stroke="#191816" strokeWidth="1.2" opacity="0.5" />
      <line x1="29" y1="7" x2="29" y2="21" stroke="#191816" strokeWidth="1.2" opacity="0.5" />
      {/* Yellow hexagonal barrel */}
      <rect x="34" y="7" width="186" height="14" fill="#f6c945" stroke="#191816" strokeWidth="2" />
      <line x1="34" y1="11.5" x2="220" y2="11.5" stroke="#ffe58a" strokeWidth="2" />
      <line x1="34" y1="17" x2="220" y2="17" stroke="#d9a520" strokeWidth="1.5" />
      <text
        x="118"
        y="16.5"
        textAnchor="middle"
        fill="#191816"
        style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '7.5px', fontWeight: 700, letterSpacing: '0.14em' }}
      >
        STUDIOBANIK · 2B
      </text>
      {/* Sharpened wood cone */}
      <polygon points="220,7 248,14 220,21" fill="#f0dfc0" stroke="#191816" strokeWidth="2" strokeLinejoin="round" />
      {/* Graphite tip */}
      <polygon points="239,11.8 248,14 239,16.2" fill="#191816" />
    </svg>
  )
}

export function SetSquareDoodle({ className = 'w-28 h-28' }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M10 110L10 14L106 110Z"
        fill="rgba(250, 247, 240, 0.22)"
        stroke="#d4ebdd"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M28 92L28 52L68 92Z"
        fill="rgba(31, 86, 67, 0.35)"
        stroke="#d4ebdd"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {[26, 38, 50, 62, 74, 86, 98].map((x) => (
        <line key={x} x1={x} y1="110" x2={x} y2="103" stroke="#d4ebdd" strokeWidth="1.4" opacity="0.85" />
      ))}
      {[34, 46, 58, 70, 82, 94].map((y) => (
        <line key={y} x1="10" y1={y} x2="17" y2={y} stroke="#d4ebdd" strokeWidth="1.4" opacity="0.85" />
      ))}
    </svg>
  )
}

export function WoodenRuler({ className = 'w-64 h-12' }) {
  const cmTicks = Array.from({ length: 16 }, (_, i) => i)
  return (
    <svg
      viewBox="0 0 320 52"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle grounded shadow */}
      <rect x="6" y="12" width="308" height="36" rx="4" fill="#102c22" opacity="0.34" />
      {/* Birch/oak wooden body */}
      <rect
        x="2"
        y="6"
        width="308"
        height="36"
        rx="4"
        fill="#dfc093"
        stroke="#191816"
        strokeWidth="2.2"
      />
      {/* Soft top bevel highlight & warm wood grain streaks */}
      <rect x="4" y="8" width="304" height="5" rx="2" fill="#edd5b1" opacity="0.7" />
      <path d="M12 24C80 22 160 27 298 23" stroke="#b98e58" strokeWidth="1.1" opacity="0.45" />
      <path d="M22 33C110 31 210 35 292 32" stroke="#b98e58" strokeWidth="0.9" opacity="0.35" />
      {/* Hanging eyelet hole */}
      <circle cx="294" cy="24" r="4.5" fill="#1f5643" stroke="#191816" strokeWidth="1.6" />
      {/* Millimeter & centimeter ruler ticks */}
      {cmTicks.map((n) => {
        const x = 16 + n * 17.2
        return (
          <g key={n}>
            <line x1={x} y1="6" x2={x} y2="17" stroke="#191816" strokeWidth="1.3" />
            {n < 15 && (
              <>
                <line x1={x + 8.6} y1="6" x2={x + 8.6} y2="13" stroke="#191816" strokeWidth="0.9" opacity="0.8" />
                <line x1={x + 4.3} y1="6" x2={x + 4.3} y2="10.5" stroke="#191816" strokeWidth="0.7" opacity="0.65" />
                <line x1={x + 12.9} y1="6" x2={x + 12.9} y2="10.5" stroke="#191816" strokeWidth="0.7" opacity="0.65" />
              </>
            )}
            <text
              x={x}
              y="26"
              textAnchor="middle"
              fill="#191816"
              style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '7px', fontWeight: 600 }}
            >
              {n}
            </text>
          </g>
        )
      })}
      {/* Stamped brand mark */}
      <text
        x="148"
        y="37"
        textAnchor="middle"
        fill="#4e3a20"
        style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '6.5px', fontWeight: 700, letterSpacing: '0.18em' }}
      >
        CM · STUDIO BANIK
      </text>
    </svg>
  )
}

export function WatercolorPaletteDoodle({ className = 'w-44 h-36' }) {
  const wells = [
    { cx: 52, cy: 48, fill: '#e4573d' },
    { cx: 88, cy: 36, fill: '#f6c945' },
    { cx: 126, cy: 46, fill: '#1f8a54' },
    { cx: 148, cy: 80, fill: '#2563eb' },
    { cx: 126, cy: 112, fill: '#ee6396' },
    { cx: 86, cy: 118, fill: '#8a5a3c' },
  ]
  return (
    <svg viewBox="0 0 210 160" fill="none" className={className} aria-hidden="true">
      {/* Subtle grounded shadow */}
      <path
        d="M28 84C24 44 62 18 106 20C152 22 180 50 176 88C173 122 142 144 102 142C80 141 68 128 56 122C42 115 30 105 28 84Z"
        fill="#102c22"
        opacity="0.34"
        transform="translate(4 6)"
      />
      {/* Ceramic / birch palette */}
      <path
        d="M28 84C24 44 62 18 106 20C152 22 180 50 176 88C173 122 142 144 102 142C80 141 68 128 56 122C42 115 30 105 28 84Z"
        fill="#f7f1e3"
        stroke="#191816"
        strokeWidth="2.4"
      />
      {/* Thumb hole */}
      <ellipse cx="52" cy="94" rx="12" ry="9" fill="#1f5643" stroke="#191816" strokeWidth="2" transform="rotate(-18 52 94)" />
      {/* Paint dabs */}
      {wells.map((w) => (
        <circle key={w.fill} cx={w.cx} cy={w.cy} r="11.5" fill={w.fill} stroke="#191816" strokeWidth="1.8" />
      ))}
      <circle cx="96" cy="78" r="14" fill="#faebb2" opacity="0.55" />
      <circle cx="110" cy="84" r="9" fill="#b8ccf9" opacity="0.55" />
      {/* Brush #1 resting diagonally */}
      <g transform="translate(118 6) rotate(38)">
        <rect x="0" y="18" width="8" height="122" rx="3" fill="#b87643" stroke="#191816" strokeWidth="1.8" />
        <rect x="0" y="10" width="8" height="14" fill="#d9d5cc" stroke="#191816" strokeWidth="1.8" />
        <path d="M0 10C0 2 2 -2 4 -4C6 -2 8 2 8 10Z" fill="#2563eb" stroke="#191816" strokeWidth="1.6" />
      </g>
      {/* Brush #2 resting across */}
      <g transform="translate(166 20) rotate(56)">
        <rect x="0" y="16" width="6.5" height="110" rx="3" fill="#191816" stroke="#191816" strokeWidth="1.5" />
        <rect x="0" y="9" width="6.5" height="12" fill="#e5c77f" stroke="#191816" strokeWidth="1.6" />
        <path d="M0 9C0 2 1.8 -1 3.25 -3C4.7 -1 6.5 2 6.5 9Z" fill="#e4573d" stroke="#191816" strokeWidth="1.5" />
      </g>
    </svg>
  )
}

export function ApplePencilDoodle({ className = 'h-3 w-36' }) {
  return (
    <svg viewBox="0 0 180 14" fill="none" className={className} aria-hidden="true">
      <rect x="14" y="2" width="158" height="10" rx="5" fill="#faf9f6" stroke="#191816" strokeWidth="1.6" />
      <polygon points="14,2 2,7 14,12" fill="#f0eee9" stroke="#191816" strokeWidth="1.6" strokeLinejoin="round" />
      <polygon points="5,5.8 2,7 5,8.2" fill="#4e4a43" />
      <line x1="158" y1="2" x2="158" y2="12" stroke="#191816" strokeWidth="1.2" opacity="0.4" />
    </svg>
  )
}

export function PaperAirplaneDoodle({ className = 'w-28 h-16' }) {
  return (
    <svg viewBox="0 0 140 80" fill="none" className={className} aria-hidden="true">
      <polygon points="14,14 130,38 56,52" fill="#f8f6f0" stroke="#c8c2b4" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="14,14 56,52 44,68" fill="#e5e0d4" stroke="#b9b2a3" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="14,14 78,42 56,52" fill="#d3cec2" stroke="#b1aa9b" strokeWidth="1.2" strokeLinejoin="round" />
      <polygon points="14,14 128,10 78,42" fill="#fffdf9" stroke="#c8c2b4" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Faint ruled notebook lines across wing */}
      <line x1="42" y1="18" x2="108" y2="16" stroke="#99b6d8" strokeWidth="0.9" opacity="0.55" />
      <line x1="48" y1="25" x2="96" y2="23" stroke="#99b6d8" strokeWidth="0.9" opacity="0.55" />
      <line x1="56" y1="32" x2="86" y2="30" stroke="#99b6d8" strokeWidth="0.9" opacity="0.55" />
    </svg>
  )
}

export function EraserDoodle({ className = 'w-14 h-8' }) {
  return (
    <svg viewBox="0 0 80 42" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="6" width="72" height="30" rx="3" fill="#faf9f6" stroke="#191816" strokeWidth="1.8" />
      <rect x="28" y="6" width="48" height="30" rx="2" fill="#1d57c9" stroke="#191816" strokeWidth="1.8" />
      <rect x="33" y="10" width="38" height="6" rx="1" fill="#4f83e8" opacity="0.55" />
    </svg>
  )
}

export function BinderClipDoodle({ className = 'w-11 h-12' }) {
  return (
    <svg viewBox="0 0 48 56" fill="none" className={className} aria-hidden="true">
      {/* Wire handles */}
      <path d="M16 20C10 8 18 2 24 2C30 2 38 8 32 20" stroke="#c8ccd0" strokeWidth="2.4" fill="none" />
      <path d="M18 20C14 10 20 6 24 6C28 6 34 10 30 20" stroke="#8a9099" strokeWidth="1.4" fill="none" />
      {/* Matte black clip body */}
      <polygon points="8,44 40,44 34,20 14,20" fill="#1e1d1c" stroke="#111110" strokeWidth="1.8" strokeLinejoin="round" />
      <rect x="7" y="42" width="34" height="5" rx="2" fill="#32302d" stroke="#111110" strokeWidth="1.4" />
    </svg>
  )
}

export function PushpinCluster({ className = 'w-16 h-12' }) {
  const pins = [
    { x: 16, y: 18, r: -28 },
    { x: 34, y: 14, r: 22 },
    { x: 26, y: 30, r: 65 },
    { x: 46, y: 26, r: -55 },
  ]
  return (
    <svg viewBox="0 0 64 44" fill="none" className={className} aria-hidden="true">
      {pins.map((p, i) => (
        <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.r})`}>
          <line x1="0" y1="0" x2="10" y2="0" stroke="#d5d8dc" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="-8" y="-3.5" width="9" height="7" rx="2" fill="#1d57c9" stroke="#102a63" strokeWidth="1.2" />
          <ellipse cx="-8" cy="0" rx="2.6" ry="5" fill="#2e73f0" stroke="#102a63" strokeWidth="1.1" />
        </g>
      ))}
    </svg>
  )
}

export function BareIpadWithPencil({ className = 'w-44 h-56' }) {
  return (
    <svg viewBox="0 0 184 226" fill="none" className={className} aria-hidden="true">
      {/* Grounded contact shadow */}
      <rect x="10" y="12" width="150" height="206" rx="14" fill="#0d261c" opacity="0.38" />
      {/* Aluminum iPad chassis */}
      <rect x="4" y="6" width="150" height="206" rx="14" fill="#c9cdd2" stroke="#191816" strokeWidth="2.2" />
      {/* Thin black bezel */}
      <rect x="9" y="11" width="140" height="196" rx="10" fill="#181818" />
      {/* Warm sketchbook screen */}
      <rect x="16" y="18" width="126" height="182" rx="6" fill="#faf7f0" />
      {/* Subtle drawing grid inside Procreate-like canvas */}
      {[42, 66, 90, 114, 138, 162, 186].map((y) => (
        <line key={y} x1="20" y1={y} x2="138" y2={y} stroke="#d7d0c1" strokeWidth="0.8" />
      ))}
      {[40, 64, 88, 112, 136].map((x) => (
        <line key={x} x1={x} y1="22" x2={x} y2="196" stroke="#d7d0c1" strokeWidth="0.8" />
      ))}
      {/* Minimal quick doodle inside the iPad canvas */}
      <rect x="30" y="34" width="44" height="26" rx="4" fill="#f6c945" stroke="#191816" strokeWidth="1.5" />
      <circle cx="104" cy="52" r="14" fill="#9cdbb2" stroke="#191816" strokeWidth="1.5" />
      <path d="M32 96C56 78 86 118 122 88" stroke="#d4382f" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="32" y="128" width="90" height="6" rx="3" fill="#191816" opacity="0.16" />
      <rect x="32" y="142" width="66" height="6" rx="3" fill="#191816" opacity="0.12" />
      <circle cx="116" cy="176" r="10" fill="#2563eb" stroke="#191816" strokeWidth="1.4" />
      {/* Tiny front camera dot */}
      <circle cx="79" cy="14.5" r="1.4" fill="#3a3d42" />
      {/* Magnetically attached Apple Pencil along right edge */}
      <g transform="translate(158 26)">
        <rect x="0" y="0" width="12" height="148" rx="6" fill="#faf9f6" stroke="#191816" strokeWidth="1.8" />
        <polygon points="0,148 12,148 6,164" fill="#efece6" stroke="#191816" strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="4.2,159 7.8,159 6,164" fill="#4e4a43" />
        <line x1="0" y1="18" x2="12" y2="18" stroke="#191816" strokeWidth="1.2" opacity="0.4" />
      </g>
    </svg>
  )
}

export function ScissorsDoodle({ className = 'w-28 h-40' }) {
  return (
    <svg viewBox="0 0 120 176" fill="none" className={className} aria-hidden="true">
      {/* Blades */}
      <path d="M54 88L40 8L46 6L64 88Z" fill="#d8dde2" stroke="#191816" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M66 88L80 8L74 6L56 88Z" fill="#c2c9d1" stroke="#191816" strokeWidth="1.8" strokeLinejoin="round" />
      {/* Metal pivot screw */}
      <circle cx="60" cy="82" r="4.5" fill="#929aa3" stroke="#191816" strokeWidth="1.6" />
      {/* Cobalt blue plastic handles */}
      <path d="M55 88C40 94 18 112 20 138C22 158 46 164 52 144C56 128 54 106 60 96" fill="none" stroke="#1d57c9" strokeWidth="14" strokeLinecap="round" />
      <path d="M55 88C40 94 18 112 20 138C22 158 46 164 52 144C56 128 54 106 60 96" fill="none" stroke="#191816" strokeWidth="1.8" strokeLinecap="round" opacity="0.35" />
      <path d="M65 88C80 94 102 112 100 138C98 158 74 164 68 144C64 128 66 106 60 96" fill="none" stroke="#1d57c9" strokeWidth="14" strokeLinecap="round" />
      <path d="M65 88C80 94 102 112 100 138C98 158 74 164 68 144C64 128 66 106 60 96" fill="none" stroke="#191816" strokeWidth="1.8" strokeLinecap="round" opacity="0.35" />
      {/* Inner handle cutouts */}
      <ellipse cx="36" cy="134" rx="10" ry="16" fill="#1f5643" stroke="#191816" strokeWidth="1.6" transform="rotate(-10 36 134)" />
      <ellipse cx="84" cy="134" rx="10" ry="16" fill="#1f5643" stroke="#191816" strokeWidth="1.6" transform="rotate(10 84 134)" />
    </svg>
  )
}

export function SteelRulerDoodle({ className = 'w-64 h-10' }) {
  const ticks = Array.from({ length: 16 }, (_, i) => i)
  return (
    <svg viewBox="0 0 320 44" fill="none" className={className} aria-hidden="true">
      <rect x="4" y="8" width="312" height="32" rx="3" fill="#0d261c" opacity="0.32" />
      <rect x="2" y="4" width="312" height="32" rx="3" fill="url(#steelGrad)" stroke="#191816" strokeWidth="2" />
      <defs>
        <linearGradient id="steelGrad" x1="0" y1="0" x2="312" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e2e6ea" />
          <stop offset="45%" stopColor="#c5ccd4" />
          <stop offset="70%" stopColor="#e8ebee" />
          <stop offset="100%" stopColor="#aeb6bf" />
        </linearGradient>
      </defs>
      {ticks.map((n) => {
        const x = 16 + n * 18.2
        return (
          <g key={n}>
            <line x1={x} y1="4" x2={x} y2="15" stroke="#191816" strokeWidth="1.2" />
            {n < 15 && <line x1={x + 9.1} y1="4" x2={x + 9.1} y2="11" stroke="#191816" strokeWidth="0.9" opacity="0.7" />}
            <text
              x={x}
              y="26"
              textAnchor="middle"
              fill="#191816"
              style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: '6.8px', fontWeight: 700 }}
            >
              {n}
            </text>
          </g>
        )
      })}
      <circle cx="298" cy="20" r="3.5" fill="#1f5643" stroke="#191816" strokeWidth="1.4" />
    </svg>
  )
}

export function CrayonsDoodle({ className = 'w-32 h-28' }) {
  const crayons = [
    { color: '#d4382f', x: 18, rot: -16 },
    { color: '#f6c945', x: 46, rot: -4 },
    { color: '#1d57c9', x: 74, rot: 9 },
    { color: '#1f8a54', x: 100, rot: 22 },
  ]
  return (
    <svg viewBox="0 0 132 118" fill="none" className={className} aria-hidden="true">
      {crayons.map((c) => (
        <g key={c.color} transform={`translate(${c.x} 24) rotate(${c.rot})`}>
          {/* Wax tip */}
          <polygon points="0,0 14,0 11,-14 3,-14" fill={c.color} stroke="#191816" strokeWidth="1.6" strokeLinejoin="round" />
          {/* Crayon body */}
          <rect x="0" y="0" width="14" height="72" rx="1.5" fill={c.color} stroke="#191816" strokeWidth="1.6" />
          {/* Paper wrapper */}
          <rect x="0" y="14" width="14" height="44" fill={c.color} opacity="0.88" />
          <line x1="0" y1="16" x2="14" y2="16" stroke="#191816" strokeWidth="2.4" />
          <line x1="0" y1="54" x2="14" y2="54" stroke="#191816" strokeWidth="2.4" />
          <ellipse cx="7" cy="35" rx="4.5" ry="12" fill="#191816" opacity="0.18" />
        </g>
      ))}
    </svg>
  )
}

export function HeadphonesDoodle({ className = 'w-32 h-32' }) {
  return (
    <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
      {/* Headband arch */}
      <path d="M26 78C24 28 116 28 114 78" stroke="#191816" strokeWidth="15" strokeLinecap="round" fill="none" />
      <path d="M30 74C28 34 112 34 110 74" stroke="#333230" strokeWidth="7" strokeLinecap="round" fill="none" />
      {/* Silver swivel arms */}
      <rect x="19" y="72" width="12" height="16" rx="3" fill="#c7ccd2" stroke="#191816" strokeWidth="1.8" />
      <rect x="109" y="72" width="12" height="16" rx="3" fill="#c7ccd2" stroke="#191816" strokeWidth="1.8" />
      {/* Left earcup */}
      <rect x="14" y="84" width="24" height="42" rx="11" fill="#1d1c1b" stroke="#111110" strokeWidth="2" />
      <rect x="33" y="88" width="9" height="34" rx="4" fill="#3a3836" stroke="#111110" strokeWidth="1.6" />
      {/* Right earcup */}
      <rect x="102" y="84" width="24" height="42" rx="11" fill="#1d1c1b" stroke="#111110" strokeWidth="2" />
      <rect x="98" y="88" width="9" height="34" rx="4" fill="#3a3836" stroke="#111110" strokeWidth="1.6" />
      {/* Subtle cobalt accent rings */}
      <line x1="20" y1="100" x2="20" y2="112" stroke="#2563eb" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="120" y1="100" x2="120" y2="112" stroke="#2563eb" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

export function BlackGlassesDoodle({ className = 'w-36 h-16' }) {
  return (
    <svg viewBox="0 0 180 76" fill="none" className={className} aria-hidden="true">
      {/* Rear temple arms folded gently */}
      <path d="M18 32L52 14" stroke="#191816" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M162 32L128 14" stroke="#191816" strokeWidth="4.5" strokeLinecap="round" />
      {/* Left black frame lens */}
      <rect x="14" y="22" width="64" height="44" rx="14" fill="rgba(220, 240, 250, 0.22)" stroke="#161514" strokeWidth="7" />
      {/* Right black frame lens */}
      <rect x="102" y="22" width="64" height="44" rx="14" fill="rgba(220, 240, 250, 0.22)" stroke="#161514" strokeWidth="7" />
      {/* Nose bridge */}
      <path d="M78 38C86 30 94 30 102 38" stroke="#161514" strokeWidth="6.5" strokeLinecap="round" fill="none" />
      {/* Subtle glass glare */}
      <line x1="28" y1="30" x2="40" y2="44" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" opacity="0.55" />
      <line x1="116" y1="30" x2="128" y2="44" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" opacity="0.55" />
    </svg>
  )
}

export function LinkedInIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  )
}

export function InstagramIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function PinterestIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.18-5.01 1.18-5.01s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.42 0 .87-.55 2.16-.84 3.36-.24 1 .5 1.82 1.49 1.82 1.78 0 3.16-1.88 3.16-4.59 0-2.4-1.72-4.08-4.19-4.08-2.85 0-4.52 2.14-4.52 4.35 0 .86.33 1.79.75 2.29.08.1.09.19.07.29-.08.31-.25 1-.28 1.14-.04.19-.15.23-.34.14-1.25-.58-2.03-2.41-2.03-3.88 0-3.16 2.3-6.06 6.62-6.06 3.47 0 6.17 2.48 6.17 5.79 0 3.45-2.18 6.23-5.2 6.23-1.02 0-1.97-.53-2.3-1.15l-.63 2.39c-.23.88-.84 1.98-1.25 2.65.94.29 1.94.45 2.97.45 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
    </svg>
  )
}
