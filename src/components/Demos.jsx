import { useEffect, useMemo, useState } from 'react'
import { COLS, GOAL, ROWS, START, schedule, solve } from '../lib'

const FIRST = [19, 33, 48, 63, 78, 52, 67, 82, 97, 26, 41, 56, 71, 86, 101, 115, 24]

export function Football({ t }) {
  const [kind, setKind] = useState('astar')
  const [walls, setWalls] = useState(() => new Set(FIRST))
  const r = useMemo(() => solve(kind, walls), [kind, walls])
  const order = new Map(r.seen.map((c, i) => [c, i]))
  const xy = (i) => [i % COLS + 0.5, Math.floor(i / COLS) + 0.5]

  const toggle = (e) => {
    const b = e.currentTarget.getBoundingClientRect()
    const x = Math.floor((e.clientX - b.left) / b.width * COLS), y = Math.floor((e.clientY - b.top) / b.height * ROWS)
    const i = y * COLS + x
    if (x < 0 || y < 0 || x >= COLS || y >= ROWS || i === START || i === GOAL) return
    const next = new Set(walls)
    if (!next.delete(i)) next.add(i)
    setWalls(next)
  }
  const shuffle = () => {
    let next
    do {
      next = new Set()
      while (next.size < 22) {
        const i = Math.floor(Math.random() * COLS * ROWS)
        if (i !== START && i !== GOAL) next.add(i)
      }
    } while (!solve('bfs', next).ok)
    setWalls(next)
  }
  const line = r.path.map((i) => xy(i).join(' ')).join('L')
  const [bx, by] = xy(r.path.at(-1) ?? START)
  return (
    <div className="demo football">
      <div className="chips" role="group" aria-label={t.h}>
        {[['astar', 'A*'], ['dijkstra', 'Dijkstra'], ['bfs', 'BFS'], ['gd', t.gd]].map(([k, n]) =>
          <button key={k} aria-pressed={k === kind} onClick={() => setKind(k)}>{n}</button>)}
      </div>
      <svg className="pitch" viewBox={`0 0 ${COLS} ${ROWS}`} onClick={toggle} role="img" aria-label={t.field}>
        {Array.from({ length: COLS }, (_, i) => <rect key={i} x={i} width="1.01" height={ROWS} className={i % 2 ? 'turf b' : 'turf'} />)}
        <g className="lines">
          <rect x=".12" y=".12" width={COLS - 0.24} height={ROWS - 0.24} />
          <path d={`M${COLS / 2} .12V${ROWS - 0.12}`} /><circle cx={COLS / 2} cy={ROWS / 2} r="1.4" />
          <path d={`M.12 2.4H2.2V6.6H.12M${COLS - 0.12} 2.4H${COLS - 2.2}V6.6H${COLS - 0.12}`} />
        </g>
        <g key={kind + [...walls].join()}>
          {[...order].map(([c, i]) => <rect key={c} className="seen" x={c % COLS + 0.06} y={Math.floor(c / COLS) + 0.06} width=".88" height=".88" rx=".14" style={{ animationDelay: `${i * 9}ms` }} />)}
          {r.path.length > 1 && <path className="route" pathLength="1" d={`M${line}`} style={{ animationDelay: `${order.size * 9}ms` }} />}
        </g>
        {[...walls].map((i) => { const [x, y] = xy(i); return <g key={i} className="rival"><circle cx={x} cy={y + 0.05} r=".34" /><circle cx={x} cy={y - 0.03} r=".32" className="top" /></g> })}
        <circle className="ball" cx={bx} cy={by} r=".27" />
      </svg>
      <p className="readout" aria-live="polite">
        {!r.path.length ? <b>{t.none}</b> : <>{!r.ok && <b>{t.stuck}</b>}<span><b>{r.seen.length}</b> {t.seen}</span><span><b>{r.cost}</b> {t.cost}</span></>}
      </p>
      <p className="row"><button className="quiet" onClick={shuffle}>{t.shuffle}</button><small>{t.hint}</small></p>
    </div>
  )
}

export function Scheduler({ t, lang }) {
  const [bursts, setBursts] = useState([6, 3, 8, 2])
  const total = bursts.reduce((a, b) => a + b, 0)
  const num = (n) => n.toLocaleString(lang, { maximumFractionDigits: 1 })
  return (
    <div className="demo sched">
      {[['sjf', 'SJF'], ['rr', 'Round Robin']].map(([k, name]) => {
        const r = schedule(k, bursts)
        return <div key={k}>
          <h4>{name}</h4>
          <div className="gantt">{r.slots.map((s, i) => <span key={i} className={`p${s.p}`} style={{ width: `${s.n / total * 100}%` }}>{s.n / total > 0.08 || s.n > 1 ? `P${s.p + 1}` : ''}</span>)}</div>
          <p className="readout"><span><b>{num(r.wait)}</b> {t.wait}</span><span><b>{num(r.turn)}</b> {t.turn}</span></p>
        </div>
      })}
      <p className="row"><button className="quiet" onClick={() => setBursts(bursts.map(() => 2 + Math.floor(Math.random() * 7)))}>{t.again}</button><small>{t.quantum}</small></p>
    </div>
  )
}

const SEG = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg']
const SHAPE = { a: 'M3 1H15', b: 'M17 3V14', c: 'M17 18V29', d: 'M3 31H15', e: 'M1 18V29', f: 'M1 3V14', g: 'M3 16H15' }
const Digits = ({ text }) => {
  const at = []
  let x = 0
  for (const c of text) { at.push(x); x += /\d/.test(c) ? 25 : 11 }
  return <svg viewBox={`-2 -2 ${x - 3} 36`} aria-hidden="true">
    {[...text].map((c, i) => <g key={i} transform={`translate(${at[i]} 0)`}>
      {/\d/.test(c)
        ? Object.entries(SHAPE).map(([k, d]) => <path key={k} d={d} className={SEG[c].includes(k) ? 'on' : 'off'} />)
        : c === ':' ? <><circle cx="2" cy="10" r="2" /><circle cx="2" cy="22" r="2" /></> : <circle cx="2" cy="31" r="2" />}
    </g>)}
  </svg>
}
export function Clock({ label }) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => { const id = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(id) }, [])
  const p = (n) => String(n).padStart(2, '0')
  const time = [now.getHours(), now.getMinutes(), now.getSeconds()].map(p).join(':')
  const date = [p(now.getDate()), p(now.getMonth() + 1), now.getFullYear()].join('.')
  return <div className="clock" role="img" aria-label={label}><Digits text={time} /><Digits text={date} /></div>
}

const WAVE = [(i) => 0.32 + 0.16 * Math.sin(i / 3), (i) => 0.55 + 0.4 * Math.sin(i * 1.7) * Math.cos(i / 4), (i) => 0.75 - i * 0.02 + 0.12 * Math.sin(i / 2)]
export function Mood({ t }) {
  const [m, setM] = useState(1)
  return <div className={`mood m${m}`}>
    <div className="bars" aria-hidden="true">{Array.from({ length: 28 }, (_, i) => <i key={i} style={{ transform: `scaleY(${Math.max(0.08, WAVE[m](i))})` }} />)}</div>
    <div className="chips" role="group" aria-label={t.h}>{t.moods.map((n, i) => <button key={n} aria-pressed={i === m} onClick={() => setM(i)}>{n}</button>)}</div>
  </div>
}
