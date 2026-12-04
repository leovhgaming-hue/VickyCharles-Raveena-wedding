import { gsap, EASE, MQ } from './gsapSetup'

/** Ceremony / reception reveal: media and card arrive from opposite directions. */
export const eventReveal = (root: HTMLElement, mediaFrom: 'left' | 'right') => {
  const ctx = gsap.context(() => {
    const mm = gsap.matchMedia()
    mm.add(MQ.motion, () => {
      const x = mediaFrom === 'left' ? -40 : 40
      const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: 'top 70%', once: true } })
      tl.fromTo('.event__media', { autoAlpha: 0, x }, { autoAlpha: 1, x: 0, duration: 1.2, ease: EASE.text })
        .fromTo('.event-card', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1, ease: EASE.text }, 0.2)
        .fromTo('.event-card__row', { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.1 }, 0.6)
        .fromTo('.event-card__actions > *', { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.08 }, 0.9)
    })
  }, root)
  return () => ctx.revert()
}

/** Countdown digits rise in once. */
export const countdownReveal = (root: HTMLElement) => {
  const ctx = gsap.context(() => {
    gsap.matchMedia().add(MQ.motion, () => {
      gsap.fromTo('.countdown__unit', { autoAlpha: 0, y: 30 }, {
        autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12, ease: EASE.reveal,
        scrollTrigger: { trigger: root, start: 'top 70%', once: true },
      })
      gsap.fromTo('.countdown__bg', { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true } })
    })
  }, root)
  return () => ctx.revert()
}
