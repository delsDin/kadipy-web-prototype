import { useEffect, type RefObject } from 'react'
import { useReducedMotion } from 'motion/react'

export function useWorkflowMotion(section: RefObject<HTMLElement | null>) {
  const reduced = useReducedMotion()
  useEffect(() => {
    const target = section.current
    if (reduced || !target) return
    let dispose: (() => void) | undefined
    let canceled = false
    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (canceled) return
      gsap.registerPlugin(ScrollTrigger)
      const context = gsap.context(() => {
        gsap.to('[data-progress]', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: target, start: 'top 85%', end: 'center 45%', scrub: .45 } })
        gsap.utils.toArray<HTMLElement>('[data-scene]').forEach((scene, index) => {
          gsap.from(scene, {
            y: 18, opacity: .65, duration: .6, delay: index * .08, ease: 'power2.out',
            scrollTrigger: { trigger: scene, start: 'top 93%', once: true },
          })
        })
      }, target)
      dispose = () => context.revert()
    }).catch(() => { /* The workflow remains readable without animation. */ })
    return () => { canceled = true; dispose?.() }
  }, [reduced, section])
}
