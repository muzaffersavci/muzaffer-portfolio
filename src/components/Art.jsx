const Drone = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-6 8L-46 210H60L6 8Z" fill="#fff" opacity=".13" />
    <path d="M-40-8L-10 0M40-8L10 0" stroke="#0c1140" strokeWidth="5" />
    <ellipse cx="-40" cy="-12" rx="24" ry="3.5" fill="#fff" opacity=".75" /><ellipse cx="40" cy="-12" rx="24" ry="3.5" fill="#fff" opacity=".75" />
    <rect x="-18" y="-10" width="36" height="17" rx="8" fill="#0c1140" /><rect x="-18" y="-10" width="36" height="7" rx="3.5" fill="#3a49b8" />
    <circle cx="0" cy="8" r="5.5" fill="#ffd84a" />
  </g>
)
const Tree = ({ x, y, s = 1, c }) => <path transform={`translate(${x} ${y}) scale(${s})`} fill={c} d="M0-78C5-60 14-50 20-44H11C16-32 25-22 33-16H20C26-6 34 2 42 8H-42C-34 2-26-6-20-16H-33C-25-22-16-32-11-44H-20C-14-50-5-60 0-78Z" />

export const Alaz = () => (
  <svg className="alaz" viewBox="0 0 800 520" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stopColor="#2a2f86" /><stop offset=".55" stopColor="#d9587a" /><stop offset="1" stopColor="#ffb066" /></linearGradient>
      <linearGradient id="fire" x2="0" y2="1"><stop stopColor="#ff5a2e" /><stop offset="1" stopColor="#ffd84a" /></linearGradient>
    </defs>
    <path fill="url(#sky)" d="M0 0H800V520H0Z" />
    <path transform="translate(-95 0)" fill="#5b3c86" opacity=".6" d="M560 390C520 330 590 300 560 245S610 160 580 90C650 130 640 190 632 235S690 300 640 390Z" />
    <path fill="#a4497f" d="M0 330C120 260 200 300 300 270S480 210 580 262S730 250 800 220V520H0Z" />
    <path fill="#5f2f74" d="M0 400C140 330 240 380 380 350S640 320 800 345V520H0Z" />
    <g fill="url(#fire)" transform="translate(-95 0)"><path d="M548 398C530 350 566 338 566 300C592 322 590 346 604 356C608 338 604 326 612 312C640 344 652 372 634 398Z" /><path d="M634 402C628 376 648 366 650 344C668 362 676 384 666 402Z" /></g>
    {[[40, 1], [118, 0.8], [470, 0.7], [712, 0.9], [766, 1.1]].map(([x, s]) => <Tree key={x} x={x} y={424} s={s} c="#3b2463" />)}
    <path fill="#1c1748" d="M0 452C160 408 300 450 440 428S680 400 800 430V520H0Z" />
    {[[70, 1.3], [170, 1], [250, 1.2], [360, 0.9], [560, 1.15], [650, 0.9], [740, 1.35]].map(([x, s]) => <Tree key={x} x={x} y={478} s={s} c="#141038" />)}
    <path fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="3 8" strokeLinecap="round" d="M262 132C300 70 360 90 392 200C430 80 500 60 542 100" />
    <Drone x={262} y={140} s={0.8} /><Drone x={392} y={212} /><Drone x={542} y={108} s={0.7} />
  </svg>
)

const Table = ({ x, y, name, rows }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect width="150" height="104" rx="8" className="tb" /><path className="th" d="M0 32V8Q0 0 8 0H142Q150 0 150 8V32Z" />
    <text x="12" y="22" className="tn">{name}</text>
    {rows.map((r, i) => <text key={r} x="12" y={54 + i * 20} className="tr">{r}</text>)}
  </g>
)
export const Schema = ({ t }) => (
  <svg className="schema" viewBox="0 0 400 270" role="img" aria-label={t.note}>
    <path className="rel" d="M160 60H240M315 114V156M85 114V156M160 208H240" />
    <Table x={10} y={10} name={t.t[0]} rows={['id', 'ad_soyad', 'telefon']} /><Table x={240} y={10} name={t.t[1]} rows={['id', 'hasta_id', 'doktor_id']} />
    <Table x={240} y={156} name={t.t[2]} rows={['id', 'ad_soyad', 'brans']} /><Table x={10} y={156} name={t.t[3]} rows={['id', 'hasta_id', 'doktor_id']} />
  </svg>
)
