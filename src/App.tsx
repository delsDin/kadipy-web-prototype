import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Braces, Database, Download, FlaskConical, GitFork, Globe2, History, Layers3, ScanLine, Sprout, Terminal } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import SeedStage from './SeedStage'
import { useWorkflowMotion } from './workflowMotion'
import { copy, localePaths, repository, socialLocales, type Language, type PageCopy } from './copy'

const shell = 'mx-auto w-full max-w-[1440px] px-5 sm:px-9 lg:px-14 xl:px-[72px]'
const button = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[10px] px-5 text-sm font-semibold transition-colors'
const label = 'font-mono text-sm font-medium uppercase tracking-[.15em]'
const facts = [Globe2, Braces, GitFork]

const scenes = [
  { id: 'collect', icon: Database, accent: 'bg-[#e4eee4] text-[#006037]' },
  { id: 'process', icon: ScanLine, accent: 'bg-[#f4e9da] text-[#8f451d]' },
  { id: 'research', icon: Braces, accent: 'bg-[#e4eee4] text-[#006037]' },
]

function Brand({ title }: { title: string }) {
  return <a href="#overview" className="inline-flex min-h-11 items-center gap-2.5" aria-label={title}>
    <span className="grid size-9 place-items-center rounded-[10px] bg-brand text-white"><Sprout size={22} strokeWidth={1.65} /></span>
    <span className="text-[23px] font-bold tracking-[-.055em]">Kadi<span className="text-brand">Py</span></span>
  </a>
}

function pageLanguage(): Language {
  return /\/en(?:\/(?:index\.html)?)?$/.test(location.pathname) ? 'en' : 'fr'
}

function languagePath(language: Language) {
  const directory = location.pathname.replace(/\/index\.html$/, '/')
  const root = pageLanguage() === 'en' ? directory.replace(/\/en\/?$/, '/') : directory
  return `${root.endsWith('/') ? root : `${root}/`}${localePaths[language]}`
}

type NavigationProps = { t: PageCopy; language: Language; setLanguage: (language: Language) => void }

function LanguageSwitcher({ t, language, setLanguage }: NavigationProps) {
  return <div role="group" aria-label={t.language} className="inline-flex shrink-0 items-center rounded-[10px] border border-line bg-white/70">
    {(['fr', 'en'] as const).map(option => <a key={option} href={languagePath(option)} hrefLang={option} lang={option} aria-label={option === 'fr' ? 'Français' : 'English'} aria-current={language === option ? 'page' : undefined} onClick={event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      setLanguage(option)
    }} className={`grid min-h-11 min-w-11 place-items-center rounded-[9px] px-2 text-sm font-bold transition-colors ${option === language ? 'bg-[#e4eee4] text-brand' : 'text-muted hover:bg-[#eef3ed]'}`}>{option.toUpperCase()}</a>)}
  </div>
}

function Header(props: NavigationProps) {
  const { t } = props
  return <header className="border-b border-line">
    <div className={`${shell} flex min-h-[74px] flex-wrap items-center justify-between gap-x-2`}>
      <Brand title={t.home} />
      <nav aria-label={t.menu} className="order-3 flex w-full justify-between gap-2 border-t border-line md:order-0 md:w-auto md:gap-5 md:border-0 lg:gap-8">
        {[[t.overview, '#overview'], [t.workflow, '#workflow'], [t.documentation, '#documentation']].map(([text, href]) => <a key={href} href={href} className={`inline-flex min-h-11 items-center text-sm font-semibold transition-colors hover:text-brand ${href === '#overview' ? 'text-brand' : 'text-muted'}`}>{text}</a>)}
      </nav>
      <div className="flex items-center gap-2 py-2 sm:gap-3">
        <LanguageSwitcher {...props} />
        <a href={repository} aria-label="GitHub" className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-[10px] border border-line bg-white/70 px-2 text-sm font-semibold hover:bg-[#eaf0e9] sm:px-3.5"><GitFork size={17} aria-hidden="true" /><span className="hidden sm:inline">GitHub</span><ArrowUpRight size={14} aria-hidden="true" className="hidden text-muted sm:block" /></a>
      </div>
    </div>
  </header>
}

function Hero({ t, language }: { t: PageCopy; language: Language }) {
  const reduced = useReducedMotion()
  const entrance = (index: number) => ({
    initial: reduced ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: .55, delay: index * .085 },
  })
  return <section id="overview" className={`${shell} grid scroll-mt-5 items-center gap-10 pt-10 pb-12 lg:grid-cols-[.99fr_1.01fr] lg:gap-7 lg:pt-[60px] lg:pb-[62px]`}>
    <div className="min-w-0">
      <motion.div {...entrance(0)} className="inline-flex min-h-8 items-center gap-2 rounded-full border border-[#cdddcf] bg-[#eaf2e9] px-3 font-mono text-xs font-medium tracking-[.08em] text-brand sm:tracking-[.105em]">
        <span className="size-1.5 rounded-full bg-[#16834d]" /> {t.badge}
      </motion.div>
      <h1 className={`mt-6 text-[clamp(2.4rem,7vw,5.8rem)] leading-[.99] tracking-[-.07em] ${language === 'fr' ? 'lg:text-[clamp(3rem,5.1vw,5.8rem)]' : 'lg:text-[clamp(3.25rem,5.5vw,5.8rem)]'}`}>
        <motion.span {...entrance(1)} className="block font-semibold">{t.heading[0]}</motion.span>
        <motion.span {...entrance(2)} className="mt-1 block font-semibold text-brand">{t.heading[1]}</motion.span>
      </h1>
      <motion.p {...entrance(3)} className="mt-6 max-w-[465px] text-[17px] leading-[1.7] text-muted sm:text-[18px]">
        {t.intro}
      </motion.p>
      <motion.div {...entrance(4)} className="mt-8 flex flex-wrap gap-3">
        <a href="#workflow" className={`${button} bg-brand text-white shadow-[0_5px_12px_#00603726] hover:bg-[#004b2a]`}>{t.explore} <ArrowRight size={17} /></a>
        <a href="#documentation" className={`${button} border border-[#d6e0d7] bg-white/80 hover:bg-[#eaf0e9]`}><BookOpen size={17} /> {t.readDocs}</a>
      </motion.div>
      <motion.div {...entrance(5)} className="mt-9 flex max-w-[480px] flex-wrap gap-x-5 gap-y-3 border-t border-line pt-5 text-sm font-medium text-muted sm:gap-x-6">
        {facts.map((Icon, i) => <span key={i} className="inline-flex items-center gap-1.5"><Icon size={16} className="shrink-0 text-brand" />{t.facts[i]}</span>)}
      </motion.div>
    </div>
    <SeedStage t={t.seed} />
  </section>
}

function SceneVisual({ scene, index }: { scene: typeof scenes[number]; index: number }) {
  const Icon = scene.icon
  return <div aria-hidden="true" className="relative isolate flex h-[145px] items-center justify-center overflow-hidden rounded-[13px] border border-line bg-[#edf3eb] [background-image:radial-gradient(#a9c2af_1px,transparent_1px)] [background-size:13px_13px]">
    <div className="absolute size-[112px] rounded-full border border-[#c5d7c7] bg-[#e6efe5]/75" />
    <div className="absolute size-[85px] rounded-full border border-[#c5d7c7]" />
    <div className="absolute h-px w-[82%] bg-[#a9c2af]" />
    {(index === 0 ? ['left-[11%] top-[42%]', 'left-[22%] top-[19%]', 'left-[22%] bottom-[19%]'] : index === 1 ? ['left-[15%] top-[42%]', 'right-[15%] top-[42%]', 'right-[23%] top-[21%]'] : ['right-[11%] top-[42%]', 'right-[22%] top-[19%]', 'right-[22%] bottom-[19%]']).map((position, i) => <div key={position} className={`absolute grid size-5 place-items-center rounded-full border border-[#a9c2af] bg-[#f6faf5] ${position}`}><span className={`size-1.5 rounded-full ${i === 2 ? 'bg-[#d85d23]' : 'bg-[#16834d]'}`} /></div>)}
    <div data-scene-icon className={`relative grid size-[58px] place-items-center rounded-2xl border border-white ${scene.accent} shadow-[0_5px_14px_#244f3724]`}><Icon size={27} strokeWidth={1.5} /></div>
  </div>
}

function Workflow({ t }: { t: PageCopy }) {
  const section = useRef<HTMLElement>(null)
  useWorkflowMotion(section, t.workflowTitle)
  return <section ref={section} id="workflow" className="scroll-mt-0 border-y border-line bg-[#eef3ed]">
    <div className={`${shell} py-12 sm:py-[65px]`}>
      <div className="mx-auto max-w-[650px] text-center">
        <p className={`${label} inline-flex items-center gap-2 text-brand`}><span className="h-px w-5 bg-[#ea5b0c]" /> {t.workflow} <span className="h-px w-5 bg-[#ea5b0c]" /></p>
        <h2 className="mt-3 text-[clamp(2.15rem,4.3vw,3.8rem)] leading-[1.04] font-semibold tracking-[-.063em]">{t.workflowTitle}</h2>
        <p className="mx-auto mt-4 max-w-[470px] text-base leading-relaxed text-muted">{t.workflowIntro}</p>
      </div>
      <div data-sequence className="relative mt-9">
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-[calc((100%-2rem)/6)] left-[5px] w-px bg-[#9fbaa5] md:inset-x-[calc((100%-2rem)/6)] md:top-[5px] md:bottom-auto md:h-px md:w-auto"><div data-progress className="h-full w-full origin-top bg-brand md:origin-left" /></div>
        <ol className="grid auto-rows-fr gap-4 pl-6 md:grid-cols-3 md:pl-0 md:pt-6">
        {scenes.map((scene, index) => <li key={scene.id} className="relative grid min-w-0">
          <span aria-hidden="true" className="absolute top-1/2 -left-6 size-3 -translate-y-1/2 rounded-full border-[2px] border-brand bg-[#eef3ed] md:-top-[24px] md:left-1/2 md:-translate-x-1/2 md:translate-y-0"><span data-milestone className="absolute inset-px rounded-full bg-brand" /></span>
          <article id={scene.id} data-scene aria-labelledby={`${scene.id}-title`} className="scroll-mt-5 rounded-[19px] border border-[#dbe5db] bg-[#fbfcfa] p-4 shadow-[0_8px_22px_#25442b08] sm:p-5">
            <SceneVisual scene={scene} index={index} />
            <p className="mt-5 flex items-center gap-2 font-mono text-xs font-medium tracking-[.1em] text-brand"><span className="text-[#9a4a21]">0{index + 1}</span> / {t.scenes[index].caption.toLocaleUpperCase()}</p>
            <h3 id={`${scene.id}-title`} className="mt-2 text-[31px] font-semibold tracking-[-.05em]">{t.scenes[index].title}</h3>
            <p className="mt-2 text-base leading-relaxed text-muted">{t.scenes[index].description}</p>
          </article>
        </li>)}
        </ol>
      </div>
      <a href="#documentation" className="mx-auto mt-6 flex min-h-11 w-fit items-center gap-2 rounded-md text-sm font-semibold text-brand hover:underline">{t.readDocs} <ArrowDown size={16} /></a>
    </div>
  </section>
}

const resourceIcons = [Download, Terminal, Layers3, FlaskConical, Braces, History]

function Documentation({ t }: { t: PageCopy }) {
  return <section id="documentation" className={`${shell} grid scroll-mt-0 gap-8 py-14 sm:py-20 lg:grid-cols-[.7fr_1.3fr] lg:items-center lg:gap-12`}>
    <div>
      <p className={`${label} flex items-center gap-2 text-brand`}><BookOpen size={17} /> {t.documentation}</p>
      <h2 className="mt-3 text-[clamp(2.15rem,4.1vw,3.6rem)] leading-[1.04] font-semibold tracking-[-.06em]">{t.docsHeading}</h2>
      <p className="mt-4 max-w-[390px] text-base leading-relaxed text-muted">{t.docsIntro}</p>
      <a href={t.docsHome} className={`${button} mt-6 border border-line bg-white hover:bg-[#eaf0e9]`}>{t.officialDocs} <ArrowUpRight size={16} className="shrink-0" /></a>
    </div>
    <ul className="grid gap-3 sm:grid-cols-2">
      {t.resources.map(({title, description, href}, index) => {
        const Icon = resourceIcons[index]
        return <li key={index} className="min-w-0"><a href={href} className="group flex h-full items-start gap-3 rounded-[17px] border border-line bg-white p-4 shadow-[0_8px_22px_#25442b08] transition-colors hover:border-[#9fbaa5] hover:bg-[#f9fcf9]">
        <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-[#eaf2e9] text-brand"><Icon size={19} /></span>
        <span className="min-w-0 flex-1"><strong className="block text-sm">{title}</strong><span className="mt-0.5 block text-sm leading-relaxed text-muted">{description}</span></span>
        <ArrowUpRight size={16} className="mt-1 shrink-0 text-brand" />
        </a></li>
      })}
    </ul>
  </section>
}

export default function App() {
  const [language, setLanguage] = useState(pageLanguage)
  const t = copy[language]
  const navigation: NavigationProps = { t, language, setLanguage: next => {
    if (next === language) return
    history.pushState(null, '', languagePath(next) + location.search + location.hash)
    setLanguage(next)
  } }
  useEffect(() => {
    const onPopState = () => setLanguage(pageLanguage())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])
  useEffect(() => {
    document.title = t.title
    document.documentElement.lang = language
    const updateMeta = (attribute: 'name' | 'property', key: string, content: string) =>
      document.querySelector(`meta[${attribute}="${key}"]`)?.setAttribute('content', content)
    updateMeta('name', 'description', t.meta)
    updateMeta('name', 'twitter:title', t.title)
    updateMeta('name', 'twitter:description', t.meta)
    updateMeta('property', 'og:title', t.title)
    updateMeta('property', 'og:description', t.meta)
    updateMeta('property', 'og:locale', socialLocales[language])
    updateMeta('property', 'og:locale:alternate', socialLocales[language === 'fr' ? 'en' : 'fr'])
    const canonical = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${language}"]`)?.href
    if (canonical) {
      document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonical)
      updateMeta('property', 'og:url', canonical)
    }
  }, [language, t])
  return <>
    <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-white focus:p-3">{t.skip}</a>
    <Header {...navigation} />
    <main id="main-content" tabIndex={-1}><Hero t={t} language={language} /><Workflow t={t} /><Documentation t={t} /></main>
    <footer className="border-t border-line">
      <div className={`${shell} flex flex-wrap items-center justify-between gap-x-6 gap-y-4 py-5`}>
        <div><Brand title={t.home} /><p className="mt-1 text-sm text-muted">{t.tagline}</p></div>
        <nav aria-label={t.footerMenu} className="flex flex-wrap items-center gap-x-5">
          {[[t.about, t.aboutLink], [t.documentation, '#documentation'], ['GitHub', repository], [t.contribute, t.contribution]].map(([text, href]) => <a key={text} href={href} className="inline-flex min-h-11 items-center rounded-md text-sm font-semibold text-brand hover:underline">{text}</a>)}
        </nav>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2"><LanguageSwitcher {...navigation} /><a href="#overview" className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-brand hover:underline">{t.top} <ArrowUpRight size={15} /></a></div>
      </div>
    </footer>
  </>
}
