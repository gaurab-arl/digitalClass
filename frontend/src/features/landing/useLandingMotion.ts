import { useEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * All landing page motion in one place. Elements opt in with data-motion:
 * the hero art drifts as you scroll.
 */
export function useLandingMotion(page: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!page.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const context = gsap.context(() => {
      gsap.to('[data-motion=hero]', { y: 60, scale: 1.04, ease: 'none', scrollTrigger: { trigger: '[data-motion=hero]', start: 'top top', end: 'bottom top', scrub: 1 } })
    }, page)
    return () => context.revert()
  }, [page])
}
