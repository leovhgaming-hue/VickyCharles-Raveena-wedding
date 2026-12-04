import { gsap, EASE } from './gsapSetup'
import { prefersReducedMotion } from '../hooks/useReducedMotion'

/** Gentle ambient pre-roll for the gate (before the user taps Begin). */
export const gateIdle = (root: HTMLElement) => {
  const q = gsap.utils.selector(root)
  const tl = gsap.timeline()
  tl.fromTo(q('.glow__halo'), { autoAlpha: 0, scale: 0.2 }, { autoAlpha: 0.25, scale: 0.35, duration: 2, ease: EASE.soft })
    .fromTo(q('.glow__point'), { autoAlpha: 0 }, { autoAlpha: 0.4, duration: 1.6 }, 0.3)
    .fromTo(q('.gate__ui > *'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.15 }, 0.6)
  if (!prefersReducedMotion()) {
    tl.to(q('.glow__point'), { scale: 1.25, autoAlpha: 0.6, duration: 1.8, repeat: -1, yoyo: true, ease: EASE.soft }, 2)
  }
  return tl
}

/** Exit the opening overlay into the main site. Guards against double triggers. */
export const exitIntro = (root: HTMLElement, onComplete: () => void) => {
  if (root.dataset.exiting === 'true') return null
  root.dataset.exiting = 'true'
  if (prefersReducedMotion()) {
    return gsap.to(root, { autoAlpha: 0, duration: 0.3, onComplete })
  }
  return gsap.timeline({ onComplete })
    .to(root.querySelectorAll('.invite__inner, .couple, .church, .blessing'), { autoAlpha: 0, y: -16, duration: 0.5, ease: 'power2.in' })
    .to(root, { autoAlpha: 0, duration: 0.8, ease: EASE.soft }, '-=0.15')
}
