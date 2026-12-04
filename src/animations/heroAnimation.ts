import { gsap, EASE, MQ } from './gsapSetup'

/** Hero entrance, played when the visitor enters the site. Returns a cleanup. */
export const playHeroIn = (root: HTMLElement) => {
  const ctx = gsap.context(() => {
    const mm = gsap.matchMedia()
    mm.add(MQ.motion, () => {
      gsap.timeline({ defaults: { ease: EASE.text } })
        .fromTo('.hero__img', { scale: 1.12, autoAlpha: 0.2 }, { scale: 1, autoAlpha: 1, duration: 2.4, ease: 'power2.out' })
        .fromTo('.hero__eyebrow', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 0.5)
        .fromTo('.hero__name', { autoAlpha: 0, yPercent: 40 }, { autoAlpha: 1, yPercent: 0, duration: 1.1, stagger: 0.25, ease: EASE.reveal }, 0.7)
        .fromTo('.hero__amp', { autoAlpha: 0, scale: 0.8 }, { autoAlpha: 1, scale: 1, duration: 0.8 }, 0.95)
        .fromTo('.hero .ornament', { scaleX: 0 }, { scaleX: 1, duration: 1 }, 1.3)
        .fromTo('.hero__date, .hero__tagline', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.15 }, 1.5)
        .fromTo('.hero__actions > *', { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.12 }, 1.9)
        .fromTo('.hero__scroll', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, 2.4)
    })
    // subtle parallax on desktop only
    mm.add(MQ.desktop, () => {
      gsap.to('.hero__img', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true } })
    })
  }, root)
  return () => ctx.revert()
}
