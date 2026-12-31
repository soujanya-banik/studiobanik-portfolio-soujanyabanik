import { ArrowLeft, ArrowRight, Camera, X } from 'lucide-react'
import { PostageStamp } from './Doodles'

export function ArtPolaroid({ piece, onClick, className = '' }) {
  const photoCount =
    (piece.coverImage ? 1 : 0) + (piece.images ? piece.images.length : 0)

  return (
    <button
      type="button"
      onClick={() => onClick(piece.id)}
      className={`${className} group relative cursor-pointer flex-col text-left focus:outline-none`}
    >
      <figure
        className="sketch-card-tilt relative flex w-full flex-1 flex-col border-2 border-ink bg-white p-1.5 pb-3 shadow-[0_10px_18px_-10px_rgba(25,24,22,0.38)] transition-transform duration-200 group-hover:-translate-y-1 group-hover:rotate-0 sm:p-2 sm:pb-4"
        style={{ transform: `rotate(${piece.rotate})` }}
      >
        {/* Uniform warm masking tape on every Polaroid */}
        <div
          className="tape pointer-events-none absolute -top-2.5 left-1/2 z-10 h-4 w-12 -translate-x-1/2 sm:h-4.5 sm:w-14"
          style={{ transform: 'translateX(-50%) rotate(-2deg)' }}
          aria-hidden="true"
        />

        <div className="flex aspect-square w-full flex-col items-center justify-center gap-1 overflow-hidden border border-dashed border-ink/30 bg-paper-warm px-1.5 text-center text-ink-soft">
          {piece.coverImage ? (
            <img
              src={piece.coverImage}
              alt={piece.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <>
              <Camera className="h-4 w-4 opacity-60 sm:h-5 sm:w-5" />
              <span className="font-mono text-[8px] uppercase leading-tight tracking-wider sm:text-[8.5px]">
                {piece.note}
              </span>
            </>
          )}
        </div>

        <figcaption className="mt-2 flex flex-col gap-0.5 px-0.5">
          <span className="truncate font-hand text-base font-bold leading-tight text-ink sm:text-lg">
            {piece.title}
          </span>
          <span className="flex items-center justify-between font-mono text-[8px] font-semibold uppercase tracking-wider text-ink-soft sm:text-[8.5px]">
            <span className="text-coral">{piece.kind}</span>
            <span>{photoCount > 0 ? `${photoCount} imgs` : piece.year}</span>
          </span>
        </figcaption>
      </figure>
    </button>
  )
}

export function ArtDetailModal({ piece, onClose, onPrev, onNext }) {
  if (!piece) return null

  const allImages = [
    ...(piece.coverImage ? [{ url: piece.coverImage, caption: piece.title }] : []),
    ...(piece.images || []),
  ]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={piece.title}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border-2 border-ink bg-paper p-6 sketch-shadow-lg sm:p-8 sketch-paper"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close artwork"
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center border-2 border-ink bg-card text-ink hover:bg-sun"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <PostageStamp bg={piece.folderBg} rotate="-2deg">
            <span style={{ color: piece.folderInk }}>{piece.folderLabel}</span>
          </PostageStamp>
          <span className="font-mono text-xs text-ink-soft">
            {piece.year} · {piece.medium}
          </span>
        </div>

        <h3 className="mt-4 pr-10 font-sans text-3xl font-extrabold tracking-tight text-ink">
          {piece.title}
        </h3>

        {/* Images inside this artwork entry */}
        <div className="mt-6">
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-ink-soft">
            Pictures
          </p>

          {allImages.length > 0 ? (
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              {allImages.map((img, i) => (
                <figure
                  key={img.url || i}
                  className="relative border-2 border-ink bg-white p-2 pb-4 shadow-sm"
                >
                  <div
                    className="tape pointer-events-none absolute -top-2.5 left-1/2 z-10 h-4 w-12 -translate-x-1/2"
                    aria-hidden="true"
                  />
                  <div className="aspect-[4/3] overflow-hidden border border-ink/20 bg-paper-warm">
                    <img
                      src={img.url}
                      alt={img.caption || `${piece.title} image ${i + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  {img.caption && (
                    <figcaption className="mt-2 text-center font-hand text-lg font-bold text-ink">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          ) : (
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {['image 01', 'image 02', 'image 03'].map((slot, i) => (
                <div
                  key={slot}
                  className="relative flex aspect-[4/3] flex-col items-center justify-center gap-1.5 border-2 border-dashed border-ink/35 bg-paper-warm p-3 text-center text-ink-soft"
                  style={{ transform: `rotate(${i % 2 === 0 ? '-0.8deg' : '0.8deg'})` }}
                >
                  <div
                    className="tape pointer-events-none absolute -top-2.5 left-1/2 z-10 h-3.5 w-10 -translate-x-1/2"
                    aria-hidden="true"
                  />
                  <Camera className="h-5 w-5 opacity-60" />
                  <span className="font-mono text-[9.5px] uppercase tracking-wider">
                    {slot}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Artist's Note card with masking tape */}
        <div className="relative mt-8 border-2 border-ink bg-sun-soft p-5 pt-6 sketch-shadow-sm sm:p-6">
          <div
            className="tape pointer-events-none absolute -top-3 left-6 h-5 w-16"
            style={{ transform: 'rotate(-1.5deg)' }}
            aria-hidden="true"
          />
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.2em] text-ink">
            Artist&apos;s Note
          </p>
          <p className="mt-2 font-hand text-2xl font-semibold leading-snug text-ink">
            {piece.artistNote}
          </p>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-ink/30 pt-5">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex cursor-pointer items-center gap-1.5 border-2 border-ink bg-card px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-ink hover:bg-sun"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Prev
            </button>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex cursor-pointer items-center gap-1.5 border-2 border-ink bg-card px-3.5 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-ink hover:bg-sun"
            >
              Next
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer border-2 border-ink bg-ink px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-paper hover:bg-cobalt"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
