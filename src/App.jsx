import { useEffect, useRef, useState } from 'react'
import { content, links } from './data/content'
import SentenceFigure from './components/SentenceFigure'
import TravelMap from './components/TravelMap'
import { Clock, Football, Mood, Scheduler } from './components/Visuals'
import { Alaz, Schema } from './components/Art'

const read = (k) => { try { return localStorage.getItem(k) } catch { return null } }
const save = (k, v) => { try { localStorage.setItem(k, v) } catch { /* depolama kapalı */ } }
const Out = (p) => <a target="_blank" rel="noreferrer" {...p} />
const Arrow = ({ flip }) => <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" style={flip && { transform: 'scaleX(-1)' }}><path d="M4 12H19M12.5 5.5L19 12L12.5 18.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
const Flow = ({ steps }) => <ol className="flow">{steps.map((s) => <li key={s}>{s}</li>)}</ol>

function Header({ t, lang, setLang }) {
  const [open, setOpen] = useState(false)
  const theme = () => save('theme', document.documentElement.classList.toggle('dark') ? 'dark' : 'light')
  return (
    <header className={open ? 'open' : ''} onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <a className="skip" href="#main">{t.skip}</a>
      <a className="brand" href="#top">Muzaffer Savcıoğlu</a>
      <nav id="nav" onClick={() => setOpen(false)}>{t.nav.map(([id, n]) => <a key={id} href={`#${id}`}>{n}</a>)}</nav>
      <button onClick={() => setLang(lang === 'tr' ? 'en' : 'tr')} aria-label={t.langLabel}>{lang === 'tr' ? 'EN' : 'TR'}</button>
      <button onClick={theme} aria-label={t.theme}><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" /></svg></button>
      <button className="burger" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{t.menu}</button>
    </header>
  )
}

function Contact({ t }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(links.email); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* pano izni yok; adres zaten görünüyor */ }
  }
  return (
    <footer className="band blue contact" id="iletisim">
      <h2>{t.title}</h2>
      <p>{t.p}</p>
      <a className="mail" href={`mailto:${links.email}`}>{links.email}</a>
      <p className="row">
        <button className="btn" onClick={copy} aria-live="polite">{copied ? t.copied : t.copy}</button>
        <a className="btn line" href={links.cv} download="Muzaffer-Savcioglu-CV.pdf">{t.cv}</a>
      </p>
      <p className="end"><span>Muzaffer Savcıoğlu, {t.place}</span><Out href={links.linkedin}>LinkedIn</Out><Out href={links.github}>GitHub</Out></p>
    </footer>
  )
}

const Card = ({ id, c, children, after }) => (
  <article className={`card ${id}`}>
    {children}
    <div className="txt"><h3>{c.h}</h3><p className="tag">{c.tag}</p><p>{c.p}</p>{after}</div>
  </article>
)

function Projects({ p, lang }) {
  const track = useRef(null)
  const [edge, setEdge] = useState({ start: true, end: false })
  const update = () => {
    const el = track.current
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 })
  }
  const move = (dir) => {
    const el = track.current
    const step = el.children[1].offsetLeft - el.children[0].offsetLeft
    el.scrollBy({ left: dir * step * Math.max(1, Math.floor(el.clientWidth / step) - 1) })
  }
  return <>
    <div className="head">
      <h2>{p.title}</h2>
      <div className="nav"><p>{p.lead}</p>
        <button disabled={edge.start} onClick={() => move(-1)} aria-label={p.prev}><Arrow flip /></button>
        <button disabled={edge.end} onClick={() => move(1)} aria-label={p.next}><Arrow /></button>
      </div>
    </div>
    <div className="track" ref={track} onScroll={update} tabIndex="0" role="region" aria-label={p.title}>
      <Card id="c-alaz" c={p.alaz}><Alaz /></Card>
      <Card id="c-mood" c={p.mood} after={<Out href={links.moodify}>{p.mood.link}</Out>}><Mood /></Card>
      <Card id="c-foot" c={p.foot}><Football /></Card>
      <Card id="c-db" c={p.db} after={<small>{p.db.note}</small>}><Schema t={p.db} /></Card>
      <Card id="c-os" c={p.os}><Scheduler t={p.os} lang={lang} /></Card>
      <Card id="c-clock" c={p.clock}><Clock label={p.clock.h} /></Card>
      <Card id="c-web" c={p.web}><Flow steps={p.web.t} /></Card>
    </div>
  </>
}

export default function App() {
  const [lang, setLang] = useState(() => (read('lang') === 'en' ? 'en' : 'tr'))
  const t = content[lang], p = t.proj, s = t.skills
  useEffect(() => { document.documentElement.lang = lang; save('lang', lang) }, [lang])
  // İçerik JS ile geldiği için adresteki #bölüm ilk açılışta elle bulunur.
  useEffect(() => {
    if (location.hash.length < 2) return
    const go = () => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    go()
    // Yazı tipi yüklenince satırlar kayar; konumu bir kez daha düzelt.
    document.fonts?.ready.then(() => requestAnimationFrame(go))
  }, [])

  return (
    <div id="top">
      <Header t={t} lang={lang} setLang={setLang} />
      <main id="main">
        <section className="band blue hero">
          <div>
            <h1>Muzaffer Savcıoğlu</h1>
            <div className="who"><img src="/portre.jpg" alt="" width="76" height="76" /><p>{t.hero.role}</p></div>
            <p className="lead">{t.hero.text}</p>
            <p className="row"><a className="btn" href={links.cv} download="Muzaffer-Savcioglu-CV.pdf">{t.hero.cv}</a><a className="btn line" href="#iletisim">{t.hero.contact}</a></p>
          </div>
          <SentenceFigure t={t.figure} lang={lang} />
        </section>

        <section className="band yan" id="projeler">
          <div>
            <h2>{t.yan.title}</h2>
            <p className="lead">{t.yan.sub}</p>
            <ul>{t.yan.points.map((x) => <li key={x}>{x}</li>)}</ul>
            <p className="tag">{t.yan.tags}</p>
            <Out className="btn" href={links.yanitliyor}>{t.yan.visit}</Out>
          </div>
          <Out href={links.yanitliyor} className="shot"><img src="/yanitliyor.webp" width="1800" height="1190" alt={t.yan.alt} loading="lazy" /></Out>
        </section>

        <section className="band work">
          <Projects p={p} lang={lang} />
        </section>

        <section className="band tint exp" id="deneyim">
          <div className="head"><h2>{t.exp.title}</h2><p><b>{t.exp.role}</b><br />{t.exp.place}<br />{t.exp.date}</p></div>
          {t.exp.jobs.map((j) => (
            <article key={j.h}><h3>{j.h}</h3><div>{j.p.map((x) => <p key={x}>{x}</p>)}{j.flow && <Flow steps={j.flow} />}</div></article>
          ))}
        </section>

        <section className="band skills" id="yetenekler">
          <h2>{s.title}</h2>
          <div className="two">
            <div>
              <h3>{s.langs}</h3>
              <ul className="prog">{s.prog.map(([n, l]) => <li key={n}><b>{n}</b><span aria-hidden="true">{[1, 2, 3].map((i) => <i key={i} className={i <= l ? 'on' : ''} />)}</span><em>{s.levels[l - 1]}</em></li>)}</ul>
            </div>
            <dl>{s.groups.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
          <div className="two">
            <div>
              <h3>{s.edu}</h3>
              {s.schools.map(([n, d, w, c]) => <article key={n}><h4>{n}</h4><p><b>{d}</b><br />{w}</p><p>{c}</p></article>)}
            </div>
            <div>
              <h3>{s.cert}</h3>
              <ul className="certs">{s.certs.map(([n, o]) => <li key={n}><b>{n}</b><span>{o}</span></li>)}</ul>
            </div>
          </div>
        </section>

        <section className="band sea" id="geziler"><TravelMap t={t.travel} /></section>

        <section className="band about" id="hakkimda">
          <img src="/londra.webp" width="1100" height="1467" alt={t.about.alt} loading="lazy" />
          <div><h2>{t.about.title}</h2>{t.about.p.map((x) => <p key={x}>{x}</p>)}</div>
        </section>
      </main>
      <Contact t={t.contact} />
    </div>
  )
}
