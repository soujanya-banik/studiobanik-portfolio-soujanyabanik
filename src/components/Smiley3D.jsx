import { useEffect, useRef, useState } from 'react'

// Quaternion helpers for smooth, gimbal-lock-free 360° sphere rotation
function qMul(a, b) {
  return {
    w: a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z,
    x: a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y,
    y: a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x,
    z: a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w,
  }
}

function qNorm(q) {
  const m = Math.hypot(q.w, q.x, q.y, q.z) || 1
  return { w: q.w / m, x: q.x / m, y: q.y / m, z: q.z / m }
}

function qFromAxisAngle(ax, ay, az, angle) {
  const half = angle * 0.5
  const s = Math.sin(half)
  return { w: Math.cos(half), x: ax * s, y: ay * s, z: az * s }
}

function qRotate(q, v) {
  const { w, x, y, z } = q
  const tx = 2 * (y * v.z - z * v.y)
  const ty = 2 * (z * v.x - x * v.z)
  const tz = 2 * (x * v.y - y * v.x)
  return {
    x: v.x + w * tx + (y * tz - z * ty),
    y: v.y + w * ty + (z * tx - x * tz),
    z: v.z + w * tz + (x * ty - y * tx),
  }
}

// Spherical coordinates -> unit sphere (screen coords: +x right, +y down, +z viewer)
function spherePoint(lon, lat) {
  const cl = Math.cos(lat)
  return {
    x: cl * Math.sin(lon),
    y: -Math.sin(lat),
    z: cl * Math.cos(lon),
  }
}

// Precompute 3D geometry on the unit sphere
const LEFT_EYE = Array.from({ length: 24 }, (_, i) => {
  const a = (i / 24) * Math.PI * 2
  return spherePoint(-0.34 + Math.cos(a) * 0.115, 0.22 + Math.sin(a) * 0.17)
})

const RIGHT_EYE = Array.from({ length: 24 }, (_, i) => {
  const a = (i / 24) * Math.PI * 2
  return spherePoint(0.34 + Math.cos(a) * 0.115, 0.22 + Math.sin(a) * 0.17)
})

const SMILE_CURVE = Array.from({ length: 36 }, (_, i) => {
  const t = -1 + (i / 35) * 2
  const lon = t * 0.56
  const lat = -0.34 + 0.24 * (t * t)
  return spherePoint(lon, lat)
})

const LEFT_DIMPLE = [
  spherePoint(-0.64, -0.14),
  spherePoint(-0.54, -0.05),
]

const RIGHT_DIMPLE = [
  spherePoint(0.54, -0.05),
  spherePoint(0.64, -0.14),
]

// Back-side "HI!" vector strokes (lon = PI + u reads left-to-right from behind)
const BACK_STROKES = [
  // H
  [spherePoint(Math.PI - 0.36, -0.22), spherePoint(Math.PI - 0.36, 0.22)],
  [spherePoint(Math.PI - 0.12, -0.22), spherePoint(Math.PI - 0.12, 0.22)],
  [spherePoint(Math.PI - 0.36, 0.0), spherePoint(Math.PI - 0.12, 0.0)],
  // I
  [spherePoint(Math.PI + 0.05, -0.22), spherePoint(Math.PI + 0.23, -0.22)],
  [spherePoint(Math.PI + 0.14, -0.22), spherePoint(Math.PI + 0.14, 0.22)],
  [spherePoint(Math.PI + 0.05, 0.22), spherePoint(Math.PI + 0.23, 0.22)],
  // !
  [spherePoint(Math.PI + 0.36, 0.22), spherePoint(Math.PI + 0.36, -0.06)],
]

const BACK_DOT = Array.from({ length: 14 }, (_, i) => {
  const a = (i / 14) * Math.PI * 2
  return spherePoint(Math.PI + 0.36 + Math.cos(a) * 0.04, -0.18 + Math.sin(a) * 0.04)
})

function drawFilledPatch(ctx, points, q, cx, cy, R, color) {
  const rotated = points.map((p) => qRotate(q, p))
  const visible = rotated.filter((p) => p.z > -0.02)
  if (visible.length < 3) return

  ctx.save()
  ctx.beginPath()
  rotated.forEach((p, idx) => {
    // Clamp points just past the horizon onto the sphere limb smoothly
    let x = p.x
    let y = p.y
    if (p.z < 0) {
      const m = Math.hypot(x, y) || 1
      x /= m
      y /= m
    }
    const sx = cx + x * R
    const sy = cy + y * R
    if (idx === 0) ctx.moveTo(sx, sy)
    else ctx.lineTo(sx, sy)
  })
  ctx.closePath()
  ctx.fillStyle = color
  ctx.fill()
  ctx.restore()
}

function drawSurfaceCurve(ctx, points, q, cx, cy, R, strokeStyle, lineWidth) {
  ctx.save()
  ctx.strokeStyle = strokeStyle
  ctx.lineWidth = lineWidth
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  let drawing = false
  for (let i = 0; i < points.length; i += 1) {
    const p = qRotate(q, points[i])
    if (p.z > 0.01) {
      const sx = cx + p.x * R
      const sy = cy + p.y * R
      if (!drawing) {
        ctx.moveTo(sx, sy)
        drawing = true
      } else {
        ctx.lineTo(sx, sy)
      }
    } else {
      drawing = false
    }
  }
  ctx.stroke()
  ctx.restore()
}

export default function Smiley3D() {
  const canvasRef = useRef(null)
  const [dragging, setDragging] = useState(false)

  // Slight friendly initial tilt so the 3D sphere reads immediately
  const stateRef = useRef({
    q: qNorm(
      qMul(
        qFromAxisAngle(1, 0, 0, 0.08),
        qFromAxisAngle(0, 1, 0, -0.2),
      ),
    ),
    dragging: false,
    px: 0,
    py: 0,
    vx: 0,
    vy: 0,
    rafId: null,
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const render = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = Math.max(1, Math.round(rect.width * dpr))
      const h = Math.max(1, Math.round(rect.height * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }

      ctx.clearRect(0, 0, w, h)

      const cx = w * 0.5
      const cy = h * 0.46
      const R = Math.min(w, h) * 0.39

      // Grounded soft shadow ellipse underneath the sphere
      ctx.save()
      const shadowGrad = ctx.createRadialGradient(
        cx,
        cy + R * 1.15,
        R * 0.08,
        cx,
        cy + R * 1.15,
        R * 0.72,
      )
      shadowGrad.addColorStop(0, 'rgba(25, 24, 22, 0.24)')
      shadowGrad.addColorStop(1, 'rgba(25, 24, 22, 0)')
      ctx.translate(cx, cy + R * 1.14)
      ctx.scale(1, 0.28)
      ctx.beginPath()
      ctx.arc(0, 0, R * 0.78, 0, Math.PI * 2)
      ctx.fillStyle = shadowGrad
      ctx.fill()
      ctx.restore()

      // Clip everything onto the glossy golden sphere body
      ctx.save()
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, Math.PI * 2)
      ctx.clip()

      // Base spherical shading (warm sunlit golden vinyl sphere)
      const sphereGrad = ctx.createRadialGradient(
        cx - R * 0.32,
        cy - R * 0.36,
        R * 0.08,
        cx,
        cy,
        R * 1.06,
      )
      sphereGrad.addColorStop(0, '#fff3b0')
      sphereGrad.addColorStop(0.28, '#ffe36b')
      sphereGrad.addColorStop(0.62, '#f6c945')
      sphereGrad.addColorStop(0.88, '#d89b18')
      sphereGrad.addColorStop(1, '#a97409')
      ctx.fillStyle = sphereGrad
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2)

      // Subtle bounce light along bottom-right rim for unmistakable sphere volume
      const bounceGrad = ctx.createRadialGradient(
        cx + R * 0.42,
        cy + R * 0.48,
        R * 0.05,
        cx + R * 0.38,
        cy + R * 0.42,
        R * 0.75,
      )
      bounceGrad.addColorStop(0, 'rgba(255, 245, 196, 0.36)')
      bounceGrad.addColorStop(1, 'rgba(255, 245, 196, 0)')
      ctx.fillStyle = bounceGrad
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2)

      const { q } = stateRef.current

      // Front smiley features mapped geometrically onto the sphere surface
      drawFilledPatch(ctx, LEFT_EYE, q, cx, cy, R, '#191816')
      drawFilledPatch(ctx, RIGHT_EYE, q, cx, cy, R, '#191816')
      drawSurfaceCurve(ctx, SMILE_CURVE, q, cx, cy, R, '#191816', R * 0.072)
      drawSurfaceCurve(ctx, LEFT_DIMPLE, q, cx, cy, R, '#191816', R * 0.05)
      drawSurfaceCurve(ctx, RIGHT_DIMPLE, q, cx, cy, R, '#191816', R * 0.05)

      // Back-side playful "HI!" wrapping naturally around the opposite side
      BACK_STROKES.forEach((seg) => {
        drawSurfaceCurve(ctx, seg, q, cx, cy, R, '#e4573d', R * 0.07)
      })
      drawFilledPatch(ctx, BACK_DOT, q, cx, cy, R, '#e4573d')

      // Glossy specular highlight on top-left of the sphere
      ctx.save()
      ctx.translate(cx - R * 0.34, cy - R * 0.38)
      ctx.rotate(-0.62)
      const gloss = ctx.createRadialGradient(0, 0, 0, 0, 0, R * 0.34)
      gloss.addColorStop(0, 'rgba(255, 255, 245, 0.72)')
      gloss.addColorStop(0.55, 'rgba(255, 255, 245, 0.22)')
      gloss.addColorStop(1, 'rgba(255, 255, 245, 0)')
      ctx.scale(1.25, 0.68)
      ctx.beginPath()
      ctx.arc(0, 0, R * 0.32, 0, Math.PI * 2)
      ctx.fillStyle = gloss
      ctx.fill()
      ctx.restore()

      // Inner edge vignette for soft spherical depth
      const vignette = ctx.createRadialGradient(cx, cy, R * 0.72, cx, cy, R * 1.02)
      vignette.addColorStop(0, 'rgba(25, 24, 22, 0)')
      vignette.addColorStop(1, 'rgba(65, 42, 0, 0.22)')
      ctx.fillStyle = vignette
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2)

      ctx.restore()

      // Crisp sketchbook ink outer rim
      ctx.beginPath()
      ctx.arc(cx, cy, R, 0, Math.PI * 2)
      ctx.strokeStyle = '#191816'
      ctx.lineWidth = 3 * dpr
      ctx.stroke()

      // Subtle inertia spin after releasing a drag
      const s = stateRef.current
      if (!s.dragging && (Math.abs(s.vx) > 0.0005 || Math.abs(s.vy) > 0.0005)) {
        const dyQ = qFromAxisAngle(0, 1, 0, s.vx)
        const dxQ = qFromAxisAngle(1, 0, 0, -s.vy)
        s.q = qNorm(qMul(qMul(dyQ, dxQ), s.q))
        s.vx *= 0.93
        s.vy *= 0.93
      } else {
        s.vx = 0
        s.vy = 0
      }

      s.rafId = requestAnimationFrame(render)
    }

    stateRef.current.rafId = requestAnimationFrame(render)
    return () => {
      if (stateRef.current.rafId) cancelAnimationFrame(stateRef.current.rafId)
    }
  }, [])

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    const s = stateRef.current
    s.dragging = true
    s.px = e.clientX
    s.py = e.clientY
    s.vx = 0
    s.vy = 0
    setDragging(true)
  }

  const onPointerMove = (e) => {
    const s = stateRef.current
    if (!s.dragging) return
    const dx = e.clientX - s.px
    const dy = e.clientY - s.py
    s.px = e.clientX
    s.py = e.clientY

    const sensitivity = 0.013
    const ry = dx * sensitivity
    const rx = dy * sensitivity
    s.vx = ry
    s.vy = rx

    const dyQ = qFromAxisAngle(0, 1, 0, ry)
    const dxQ = qFromAxisAngle(1, 0, 0, -rx)
    s.q = qNorm(qMul(qMul(dyQ, dxQ), s.q))
  }

  const onPointerUp = (e) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    stateRef.current.dragging = false
    setDragging(false)
  }

  return (
    <div className="flex flex-col items-center gap-1">
      <canvas
        ref={canvasRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        role="img"
        aria-label="Interactive 3D smiley sphere — drag in any direction to rotate"
        className={`h-36 w-36 select-none touch-none sm:h-40 sm:w-40 ${
          dragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      />
      <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-ink-soft">
        drag to spin me
      </span>
    </div>
  )
}
