import { gsap, EASE, MQ } from './gsapSetup'


/** Groom / bride editorial portrait reveal. Image and text are animated independently. */
export const coupleReveal = (root: HTMLElement) => {
  const ctx = gsap.context(() => {
    const mm = gsap.matchMedia()
    mm.add(MQ.motion, () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top 72%', once: true } })
      // photo simply fades in — no slide or zoom (couple's request)
      tl.fromTo('.portrait__frame', { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2, ease: 'sine.out' })
        .fromTo('.portrait__role', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 0.5)
        .fromTo('.portrait__name-line', { autoAlpha: 0, yPercent: 50 }, { autoAlpha: 1, yPercent: 0, duration: 1, stagger: 0.15, ease: EASE.reveal }, 0.7)
        .fromTo('.portrait .ornament', { scaleX: 0 }, { scaleX: 1, duration: 0.9 }, 1.1)
    })
  }, root)
  return () => ctx.revert()
}
