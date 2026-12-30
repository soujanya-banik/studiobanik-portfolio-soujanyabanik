import { useEffect, useRef, useState } from 'react'

export default function DraggableArtifact({
  children,
  className = '',
  initialRotate = 0,
  zIndex = 20,
  onFocus,
  resetSignal = 0,
  label = 'Draggable desk item',
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [dragging, setDragging] = useState(false)
  const startRef = useRef({ pointerX: 0, pointerY: 0, baseX: 0, baseY: 0 })

  useEffect(() => {
    setOffset({ x: 0, y: 0 })
  }, [resetSignal])

  const handlePointerDown = (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return
    e.currentTarget.setPointerCapture(e.pointerId)
    startRef.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      baseX: offset.x,
      baseY: offset.y,
    }
    setDragging(true)
    if (onFocus) onFocus()
  }

  const handlePointerMove = (e) => {
    if (!dragging) return
    const dx = e.clientX - startRef.current.pointerX
    const dy = e.clientY - startRef.current.pointerY
    setOffset({
      x: startRef.current.baseX + dx,
      y: startRef.current.baseY + dy,
    })
  }

  const handlePointerUp = (e) => {
    if (!dragging) return
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    setDragging(false)
  }

  const scale = dragging ? 1.05 : 1
  const rotate = dragging ? initialRotate * 0.4 : initialRotate

  return (
    <div
      role="group"
      aria-label={label}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`select-none touch-none ${dragging ? 'cursor-grabbing' : 'cursor-grab'} ${className}`}
      style={{
        zIndex,
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0) rotate(${rotate}deg) scale(${scale})`,
        transition: dragging
          ? 'filter 120ms ease'
          : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), filter 180ms ease',
        filter: dragging
          ? 'drop-shadow(0 18px 24px rgba(14, 34, 27, 0.45))'
          : undefined,
      }}
    >
      {children}
    </div>
  )
}
