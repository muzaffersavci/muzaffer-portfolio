import { useEffect, useState } from 'react'

const COLS = 15, ROWS = 9
const RIVALS = [19, 33, 48, 63, 78, 52, 67, 82, 97, 26, 41, 56, 71, 86, 101, 115, 24]
// Bu diziliş için A* algoritmasının bulduğu yol.
const ROUTE = [60,61,76,91,92,107,108,109,110,111,126,127,128,129,130,131,132,133,134,119,104,89,74]
const xy = (i) => [i % COLS + 0.5, Math.floor(i / COLS) + 0.5]

export const Football = () => {
  const [bx, by] = xy(ROUTE.at(-1))
  return (
    <svg className="pitch" viewBox={`0 0 ${COLS} ${ROWS}`} aria-hidden="true">
      {Array.from({ length: COLS }, (_, i) => <rect key={i} x={i} width="1.01" height={ROWS} className={i % 2 ? 'turf b' : 'turf'} />)}
      <g className="lines">
        <rect x=".12" y=".12" width={COLS - 0.24} height={ROWS - 0.24} />
        <path d={`M${COLS / 2} .12V${ROWS - 0.12}`} /><circle cx={COLS / 2} cy={ROWS / 2} r="1.4" />
        <path d={`M.12 2.4H2.2V6.6H.12M${COLS - 0.12} 2.4H${COLS - 2.2}V6.6H${COLS - 0.12}`} />
      </g>
      <path className="route" d={`M${ROUTE.map((i) => xy(i).join(' ')).join('L')}`} />
      {RIVALS.map((i) => { const [x, y] = xy(i); return <g key={i} className="rival"><circle cx={x} cy={y + 0.05} r=".34" /><circle cx={x} cy={y - 0.03} r=".32" className="top" /></g> })}
      <circle className="ball" cx={bx} cy={by} r=".27" />
    </svg>
  )
}

// [süreç, süre]: dört sürecin (6, 3, 8, 2 birim) iki yöntemle sıralanışı.
const RUNS = [
  ['SJF', 4.5, [[3, 2], [1, 3], [0, 6], [2, 8]]],
  ['Round Robin', 8.5, [[0, 2], [1, 2], [2, 2], [3, 2], [0, 2], [1, 1], [2, 2], [0, 2], [2, 4]]],
]
export const Scheduler = ({ t, lang }) => (
  <div className="sched">
    {RUNS.map(([name, wait, slots]) => (
      <div key={name}>
        <p><b>{name}</b><span>{t.wait} {wait.toLocaleString(lang)}</span></p>
        <div className="gantt" aria-hidden="true">{slots.map(([p, n], i) => <span key={i} className={`p${p}`} style={{ width: `${n / 19 * 100}%` }}>{n > 1 && `P${p + 1}`}</span>)}</div>
      </div>
    ))}
  </div>
)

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

export const Mood = () => (
  <div className="bars" aria-hidden="true">{Array.from({ length: 28 }, (_, i) => <i key={i} style={{ height: `${Math.max(10, 55 + 40 * Math.sin(i * 1.7) * Math.cos(i / 4))}%` }} />)}</div>
)
