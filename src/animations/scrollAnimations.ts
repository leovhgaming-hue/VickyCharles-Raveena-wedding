import { gsap, EASE, MQ, ScrollTrigger } from './gsapSetup'

/**
 * Generic scroll reveals for elements marked with data attributes:
 *   data-reveal            fade + rise
 *   data-reveal="line"     gold rule draws in
 *   data-parallax="0.1"    desktop-only parallax (fraction of travel)
 * Call once for the whole site; returns a cleanup.
 */
export const initScrollAnimations = (root: HTMLElement) => {
  const ctx = gsap.context(() => {
    const mm = gsap.matchMedia()
    mm.add(MQ.motion, () => {
      const items = gsap.utils.toArray<HTMLElement>('[data-reveal]:not([data-reveal="line"])')
      gsap.set(items, { autoAlpha: 0, y: 28 })
      ScrollTrigger.batch(items, {
        start: 'top 88%', once: true,
        onEnter: b => gsap.to(b, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.12, ease: EASE.text, overwrite: true }),
      })
      gsap.utils.toArray<HTMLElement>('[data-reveal="line"]').forEach(el => {
        gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: EASE.cinematic, scrollTrigger: { trigger: el, start: 'top 90%', once: true } })
      })
    })
    mm.add(MQ.desktop, () => {
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach(el => {
        const amt = parseFloat(el.dataset.parallax || '0.08') * 100
        gsap.fromTo(el, { yPercent: -amt / 2 }, { yPercent: amt / 2, ease: 'none', scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    })
  }, root)
  // Images loading late change layout; keep trigger positions honest.
  const refresh = () => ScrollTrigger.refresh()
  window.addEventListener('load', refresh)
  document.fonts?.ready.then(refresh).catch(() => {})
  return () => { window.removeEventListener('load', refresh); ctx.revert() }
}
