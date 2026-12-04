import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
gsap.defaults({ ease: 'power2.out' })

export const EASE = {
  cinematic: 'power3.inOut',
  soft: 'sine.inOut',
  reveal: 'expo.out',
  text: 'power3.out',
} as const

/** Desktop + motion allowed / mobile + motion allowed / reduced motion */
export const MQ = {
  desktop: '(min-width: 900px) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 899.98px) and (prefers-reduced-motion: no-preference)',
  motion: '(prefers-reduced-motion: no-preference)',
  reduced: '(prefers-reduced-motion: reduce)',
}

export { gsap, ScrollTrigger }
