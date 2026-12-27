import { useState } from 'react'
import map from '../data/map.json'
import { hello } from '../data/content'

const pct = ([x, y]) => ({ left: `${x / map.w * 100}%`, top: `${y / map.h * 100}%` })
const arc = ([x1, y1], [x2, y2]) => {
  const lift = Math.hypot(x1 - x2, y1 - y2) * 0.35
  // Yay, yolun üst tarafına doğru açılır; Mısır için yana.
  const flat = Math.abs(x1 - x2) < 60
  const cx = (x1 + x2) / 2 + (flat ? lift : 0), cy = (y1 + y2) / 2 - (flat ? 0 : lift)
  return `M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}`
}

export default function TravelMap({ t }) {
  const [on, setOn] = useState('gb')
  return (
    <div className="travel">
      <div className="intro">
        <h2>{t.title}</h2>
        <p>{t.p}</p>
        <ul>
          {t.places.map(([k, name, city]) => (
            <li key={k}>
              <button aria-pressed={on === k} onClick={() => setOn(k)} onMouseEnter={() => setOn(k)} onFocus={() => setOn(k)}>
                <span><b>{name}</b>{city && <small>{city}</small>}</span>
                <i lang={hello[k][1]} dir="auto">{hello[k][0]}</i>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="map">
        <svg viewBox={`0 0 ${map.w} ${map.h}`} role="img" aria-label={t.map}>
          <path className="land" d={map.land} />
          {Object.entries(map.marked).map(([k, d]) => <path key={k} d={d} className={k === 'tr' ? 'home' : on === k ? 'been on' : 'been'} />)}
          {t.places.map(([k]) => <path key={k} pathLength="1" className={on === k ? 'arc on' : 'arc'} d={arc(map.points.tr, map.points[k])} />)}
          {Object.entries(map.points).map(([k, [x, y]]) => <circle key={k} cx={x} cy={y} r={k === 'tr' ? 10 : 7} className={k === 'tr' ? 'dot tr' : on === k ? 'dot on' : 'dot'} />)}
        </svg>
        <span className="lab tr" style={pct(map.points.tr)}>{t.home}</span>
        {t.places.map(([k, name, city]) => <span key={k} className={`lab ${k}${on === k ? ' on' : ''}`} style={pct(map.points[k])}>{city || name}</span>)}
      </div>
    </div>
  )
}
