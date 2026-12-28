import { useEffect, useRef, useState } from 'react'
import { Database, Pause, Play, ShieldCheck, Workflow } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import type { PageCopy } from './copy'
import type { mountSeed } from './seedScene'

const notes = [
  { icon: ShieldCheck, position: 'top-[18%] right-[4%] sm:right-[6%]', tone: 'bg-[#e3f0e4] text-brand' },
  { icon: Database, position: 'bottom-[26%] left-[3%] sm:left-[5%]', tone: 'bg-[#e3f0e4] text-brand' },
  { icon: Workflow, position: 'bottom-[14%] right-[4%] sm:right-[7%]', tone: 'bg-[#f8eadd] text-[#984718]' },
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

function Orbits({ active }: { active: boolean }) {
  return <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 600 510" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <g stroke="#8caf99" strokeWidth="1" fill="none">
      <circle cx="300" cy="250" r="177" strokeDasharray="2 6" opacity=".6" />
      <circle cx="300" cy="250" r="139" opacity=".37" />
      <ellipse cx="300" cy="250" rx="226" ry="88" transform="rotate(-30 300 250)" opacity=".68" />
      <ellipse cx="300" cy="250" rx="208" ry="78" transform="rotate(24 300 250)" opacity=".55" />
      <path d="M300 49V87M300 413V451M73 250H116M484 250H527" strokeDasharray="3 5" />
      <path d="M103 165h12m-6-6v12m366 176h12m-6-6v12m-52-240h10m-5-5v10M172 374h10m-5-5v10" opacity=".75" />
    </g>
    {[[144,125,3],[438,168,3],[100,293,2],[402,357,4],[343,102,2],[211,350,3],[488,296,3],[232,91,2],[376,414,2],[132,205,3],[503,224,2]].map(([x,y,r], i) => <motion.circle key={x} cx={x} cy={y} r={r} fill={i % 4 === 0 ? '#bd5d29' : '#56866a'} initial={false} animate={active && i % 2 === 0 ? { y: [0, 3, 0, -3, 0] } : { y: 0 }} transition={active ? { duration: 6 + i*.3, repeat: Infinity, delay: i*.15, ease: 'easeInOut' } : { duration: 0 }} />)}
    <g transform="rotate(-30 300 250)">
      <motion.g initial={false} animate={{ rotate: active ? [0, 360] : 0 }} style={{ transformOrigin: '300px 250px' }} transition={active ? { ease: 'linear', duration: 64, repeat: Infinity } : { duration: 0 }}>
        <circle cx="300" cy="73" r="4" fill="#fff" stroke="#528364" strokeWidth="1.2" />
        <circle cx="300" cy="427" r="3" fill="#bb602d" />
      </motion.g>
    </g>
  </svg>
}

export default function SeedStage({ t }: { t: PageCopy['seed'] }) {
  const reduced = useReducedMotion()
  const stage = useRef<HTMLElement>(null)
  const host = useRef<HTMLDivElement>(null)
  const sceneInput = useRef({ x: 0, y: 0 })
  const scene = useRef<ReturnType<typeof mountSeed> | null>(null)
  const pausedRef = useRef(false)
  const [desktop, setDesktop] = useState(false)
  const [inView, setInView] = useState(false)
  const [hasEntered, setHasEntered] = useState(false)
  const [tabVisible, setTabVisible] = useState(() => !document.hidden)
  const [paused, setPaused] = useState(false)
  const [ready, setReady] = useState(false)
  const allowMotion = desktop && !reduced
  const active = allowMotion && inView && tabVisible && !paused
  useEffect(() => {
    const query = matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const update = () => setDesktop(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  useEffect(() => {
    if (!allowMotion || !stage.current) return
    const onVisibility = () => setTabVisible(!document.hidden)
    onVisibility()
    document.addEventListener('visibilitychange', onVisibility)
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting)
      if (entry.isIntersecting) setHasEntered(true)
      else { sceneInput.current.x = 0; sceneInput.current.y = 0 }
    })
    observer.observe(stage.current)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [allowMotion])
  useEffect(() => {
    const target = host.current
    if (!allowMotion || !hasEntered || !target) return
    let canceled = false
    void import('./seedScene').then(({ mountSeed }) => {
      if (!canceled) scene.current = mountSeed(target, setReady, sceneInput.current, pausedRef.current)
    }).catch(() => { if (!canceled) setReady(false) })
    return () => {
      canceled = true
      scene.current?.dispose()
      scene.current = null
      setReady(false)
    }
  }, [allowMotion, hasEntered])

  return <figure ref={stage} aria-label={t.description} onPointerMove={event => {
    if (!active || event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    sceneInput.current.x = (event.clientX - box.left) / box.width * 2 - 1
    sceneInput.current.y = (event.clientY - box.top) / box.height * 2 - 1
  }} onPointerLeave={() => { sceneInput.current.x = 0; sceneInput.current.y = 0 }} className="relative isolate mx-auto aspect-[1.04] w-full max-w-[660px] overflow-hidden rounded-[22px] border border-[#d5e1d5] bg-[#e8f0e5] shadow-[0_15px_40px_#29493510] sm:aspect-[1.15] sm:rounded-[29px]">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_51%_46%,#f7faf2_5%,transparent_70%),linear-gradient(#a5bea236_1px,transparent_1px),linear-gradient(90deg,#a5bea236_1px,transparent_1px)] [background-size:100%_100%,29px_29px,29px_29px]" />
    <div aria-hidden="true" className="absolute inset-3 rounded-[15px] border border-[#d5e1d1] sm:inset-4 sm:rounded-[19px]" />
    <div className="absolute top-[6%] left-[6%] z-10 flex items-center gap-2 font-mono text-xs tracking-[.08em] text-brand"><span className="size-1.5 rounded-full bg-[#ea5b0c]" /> {t.title}</div>
    <div aria-hidden="true" className="absolute top-[6%] right-[6%] z-10 font-mono text-xs tracking-[.08em] text-muted">{t.figure}</div>
    <Orbits active={active} />
    <div aria-hidden="true" className="absolute top-[73%] left-[34%] h-[8%] w-[33%] rounded-[100%] bg-[#42634a]/25 blur-[13px]" />
    <div aria-hidden="true" className={`pointer-events-none absolute inset-[9%_12%_10%] transition-opacity duration-700 ${ready ? 'opacity-0' : 'opacity-100'}`}><SeedIllustration /></div>
    <div aria-hidden="true" ref={host} className={`pointer-events-none absolute inset-0 transition-opacity duration-700 [&_canvas]:block ${ready ? 'opacity-100' : 'opacity-0'}`} />
    {notes.map(({ icon: Icon, position, tone }, i) => <motion.div key={i} initial={false} animate={active ? { y: [0, i % 2 ? 3 : -3, 0] } : { y: 0 }} transition={active ? { duration: 8 + i, delay: i*.4, repeat: Infinity, ease: 'easeInOut' } : { duration: 0 }} className={`absolute z-10 flex max-w-[82%] items-center gap-1.5 rounded-[10px] border border-white/90 bg-[#fcfefa]/92 p-1.5 shadow-[0_7px_23px_#17361f16] backdrop-blur-sm sm:gap-2.5 sm:rounded-[13px] sm:p-2.5 sm:pr-3.5 ${position}`}>
      <span className={`grid size-7 shrink-0 place-items-center rounded-[7px] sm:size-9 ${tone}`}><Icon size={16} strokeWidth={1.75} /></span>
      <span><span className="block text-sm leading-tight font-bold">{t.notes[i][0]}</span><span className="mt-0.5 hidden text-sm leading-tight text-muted min-[460px]:block">{t.notes[i][1]}</span></span>
    </motion.div>)}
    {allowMotion && <button type="button" aria-label={paused ? t.play : t.pause} title={paused ? t.play : t.pause} onClick={() => {
      pausedRef.current = !paused
      scene.current?.setPaused(!paused)
      if (!paused) { sceneInput.current.x = 0; sceneInput.current.y = 0 }
      setPaused(!paused)
    }} className="absolute right-[6%] bottom-[3.5%] z-20 grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-white/85 text-brand hover:bg-white">{paused ? <Play size={16} /> : <Pause size={16} />}</button>}
    <figcaption className={`absolute bottom-[5.5%] left-[6%] flex items-center gap-1.5 font-mono text-xs tracking-[.06em] text-muted ${allowMotion ? 'right-[25%]' : 'right-[6%]'}`}><span className="h-px w-4 shrink-0 bg-[#789883]" /> {t.caption}</figcaption>
  </figure>
}
