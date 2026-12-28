import { useEffect, useRef, useState } from 'react'
import { Database, ShieldCheck, Workflow } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'

const notes = [
  { name: 'Data validation', detail: 'Clean & consistent', icon: ShieldCheck, position: 'top-[18%] right-[4%] sm:right-[6%]', tone: 'bg-[#e3f0e4] text-brand' },
  { name: 'Agricultural datasets', detail: 'Field & crop records', icon: Database, position: 'bottom-[25%] left-[3%] sm:left-[5%]', tone: 'bg-[#e3f0e4] text-brand' },
  { name: 'Scientific workflows', detail: 'Built for research', icon: Workflow, position: 'bottom-[12%] right-[4%] sm:right-[7%]', tone: 'bg-[#f8eadd] text-[#984718]' },
]

function SeedIllustration() {
  const cut = 'M110 275C69 259 67 212 88 169C109 125 151 83 195 61C232 42 268 48 282 76C303 115 268 140 242 168C218 194 214 222 183 256C161 280 133 285 110 275Z'
  const veins = Array.from({ length: 12 }, (_, i) => `M${88 + i * 5} ${224 + i * 3}Q${85 + i * 7} ${158 + i * 5} ${166 + i * 6} ${86 + i * 8}`)
  return <svg className="h-full w-full overflow-visible" viewBox="0 0 360 330" aria-hidden="true">
    <defs>
      <radialGradient id="specimen-fill" cx=".34" cy=".27" r=".76"><stop stopColor="#c2cb83" /><stop offset=".38" stopColor="#8caa61" /><stop offset=".72" stopColor="#46693b" /><stop offset="1" stopColor="#203a26" /></radialGradient>
      <linearGradient id="specimen-seam" x1="1" x2=".12" y1="0" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#aeb16d" /><stop offset=".43" stopColor="#d6cb8a" /><stop offset="1" stopColor="#455f34" /></linearGradient>
      <filter id="specimen-grain"><feTurbulence baseFrequency=".65" numOctaves="3" seed="6" type="fractalNoise" /><feColorMatrix type="saturate" values="0" /></filter>
      <clipPath id="specimen-clip"><path d={cut} /></clipPath>
    </defs>
    <path d={cut} fill="url(#specimen-fill)" stroke="#42583a" strokeWidth="1.1" />
    <g clipPath="url(#specimen-clip)">
      {veins.map((line, i) => <path key={line} d={line} fill="none" stroke={i % 2 === 0 ? '#e1e7a6' : '#405c36'} strokeWidth={i % 3 === 0 ? 2 : 1} opacity=".23" />)}
      <rect width="360" height="330" filter="url(#specimen-grain)" opacity=".23" style={{ mixBlendMode: 'multiply' }} />
      <path d="M282 74C253 80 224 102 211 128C188 165 193 184 162 220C143 243 122 253 103 268C130 264 155 250 172 230C205 191 206 171 223 138C236 114 258 102 288 91Z" fill="#273f2b" opacity=".85" />
      <path d="M283 79C251 91 232 108 217 135C198 171 198 191 166 225C145 248 123 255 104 268C132 262 153 246 170 229C202 196 205 172 224 138C238 111 259 98 286 87Z" fill="url(#specimen-seam)" />
      <path d="M116 270Q154 261 181 231M239 121Q250 104 278 95" fill="none" stroke="#cbd395" strokeWidth="1.25" opacity=".55" />
    </g>
  </svg>
}

function Orbits({ reduced }: { reduced: boolean | null }) {
  return <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 600 510" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <g stroke="#8caf99" strokeWidth="1" fill="none">
      <circle cx="300" cy="250" r="177" strokeDasharray="2 6" opacity=".6" />
      <circle cx="300" cy="250" r="139" opacity=".37" />
      <ellipse cx="300" cy="250" rx="226" ry="88" transform="rotate(-30 300 250)" opacity=".68" />
      <ellipse cx="300" cy="250" rx="208" ry="78" transform="rotate(24 300 250)" opacity=".55" />
      <path d="M300 49V87M300 413V451M73 250H116M484 250H527" strokeDasharray="3 5" />
      <path d="M103 165h12m-6-6v12m366 176h12m-6-6v12m-52-240h10m-5-5v10M172 374h10m-5-5v10" opacity=".75" />
    </g>
    {[[144,125,3],[438,168,3],[100,293,2],[402,357,4],[343,102,2],[211,350,3],[488,296,3],[232,91,2],[376,414,2],[132,205,3],[503,224,2]].map(([x,y,r], i) => <motion.circle key={x} cx={x} cy={y} r={r} fill={i % 4 === 0 ? '#bd5d29' : '#56866a'} initial={false} animate={reduced ? undefined : { y: [-3, 4, -3] }} transition={{ duration: 4.5 + i*.3, repeat: Infinity, delay: i*.19, ease: 'easeInOut' }} />)}
    <g transform="rotate(-30 300 250)">
      <motion.g initial={false} animate={reduced ? undefined : { rotate: 360 }} style={{ transformOrigin: '300px 250px' }} transition={{ ease: 'linear', duration: 38, repeat: Infinity }}>
        <circle cx="300" cy="73" r="4" fill="#fff" stroke="#528364" strokeWidth="1.2" />
        <circle cx="300" cy="427" r="3" fill="#bb602d" />
      </motion.g>
    </g>
  </svg>
}

export default function SeedStage() {
  const reduced = useReducedMotion()
  const host = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const target = host.current
    if (reduced || !target) return
    let canceled = false
    let dispose: (() => void) | undefined
    void import('./seedScene').then(({ mountSeed }) => {
      if (!canceled) dispose = mountSeed(target, setReady)
    }).catch(() => { if (!canceled) setReady(false) })
    return () => { canceled = true; dispose?.(); setReady(false) }
  }, [reduced])

  return <figure aria-label="An illustrated seed surrounded by data validation, agricultural datasets, and scientific workflows" className="relative isolate mx-auto aspect-[1.04] w-full max-w-[660px] overflow-hidden rounded-[22px] border border-[#d5e1d5] bg-[#e8f0e5] shadow-[0_15px_40px_#29493510] sm:aspect-[1.15] sm:rounded-[29px]">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_51%_46%,#f7faf2_5%,transparent_70%),linear-gradient(#a5bea236_1px,transparent_1px),linear-gradient(90deg,#a5bea236_1px,transparent_1px)] [background-size:100%_100%,29px_29px,29px_29px]" />
    <div aria-hidden="true" className="absolute inset-3 rounded-[15px] border border-[#d5e1d1] sm:inset-4 sm:rounded-[19px]" />
    <div className="absolute top-[6%] left-[6%] z-10 flex items-center gap-2 font-mono text-xs tracking-[.08em] text-brand"><span className="size-1.5 rounded-full bg-[#ea5b0c]" /> THE KADIPY SEED</div>
    <div aria-hidden="true" className="absolute top-[6%] right-[6%] z-10 font-mono text-xs tracking-[.08em] text-muted">FIG. 01</div>
    <Orbits reduced={reduced} />
    <div aria-hidden="true" className="absolute top-[73%] left-[34%] h-[8%] w-[33%] rounded-[100%] bg-[#42634a]/25 blur-[13px]" />
    <div aria-hidden="true" className={`pointer-events-none absolute inset-[9%_12%_10%] transition-opacity duration-700 ${ready ? 'opacity-0' : 'opacity-100'}`}><SeedIllustration /></div>
    <div aria-hidden="true" ref={host} className={`pointer-events-none absolute inset-0 transition-opacity duration-700 [&_canvas]:block ${ready ? 'opacity-100' : 'opacity-0'}`} />
    {notes.map(({ name, detail, icon: Icon, position, tone }, i) => <motion.div key={name} initial={false} animate={reduced ? undefined : { y: [0, i % 2 ? 5 : -5, 0] }} transition={{ duration: 6 + i, delay: i*.4, repeat: Infinity, ease: 'easeInOut' }} className={`absolute z-10 flex items-center gap-1.5 rounded-[10px] border border-white/90 bg-[#fcfefa]/92 p-1.5 shadow-[0_7px_23px_#17361f16] backdrop-blur-sm sm:gap-2.5 sm:rounded-[13px] sm:p-2.5 sm:pr-3.5 ${position}`}>
      <span className={`grid size-7 shrink-0 place-items-center rounded-[7px] sm:size-9 ${tone}`}><Icon size={16} strokeWidth={1.75} /></span>
      <span><span className="block text-sm leading-tight font-bold">{name}</span><span className="mt-0.5 hidden text-sm leading-tight text-muted min-[460px]:block">{detail}</span></span>
    </motion.div>)}
    <figcaption className="absolute bottom-[5.5%] left-[6%] flex items-center gap-1.5 font-mono text-xs tracking-[.06em] text-muted"><span className="h-px w-4 bg-[#789883]" /> DATA, ROOTED IN THE FIELD</figcaption>
  </figure>
}
