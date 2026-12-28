import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, BookOpen, Braces, Database, GitFork, Globe2, Layers3, Leaf, ScanLine, ShieldCheck, Sprout } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import SeedStage from './SeedStage'
import { useWorkflowMotion } from './workflowMotion'

const shell = 'mx-auto w-full max-w-[1440px] px-5 sm:px-9 lg:px-14 xl:px-[72px]'
const button = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[10px] px-5 text-sm font-semibold transition-colors'
const label = 'font-mono text-sm font-medium uppercase tracking-[.15em]'
const facts = [{ icon: Globe2, text: 'Benin & West Africa' }, { icon: Braces, text: 'Python library' }, { icon: GitFork, text: 'Open source' }]

const scenes = [
  { id: 'collect', number: '01', title: 'Collect', description: 'Bring agricultural data together, from field observations and crop records to regional datasets.', caption: 'Gather your inputs', icon: Database, accent: 'bg-[#e4eee4] text-[#006037]', items: ['Field observations', 'Crop records', 'Regional datasets'] },
  { id: 'process', number: '02', title: 'Process', description: 'Give raw data a consistent structure. Clean records, standardize formats, and validate what goes into your analysis.', caption: 'Build a consistent dataset', icon: ScanLine, accent: 'bg-[#f4e9da] text-[#8f451d]', items: ['Structure', 'Clean', 'Validate'] },
  { id: 'research', number: '03', title: 'Research', description: 'Use organized datasets in Python notebooks to explore patterns, compare observations, and document your methods.', caption: 'Explore and share', icon: Braces, accent: 'bg-[#e4eee4] text-[#006037]', items: ['Explore', 'Compare', 'Document'] },
]

function Brand() {
  return <a href="#overview" className="inline-flex min-h-11 items-center gap-2.5" aria-label="KadiPy home">
    <span className="grid size-9 place-items-center rounded-[10px] bg-brand text-white"><Sprout size={22} strokeWidth={1.65} /></span>
    <span className="text-[23px] font-bold tracking-[-.055em]">Kadi<span className="text-brand">Py</span></span>
  </a>
}

function Header() {
  return <header className="border-b border-line">
    <div className={`${shell} flex min-h-[74px] flex-wrap items-center justify-between gap-x-4`}>
      <Brand />
      <nav aria-label="Main navigation" className="order-3 flex w-full justify-between gap-3 border-t border-line sm:order-0 sm:w-auto sm:gap-8 sm:border-0">
        {[['Overview', '#overview'], ['Workflow', '#workflow'], ['Documentation', '#documentation']].map(([text, href]) => <a key={href} href={href} className={`inline-flex min-h-11 items-center text-sm font-semibold transition-colors hover:text-brand ${href === '#overview' ? 'text-brand' : 'text-muted'}`}>{text}</a>)}
      </nav>
      <a href="https://github.com/search?q=KadiPy&type=repositories" target="_blank" rel="noreferrer" aria-label="Find KadiPy repositories on GitHub (opens in a new tab)" className={`${button} min-h-11 border border-line bg-white/70 px-3.5 hover:bg-[#eaf0e9]`}><GitFork size={17} /> GitHub <ArrowUpRight size={14} className="text-muted" /></a>
    </div>
  </header>
}

function Hero() {
  const reduced = useReducedMotion()
  const entrance = (index: number) => ({
    initial: reduced ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: .55, delay: index * .085 },
  })
  return <section id="overview" className={`${shell} grid scroll-mt-5 items-center gap-10 pt-10 pb-12 lg:grid-cols-[.99fr_1.01fr] lg:gap-7 lg:pt-[60px] lg:pb-[62px]`}>
    <div className="min-w-0">
      <motion.div {...entrance(0)} className="inline-flex min-h-8 items-center gap-2 rounded-full border border-[#cdddcf] bg-[#eaf2e9] px-3 font-mono text-xs font-medium tracking-[.08em] text-brand sm:tracking-[.105em]">
        <span className="size-1.5 rounded-full bg-[#16834d]" /> OPEN SOURCE · PYTHON · AGRICULTURE
      </motion.div>
      <h1 className="mt-6 text-[clamp(2.65rem,7vw,5.8rem)] leading-[.99] tracking-[-.07em] lg:text-[clamp(3.25rem,5.5vw,5.8rem)]">
        <motion.span {...entrance(1)} className="block font-semibold">Agricultural data.</motion.span>
        <motion.span {...entrance(2)} className="mt-1 block font-semibold text-brand">Better research.</motion.span>
      </h1>
      <motion.p {...entrance(3)} className="mt-6 max-w-[465px] text-[17px] leading-[1.7] text-muted sm:text-[18px]">
        KadiPy is an open-source Python library for working with agricultural data in Benin and West Africa. Collect, clean, and validate data for research you can reproduce.
      </motion.p>
      <motion.div {...entrance(4)} className="mt-8 flex flex-wrap gap-3">
        <a href="#workflow" className={`${button} bg-brand text-white shadow-[0_5px_12px_#00603726] hover:bg-[#004b2a]`}>Explore KadiPy <ArrowRight size={17} /></a>
        <a href="#documentation" className={`${button} border border-[#d6e0d7] bg-white/80 hover:bg-[#eaf0e9]`}><BookOpen size={17} /> Read the documentation</a>
      </motion.div>
      <motion.div {...entrance(5)} className="mt-9 flex max-w-[480px] flex-wrap gap-x-5 gap-y-3 border-t border-line pt-5 text-sm font-medium text-muted sm:gap-x-6">
        {facts.map(({ icon: Icon, text }) => <span key={text} className="inline-flex items-center gap-1.5"><Icon size={16} className="shrink-0 text-brand" />{text}</span>)}
      </motion.div>
    </div>
    <SeedStage />
  </section>
}

function SceneVisual({ scene }: { scene: typeof scenes[number] }) {
  const Icon = scene.icon
  return <div aria-hidden="true" className="relative isolate flex h-[145px] items-center justify-center overflow-hidden rounded-[13px] border border-line bg-[#edf3eb] [background-image:radial-gradient(#a9c2af_1px,transparent_1px)] [background-size:13px_13px]">
    <div className="absolute size-[112px] rounded-full border border-[#c5d7c7] bg-[#e6efe5]/75" />
    <div className="absolute size-[85px] rounded-full border border-[#c5d7c7]" />
    <div className="absolute h-px w-[82%] bg-[#a9c2af]" />
    {scene.items.map((item, index) => <div key={item} className={`absolute grid size-5 place-items-center rounded-full border border-[#a9c2af] bg-[#f6faf5] font-mono text-xs text-brand ${['left-[11%] top-[42%]', 'right-[11%] top-[42%]', 'right-[24%] top-[18%]'][index]}`}><span className={`size-1.5 rounded-full ${index === 2 ? 'bg-[#d85d23]' : 'bg-[#16834d]'}`} /></div>)}
    <div className={`relative grid size-[58px] place-items-center rounded-2xl border border-white ${scene.accent} shadow-[0_5px_14px_#244f3724]`}><Icon size={27} strokeWidth={1.5} /></div>
  </div>
}

function Workflow() {
  const section = useRef<HTMLElement>(null)
  useWorkflowMotion(section)
  return <section ref={section} id="workflow" className="scroll-mt-0 border-y border-line bg-[#eef3ed]">
    <div className={`${shell} py-12 sm:py-[65px]`}>
      <div className="mx-auto max-w-[650px] text-center">
        <p className={`${label} inline-flex items-center gap-2 text-brand`}><span className="h-px w-5 bg-[#ea5b0c]" /> The workflow <span className="h-px w-5 bg-[#ea5b0c]" /></p>
        <h2 className="mt-3 text-[clamp(2.15rem,4.3vw,3.8rem)] leading-[1.04] font-semibold tracking-[-.063em]">From field to findings.</h2>
        <p className="mx-auto mt-4 max-w-[470px] text-base leading-relaxed text-muted">Three stages take agricultural records from collection to research-ready data.</p>
      </div>
      <div className="relative mt-9 grid gap-4 md:grid-cols-3">
        <div aria-hidden="true" className="absolute inset-x-0 -top-2 hidden h-px bg-[#ccdacf] md:block"><div data-progress className="h-full origin-left scale-x-0 bg-brand" /></div>
        {scenes.map(scene => <article id={scene.id} data-scene key={scene.id} className="scroll-mt-5 rounded-[19px] border border-[#dbe5db] bg-[#fbfcfa] p-4 shadow-[0_8px_22px_#25442b08] sm:p-5">
          <SceneVisual scene={scene} />
          <p className="mt-5 flex items-center gap-2 font-mono text-xs font-medium tracking-[.1em] text-brand"><span className="text-[#9a4a21]">{scene.number}</span> / {scene.caption.toUpperCase()}</p>
          <h3 className="mt-2 text-[31px] font-semibold tracking-[-.05em]">{scene.title}</h3>
          <p className="mt-2 text-base leading-relaxed text-muted">{scene.description}</p>
        </article>)}
      </div>
      <a href="#documentation" className="mx-auto mt-6 flex min-h-11 w-fit items-center gap-2 rounded-md text-sm font-semibold text-brand hover:underline">Read the workflow guide <ArrowDown size={16} /></a>
    </div>
  </section>
}

function Documentation() {
  return <section id="documentation" className={`${shell} grid scroll-mt-0 gap-8 py-14 sm:py-20 md:grid-cols-[1fr_1.1fr] md:items-center md:gap-12`}>
    <div>
      <p className={`${label} flex items-center gap-2 text-brand`}><BookOpen size={17} /> Documentation</p>
      <h2 className="mt-3 text-[clamp(2.15rem,4.1vw,3.6rem)] leading-[1.04] font-semibold tracking-[-.06em]">Start with one dataset.</h2>
      <p className="mt-4 max-w-[390px] text-base leading-relaxed text-muted">Use this workflow guide to plan your first pass through a new set of agricultural records.</p>
      <a href="https://github.com/search?q=KadiPy&type=repositories" target="_blank" rel="noreferrer" className={`${button} mt-6 border border-line bg-white hover:bg-[#eaf0e9]`}><GitFork size={17} /> Find KadiPy on GitHub <ArrowUpRight size={16} /></a>
    </div>
    <div className="rounded-[22px] border border-line bg-white px-5 py-2 shadow-[0_8px_22px_#25442b08] sm:px-7">
      {[
        { icon: Layers3, title: 'Identify your inputs', text: 'Record where the data came from and what each row represents.', id: 'collect' },
        { icon: ShieldCheck, title: 'Define validation rules', text: 'Check units, required fields, and missing values before analysis.', id: 'process' },
        { icon: Leaf, title: 'Document your analysis', text: 'Keep a record of transformations alongside your Python notebook.', id: 'research' },
      ].map(({icon: Icon, title, text, id}) => <a key={id} href={`#${id}`} className="group flex items-start gap-3 border-b border-line py-4 last:border-0 sm:items-center">
        <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-[#eaf2e9] text-brand"><Icon size={19} /></span>
        <span className="flex-1"><strong className="block text-sm">{title}</strong><span className="block text-sm leading-relaxed text-muted">{text}</span></span>
        <ArrowDownRight size={16} className="mt-1 shrink-0 rotate-180 text-brand group-hover:-translate-y-0.5" />
      </a>)}
    </div>
  </section>
}

export default function App() {
  useEffect(() => { document.title = 'KadiPy — Agricultural data. Better research.' }, [])
  return <>
    <Header />
    <main><Hero /><Workflow /><Documentation /></main>
    <footer className="border-t border-line"><div className={`${shell} flex flex-wrap items-center justify-between gap-x-5 py-5`}><Brand /><p className="text-sm text-muted">Open-source Python for agricultural research.</p><a href="#overview" className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-brand hover:underline">Back to top <ArrowUpRight size={15} /></a></div></footer>
  </>
}
