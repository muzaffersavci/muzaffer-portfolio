// Projeler bölümündeki canlı örneklerin algoritmaları.
export const COLS = 15, ROWS = 9
export const START = 4 * COLS, GOAL = 4 * COLS + COLS - 1

const near = (i) => {
  const x = i % COLS, y = Math.floor(i / COLS), out = []
  if (x < COLS - 1) out.push(i + 1)
  if (y > 0) out.push(i - COLS)
  if (y < ROWS - 1) out.push(i + COLS)
  if (x > 0) out.push(i - 1)
  return out
}
const dist = (i) => Math.abs((i % COLS) - (GOAL % COLS)) + Math.abs(Math.floor(i / COLS) - Math.floor(GOAL / COLS))
// Rakibin yanından geçmek pahalıdır.
const stepCost = (i, walls) => 1 + 2 * near(i).filter((n) => walls.has(n)).length

export function solve(kind, walls) {
  const trace = (from, end) => { const p = []; for (let c = end; c !== undefined; c = from.get(c)) p.unshift(c); return p }
  const cost = (p) => p.slice(1).reduce((s, i) => s + stepCost(i, walls), 0)
  const seen = []

  if (kind === 'gd') {
    // En dik inişi izler; yerel minimumda durur.
    const h = (i) => dist(i) + (i === GOAL ? 0 : 0.15 * (stepCost(i, walls) - 1))
    let cur = START
    const path = [START]
    while (cur !== GOAL) {
      const next = near(cur).filter((n) => !walls.has(n))
      seen.push(cur)
      const best = next.sort((a, b) => h(a) - h(b))[0]
      if (best === undefined || h(best) >= h(cur)) return { seen, path, cost: cost(path), ok: false }
      path.push(cur = best)
    }
    return { seen, path, cost: cost(path), ok: true }
  }

  const g = new Map([[START, 0]]), from = new Map(), done = new Set()
  const open = [START]
  const rank = (i) => (kind === 'bfs' ? 0 : g.get(i) + (kind === 'astar' ? dist(i) : 0))
  while (open.length) {
    let k = 0
    if (kind !== 'bfs') for (let j = 1; j < open.length; j++) if (rank(open[j]) < rank(open[k])) k = j
    const cur = open.splice(k, 1)[0]
    if (done.has(cur)) continue
    done.add(cur)
    seen.push(cur)
    if (cur === GOAL) { const path = trace(from, GOAL); return { seen, path, cost: cost(path), ok: true } }
    for (const n of near(cur)) {
      if (walls.has(n) || done.has(n)) continue
      const next = g.get(cur) + (kind === 'bfs' ? 1 : stepCost(n, walls))
      if (!g.has(n) || next < g.get(n)) { g.set(n, next); from.set(n, cur); open.push(n) }
    }
  }
  return { seen, path: [], cost: 0, ok: false }
}

// Bütün süreçler 0 anında gelir. bursts: [süre, ...]
export function schedule(kind, bursts, q = 2) {
  const slots = [], end = []
  let time = 0
  const run = (p, n) => {
    const last = slots.at(-1)
    if (last?.p === p) last.n += n
    else slots.push({ p, n })
    time += n
  }
  if (kind === 'sjf') {
    for (const p of bursts.map((_, i) => i).sort((a, b) => bursts[a] - bursts[b])) { run(p, bursts[p]); end[p] = time }
  } else {
    const left = [...bursts], queue = bursts.map((_, i) => i)
    while (queue.length) {
      const p = queue.shift(), n = Math.min(q, left[p])
      run(p, n)
      left[p] -= n
      if (left[p]) queue.push(p)
      else end[p] = time
    }
  }
  const avg = (a) => a.reduce((s, n) => s + n, 0) / a.length
  return { slots, turn: avg(end), wait: avg(end.map((e, i) => e - bursts[i])) }
}
