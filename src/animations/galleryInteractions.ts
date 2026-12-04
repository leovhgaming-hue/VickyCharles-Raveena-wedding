import { gsap, EASE, MQ, ScrollTrigger } from './gsapSetup'

/** Gallery grid: tiles reveal in small batches as they scroll into view. */
export const galleryReveal = (root: HTMLElement) => {
  const ctx = gsap.context(() => {
    gsap.matchMedia().add(MQ.motion, () => {
      const tiles = gsap.utils.toArray<HTMLElement>('.gallery__tile')
      gsap.set(tiles, { autoAlpha: 0, y: 40 })
      ScrollTrigger.batch(tiles, {
        start: 'top 92%',
        once: true,
        onEnter: batch => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1, ease: EASE.text, overwrite: true }),
      })
    })
  }, root)
  return () => ctx.revert()
}

/** Lightbox slide transition. direction: 1 = next, -1 = previous, 0 = open */
export const lightboxSlide = (img: HTMLElement, direction: -1 | 0 | 1, reduced: boolean) => {
  gsap.killTweensOf(img)
  if (reduced) return gsap.fromTo(img, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 })
  if (direction === 0) return gsap.fromTo(img, { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: EASE.text })
  return gsap.fromTo(img, { autoAlpha: 0, x: 60 * direction }, { autoAlpha: 1, x: 0, duration: 0.45, ease: EASE.text })
}

export const lightboxOpen = (overlay: HTMLElement, reduced: boolean) =>
  gsap.fromTo(overlay, { autoAlpha: 0 }, { autoAlpha: 1, duration: reduced ? 0.15 : 0.35, ease: 'power1.out' })

export const lightboxClose = (overlay: HTMLElement, reduced: boolean, onComplete: () => void) =>
  gsap.to(overlay, { autoAlpha: 0, duration: reduced ? 0.12 : 0.3, ease: 'power1.in', onComplete })
