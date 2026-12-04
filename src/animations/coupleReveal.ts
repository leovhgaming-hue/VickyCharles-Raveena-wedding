import { gsap, EASE, MQ } from './gsapSetup'

/** Groom / bride editorial portrait reveal. Image and text are animated independently. */
export const coupleReveal = (root: HTMLElement, side: 'left' | 'right') => {
  const ctx = gsap.context(() => {
    const mm = gsap.matchMedia()
    mm.add(MQ.motion, () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top 72%', once: true } })
      tl.fromTo('.portrait__frame', { clipPath: side === 'left' ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)' },
          { clipPath: 'inset(0 0% 0 0%)', duration: 1.4, ease: EASE.cinematic })
        .fromTo('.portrait__img', { scale: 1.18 }, { scale: 1, duration: 1.8, ease: 'power2.out' }, 0)
        .fromTo('.portrait__role', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 0.5)
        .fromTo('.portrait__name-line', { autoAlpha: 0, yPercent: 50 }, { autoAlpha: 1, yPercent: 0, duration: 1, stagger: 0.15, ease: EASE.reveal }, 0.7)
        .fromTo('.portrait .ornament', { scaleX: 0 }, { scaleX: 1, duration: 0.9 }, 1.1)
    })
    mm.add(MQ.desktop, () => {
      gsap.fromTo('.portrait__img', { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
  }, root)
  return () => ctx.revert()
}
