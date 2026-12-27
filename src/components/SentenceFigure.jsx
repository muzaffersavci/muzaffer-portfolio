import { useLayoutEffect, useRef, useState } from 'react'
import { links, sentences } from '../data/content'

// Kelimeleri ve aralarındaki anlam bağlarını yaylarla gösterir.
export default function SentenceFigure({ t, lang }) {
  const [index, setIndex] = useState(0)
  const [geo, setGeo] = useState(null)
  const row = useRef(null)
  const s = sentences[index]

  useLayoutEffect(() => {
    const el = row.current
    const measure = () => {
      const box = el.getBoundingClientRect()
      setGeo({
        index, w: box.width,
        x: [...el.children].map((c) => { const r = c.getBoundingClientRect(); return r.left - box.left + r.width / 2 }),
      })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    for (const c of el.children) ro.observe(c)
    return () => ro.disconnect()
  }, [index])

  const H = 150
  const chars = s.words.reduce((n, [w]) => n + w.length + 1.2, 0)
  return (
    <figure className="sentence">
      <h2>{t.title}</h2>
      <div className="stage" key={index}>
        <svg className="arcs" height={H} width="100%" aria-hidden="true">
          {geo?.index === index && s.arcs.map(([a, b]) => {
            const x1 = geo.x[a], x2 = geo.x[b]
            const top = H - Math.min(H * 1.25, 60 + Math.abs(x1 - x2) * 0.42)
            return <g key={`${a}${b}`}>
              <path pathLength="1" d={`M${x1} ${H - 4}C${x1} ${top} ${x2} ${top} ${x2} ${H - 12}`} />
              <circle cx={x2} cy={H - 9} r="6" />
            </g>
          })}
        </svg>
        <p className="words" lang="tr" ref={row} style={{ fontSize: `min(${(128 / chars).toFixed(2)}cqi, 92px)` }}>
          {s.words.map(([w, mood]) => <span key={w} className={mood}>{w}</span>)}
        </p>
        {lang === 'en' && <p className="gloss">“{s.en}”</p>}
        <dl aria-live="polite">
          <div><dt>{t.alone}</dt><dd className={s.alone}>{t[s.alone]}</dd></div>
          <div><dt>{t.context}</dt><dd className={s.context}>{t[s.context]}</dd></div>
        </dl>
      </div>
      <div className="chips" role="group" aria-label={t.pick}>
        {sentences.map((x, i) => (
          <button key={x.en} lang="tr" aria-pressed={i === index} onClick={() => setIndex(i)}>{x.words.map((w) => w[0]).join(' ')}</button>
        ))}
      </div>
      <figcaption>{t.note} <a href={links.moodify} target="_blank" rel="noreferrer">{t.link}</a></figcaption>
    </figure>
  )
}
