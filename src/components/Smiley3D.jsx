import { useRef, useState } from 'react'

export default function Smiley3D() {
  const [rot, setRot] = useState({ x: 8, y: -12 })
  const [dragging, setDragging] = useState(false)
  const dragRef = useRef({ px: 0, py: 0, rx: 8, ry: -12 })

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    dragRef.current = { px: e.clientX, py: e.clientY, rx: rot.x, ry: rot.y }
    setDragging(true)
  }

  const onPointerMove = (e) => {
    if (!dragging) return
    const dx = e.clientX - dragRef.current.px
    const dy = e.clientY - dragRef.current.py
    setRot({
      x: Math.max(-75, Math.min(75, dragRef.current.rx - dy * 0.7)),
      y: dragRef.current.ry + dx * 0.85,
    })
  }

  const onPointerUp = (e) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    setDragging(false)
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`relative h-28 w-28 select-none touch-none sm:h-32 sm:w-32 ${
          dragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        style={{ perspective: '680px' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        role="img"
        aria-label="Interactive 3D smiley coin — drag to rotate"
      >
        <div
          className="relative h-full w-full"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
            transition: dragging ? 'none' : 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Thick golden coin edge layers for real 3D depth */}
          {[-7, -5, -3, -1, 1, 3, 5, 7].map((z) => (
            <div
              key={z}
              className="pointer-events-none absolute inset-0 rounded-full border-2 border-ink bg-[#d4a020]"
              style={{ transform: `translateZ(${z}px)` }}
              aria-hidden="true"
            />
          ))}

          {/* Front glossy smiley face */}
          <div
            className="absolute inset-0 flex items-center justify-center rounded-full border-[3px] border-ink"
            style={{
              transform: 'translateZ(9px)',
              backfaceVisibility: 'hidden',
              background:
                'radial-gradient(circle at 32% 28%, #ffe98a 0%, #f6c945 55%, #dca51f 100%)',
              boxShadow: 'inset 0 -8px 14px rgba(130, 88, 0, 0.25)',
            }}
          >
            <svg viewBox="0 0 96 96" fill="none" className="h-full w-full">
              <path
                d="M18 35C22 22 33 13 48 12"
                stroke="#fff9d6"
                strokeWidth="3.2"
                strokeLinecap="round"
                opacity="0.85"
              />
              <ellipse cx="34" cy="40" rx="4.5" ry="7" fill="#191816" />
              <ellipse cx="62" cy="40" rx="4.5" ry="7" fill="#191816" />
              <path
                d="M27 57C34 72 62 72 69 57"
                stroke="#191816"
                strokeWidth="3.4"
                strokeLinecap="round"
              />
              <path
                d="M23 55C26 57 28 58 29 59M67 59C68 58 70 57 73 55"
                stroke="#191816"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Back side of the 3D coin */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center rounded-full border-[3px] border-ink"
            style={{
              transform: 'rotateY(180deg) translateZ(9px)',
              backfaceVisibility: 'hidden',
              background:
                'radial-gradient(circle at 32% 28%, #ffe98a 0%, #f6c945 55%, #dca51f 100%)',
            }}
          >
            <span className="font-pixel text-2xl font-bold text-ink">HI!</span>
            <span className="font-hand text-xl font-bold leading-none text-coral">
              say hello
            </span>
          </div>
        </div>
      </div>
      <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-ink-soft">
        drag to spin me
      </span>
    </div>
  )
}
