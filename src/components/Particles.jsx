import { useEffect, useRef, useState } from 'react'
import globe from '../data/globe.json'

const N = 2160, HOLD = 4600, MORPH = 1500
const COLORS = ['#ffffff', '#ffd84a', '#ff8a5c']
const rnd = (a, b) => a + Math.random() * (b - a)
const disk = (x, y, z, r) => { const a = rnd(0, 6.283), d = Math.sqrt(Math.random()) * r; return [x + Math.cos(a) * d, y + Math.sin(a) * d, z] }

// Her nokta { a, b?, s?, c, r }: b varsa nokta a'dan b'ye doğru sürekli akar.
function network() {
  const nodes = [4, 6, 6, 3].map((n, l) => Array.from({ length: n }, (_, i) => [-0.96 + l * 0.64, (i - (n - 1) / 2) * 0.32, (i % 2 ? 1 : -1) * 0.16]))
  const flat = nodes.flat(), edges = []
  nodes.slice(1).forEach((layer, l) => layer.forEach((b) => nodes[l].forEach((a) => edges.push([a, b]))))
  const dots = Array.from({ length: N }, (_, i) => {
    if (i < 1140) { const n = flat[i % flat.length]; return { a: disk(...n, 0.082), c: n[0] > 0.9 ? 2 : 0, r: 1.7 } }
    const [a, b] = edges[i % edges.length], hot = i % 9 === 0
    return { a, b, s: Math.random(), c: hot ? 1 : 0, r: hot ? 2.6 : 0.8 }
  })
  dots.edges = edges
  return dots
}
function chat() {
  const W = 0.98, H = 0.62, R = 0.24
  const edge = (u) => { // yuvarlatılmış dikdörtgenin çevresi
    const a = u * 6.283, k = 5, c = Math.cos(a), s = Math.sin(a), d = (Math.abs(c) ** k + Math.abs(s) ** k) ** (-1 / k)
    return [c * d * W, s * d * H - 0.14]
  }
  return Array.from({ length: N }, (_, i) => {
    if (i < 750) return { a: disk((i % 3 - 1) * 0.46, -0.14, 0, 0.13), c: [1, 0, 2][i % 3], r: 1.8, bounce: i % 3 + 1 }
    if (i < 960) { const u = Math.random(), t = i % 2; return { a: disk(t ? -0.62 + u * 0.1 : -0.62 + 0.42 * u + 0.1 * (1 - u), t ? 0.48 + (1 - u) * 0.44 : 0.92 - u * 0.44, 0, 0.022), c: 0, r: 1.5 } }
    const [x, y] = edge(Math.random())
    return { a: disk(x, y, rnd(-R, R) * 0.3, 0.025), c: 0, r: 1.5 }
  })
}
function code() {
  const strokes = [[-0.5, -0.46, -1, 0, 0], [-1, 0, -0.5, 0.46, 0], [0.2, -0.66, -0.2, 0.66, 1], [0.5, -0.46, 1, 0, 0], [1, 0, 0.5, 0.46, 0]]
  return Array.from({ length: N }, (_, i) => {
    const [x1, y1, x2, y2, c] = strokes[i % 5], u = Math.random()
    return { a: disk(x1 + (x2 - x1) * u, y1 + (y2 - y1) * u, rnd(-0.1, 0.1), 0.065), c, r: 1.6 }
  })
}
const TRIPS = [[5.6, 52.3], [4.7, 50.6], [2.4, 46.6], [-0.13, 51.5], [21.4, 42], [30, 27]]
const onSphere = (lon, lat, r = 1) => {
  const a = (lon - 18) * Math.PI / 180, b = lat * Math.PI / 180
  return [Math.cos(b) * Math.sin(a) * r, -Math.sin(b) * r, Math.cos(b) * Math.cos(a) * r]
}
function world() {
  const land = globe.length / 2
  return Array.from({ length: N }, (_, i) => {
    if (i < land) return { a: onSphere(globe[i * 2], globe[i * 2 + 1]), c: 0, r: 1.35, ball: true }
    const [lon, lat] = TRIPS[i % 6], u = Math.random()
    return { a: onSphere(29 + (lon - 29) * u, 41 + (lat - 41) * u, 1.01 + Math.sin(u * Math.PI) * 0.13), c: i % 6 % 2 + 1, r: 1.5, ball: true }
  })
}

export default function Particles({ t }) {
  const canvas = useRef(null), clock = useRef(0)
  const [step, setStep] = useState(0)
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)

  const shapes = useRef(null)
  useEffect(() => {
    shapes.current ??= [network(), chat(), code(), world()]
    const el = canvas.current, ctx = el.getContext('2d'), sets = shapes.current
    let frame = 0, last = 0, w = 0, h = 0, visible = true, shown = -1

    const place = (p, time, k, out) => {
      let [x, y, z] = p.a
      if (p.b) {
        const u = (p.s + time / 5200) % 1
        x += (p.b[0] - x) * u; y += (p.b[1] - y) * u; z += (p.b[2] - z) * u
      }
      if (p.bounce) y -= Math.max(0, Math.sin(time / 260 - p.bounce * 0.9)) * 0.1
      const yaw = Math.sin(time / 2600) * (k === 3 ? 0.45 : 0.3), tilt = k === 3 ? 0.7 : 0.08
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cx = Math.cos(tilt), sx = Math.sin(tilt)
      const x1 = x * cy + z * sy, z1 = z * cy - x * sy
      out[0] = x1; out[1] = y * cx + z1 * sx; out[2] = z1 * cx - y * sx
    }
    const A = [0, 0, 0], B = [0, 0, 0]
    const draw = () => {
      const time = clock.current, k = Math.floor(time / HOLD) % sets.length, into = time % HOLD
      if (k !== shown) { shown = k; setStep(k) }
      const from = sets[(k + sets.length - 1) % sets.length], to = sets[k]
      const scale = Math.min(w / 2.3, h / 2.25), first = time < HOLD
      ctx.clearRect(0, 0, w, h)
      // Sinir ağının bağlantıları, noktalar yerine oturunca belirir ve geçişten önce söner.
      const lines = !to.edges ? 0 : Math.min(1, first ? 1 : Math.max(0, (into - MORPH * 0.8) / 500), (HOLD - into) / 350)
      if (lines > 0) {
        ctx.globalAlpha = lines * 0.3
        ctx.strokeStyle = COLORS[0]
        ctx.lineWidth = 1
        ctx.beginPath()
        for (const [a, b] of to.edges) {
          for (const [n, pen] of [[a, 'moveTo'], [b, 'lineTo']]) {
            place({ a: n }, time, k, B)
            const s = scale * 0.94 * 3.4 / (3.4 - B[2])
            ctx[pen](w / 2 + B[0] * s, h / 2 + B[1] * s)
          }
        }
        ctx.stroke()
      }
      for (let i = 0; i < N; i++) {
        const q = to[i]
        place(q, time, k, B)
        let [x, y, z] = B, r = q.r, fade = 1
        const delay = i * 0.618 % 1 * 0.45
        const raw = first ? 1 : Math.min(1, Math.max(0, (into / MORPH - delay) / 0.55))
        if (raw < 1) {
          const e = raw * raw * (3 - 2 * raw), p = from[i], swirl = Math.sin(raw * Math.PI) * 0.28
          place(p, time, (k + sets.length - 1) % sets.length, A)
          x = A[0] + (x - A[0]) * e + swirl * Math.sin(i); y = A[1] + (y - A[1]) * e + swirl * Math.cos(i * 1.7); z = A[2] + (z - A[2]) * e
          r = p.r + (r - p.r) * e
          if (p.ball && !q.ball) fade = e
        }
        const persp = 3.4 / (3.4 - z)
        // Dünyanın arka yüzü soluk kalır.
        ctx.globalAlpha = q.ball && raw > 0.6 ? (z < 0 ? 0 : Math.min(1, 0.4 + z * 0.6)) : Math.min(1, 0.72 + z * 0.4) * (0.4 + 0.6 * fade)
        ctx.fillStyle = COLORS[q.c]
        ctx.beginPath()
        ctx.arc(w / 2 + x * scale * persp * 0.94, h / 2 + y * scale * persp * 0.94, r * persp * Math.max(0.8, scale / 230), 0, 6.283)
        ctx.fill()
      }
    }
    const loop = (now) => {
      clock.current += Math.min(50, now - (last || now))
      last = now
      draw()
      frame = requestAnimationFrame(loop)
    }
    const start = () => {
      cancelAnimationFrame(frame); last = 0
      if (!paused && visible) frame = requestAnimationFrame(loop)
    }
    const size = new ResizeObserver(() => {
      const d = Math.min(2, devicePixelRatio)
      w = el.clientWidth; h = el.clientHeight
      el.width = w * d; el.height = h * d
      ctx.setTransform(d, 0, 0, d, 0, 0)
      draw()
    })
    const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; start() })
    size.observe(el); seen.observe(el)
    return () => { cancelAnimationFrame(frame); size.disconnect(); seen.disconnect() }
  }, [paused])

  const go = (i) => { clock.current = (i + 4) * HOLD + (paused ? MORPH : 0); setStep(i); if (paused) { setPaused(false) } }
  return (
    <figure className="particles">
      <canvas ref={canvas} role="img" aria-label={t.alt} />
      <figcaption>
        {t.steps.map((s, i) => <button key={s} aria-pressed={i === step} onClick={() => go(i)}>{s}</button>)}
        <button className="pause" onClick={() => setPaused(!paused)} aria-label={paused ? t.play : t.pause}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d={paused ? 'M7 4L20 12L7 20Z' : 'M6 4H10V20H6ZM14 4H18V20H14Z'} /></svg>
        </button>
      </figcaption>
    </figure>
  )
}
