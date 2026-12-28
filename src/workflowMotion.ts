import { useEffect, type RefObject } from 'react'
import { useReducedMotion } from 'motion/react'

export function useWorkflowMotion(section: RefObject<HTMLElement | null>, localeKey: string) {
  const reduced = useReducedMotion()
  useEffect(() => {
    const target = section.current
    if (reduced || !target) return
    let dispose: (() => void) | undefined
    let canceled = false
    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (canceled) return
      gsap.registerPlugin(ScrollTrigger)
      const sequence = target.querySelector('[data-sequence]')
      const progress = target.querySelector('[data-progress]')
      if (!sequence || !progress) return
      const media = gsap.matchMedia(target)
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const marks = target.querySelectorAll('[data-milestone]')
        const setMarks = (ratio: number) => marks.forEach((mark, i) => {
          const opacity = ratio >= i / (marks.length - 1) ? 1 : 0
          ;(mark as HTMLElement).style.opacity = `${opacity}`
        })
        const responsive = gsap.matchMedia(target)
        responsive.add({ wide: '(min-width: 768px)', narrow: '(width < 768px)' }, ({ conditions }) => {
          const scale = conditions?.wide ? 'scaleX' : 'scaleY'
          gsap.fromTo(progress, { [scale]: 0 }, {
            [scale]: 1, ease: 'none',
            onUpdate: () => {
              const ratio = Number(gsap.getProperty(progress, scale))
              setMarks(ratio)
            },
            scrollTrigger: { trigger: sequence, start: conditions?.wide ? 'top 88%' : 'top 72%', end: conditions?.wide ? 'top 27%' : 'bottom 65%', scrub: .35 },
          })
          gsap.utils.toArray<HTMLElement>(target.querySelectorAll('[data-scene]')).forEach((scene, index) => {
            gsap.from(scene.querySelector('[data-scene-icon]'), {
              y: 14, scale: .9, duration: .55, delay: conditions?.wide ? index * .13 : 0,
              ease: 'power2.out', scrollTrigger: { trigger: scene, start: 'top 85%', once: true },
            })
          })
        })
        return () => {
          responsive.revert()
          marks.forEach(mark => (mark as HTMLElement).style.removeProperty('opacity'))
        }
      })
      dispose = () => media.revert()
    }).catch(() => { /* The workflow remains readable without animation. */ })
    return () => { canceled = true; dispose?.() }
  }, [reduced, section, localeKey])
}
