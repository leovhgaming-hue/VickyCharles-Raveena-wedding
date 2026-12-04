import { gsap, EASE } from './gsapSetup'

/**
 * Master timeline for the 18-second cinematic opening.
 * Every element is animated on its own — no shared fade/zoom preset.
 *
 *  00:00–00:02  Scene 01  darkness, golden light
 *  00:02–00:07  Scene 02  actual church footage, push-in 1.00 → 1.055
 *  00:07–00:10  Scene 03  blessing text + ornamental divider
 *  00:10–00:15  Scene 04  couple photograph, names
 *  00:15–00:18  Scene 05  ivory invitation, date, CTA
 */
export type IntroRefs = {
  root: HTMLElement
  video: HTMLVideoElement | null
}

/** Seconds the Save the Date card stays on screen before the site opens automatically */
export const HOLD_ON_CARD = 1.6

export const SCENE = { darkness: 0, church: 2, blessing: 7, couple: 10, invitation: 15, end: 18 } as const

export const buildIntroTimeline = ({ root, video }: IntroRefs) => {
  const q = gsap.utils.selector(root)
  const tl = gsap.timeline({ paused: true, defaults: { ease: EASE.text } })

  tl.addLabel('darkness', SCENE.darkness)
    .addLabel('church', SCENE.church)
    .addLabel('blessing', SCENE.blessing)
    .addLabel('couple', SCENE.couple)
    .addLabel('invitation', SCENE.invitation)

  // ── Scene 01 · Darkness and anticipation ───────────────────────────────
  tl.to(q('.gate__ui'), { autoAlpha: 0, y: 12, duration: 0.6, ease: 'power2.in' }, 0)
    .fromTo(q('.glow__halo'), { scale: 0.35, autoAlpha: 0.25 }, { scale: 1.35, autoAlpha: 0.9, duration: 1.9, ease: EASE.soft }, 0)
    .fromTo(q('.glow__point'), { scale: 0.6, autoAlpha: 0.4 }, { scale: 1.4, autoAlpha: 1, duration: 1.4, ease: 'sine.out' }, 0.2)
    .to(q('.glow'), { autoAlpha: 0, duration: 1.0, ease: 'sine.in' }, 1.7)

  // ── Scene 02 · Actual church reveal ────────────────────────────────────
  tl.call(() => { if (video) { video.currentTime = 0; video.play().catch(() => {}) } }, [], 1.7)
    .fromTo(q('.church'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6, ease: EASE.soft }, 'church-=0.2')
    // slow digital camera push-in, aspect ratio untouched (uniform scale)
    .fromTo(q('.church__media'), { scale: 1 }, { scale: 1.055, duration: 8, ease: 'none' }, 'church')
    .fromTo(q('.church__frame-line'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2 }, 'church+=1')

  // ── Scene 03 · God's blessing ──────────────────────────────────────────
  tl.to(q('.church__shade'), { autoAlpha: 1, duration: 1.0, ease: EASE.soft }, 'blessing-=0.4')
    .fromTo(q('.blessing'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, 'blessing')
    .fromTo(q('.blessing .ornament'), { scaleX: 0, autoAlpha: 0 }, { scaleX: 1, autoAlpha: 1, duration: 1.1, ease: EASE.reveal }, 'blessing')
    .fromTo(q('.blessing__word'), { autoAlpha: 0, y: 22, filter: 'blur(6px)' },
      { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.9, stagger: 0.09 }, 'blessing+=0.25')
    .fromTo(q('.blessing__theme'), { autoAlpha: 0, letterSpacing: '0.5em' }, { autoAlpha: 1, letterSpacing: '0.28em', duration: 1.2, ease: EASE.soft }, 'blessing+=1.2')
    .to(q('.blessing'), { autoAlpha: 0, y: -14, duration: 0.6, ease: 'power2.in' }, 'couple-=0.55')

  // ── Scene 04 · Couple reveal (cinematic dissolve) ─────────────────────
  tl.to(q('.church'), { autoAlpha: 0, duration: 1.4, ease: EASE.soft }, 'couple-=0.1')
    .call(() => video?.pause(), [], 'couple+=1.4')
    .fromTo(q('.couple'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4, ease: EASE.soft }, 'couple-=0.2')
    .fromTo(q('.couple__img'), { scale: 1.0 }, { scale: 1.06, duration: 5.6, ease: 'none' }, 'couple-=0.2')
    .fromTo(q('.couple__groom'), { autoAlpha: 0, yPercent: 60, clipPath: 'inset(0 0 100% 0)' },
      { autoAlpha: 1, yPercent: 0, clipPath: 'inset(0 0 0% 0)', duration: 1.1, ease: EASE.reveal }, 'couple+=0.9')
    .fromTo(q('.couple__amp'), { autoAlpha: 0, scale: 0.7, rotate: -8 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.9, ease: 'back.out(1.6)' }, 'couple+=1.5')
    .fromTo(q('.couple__bride'), { autoAlpha: 0, yPercent: 60, clipPath: 'inset(0 0 100% 0)' },
      { autoAlpha: 1, yPercent: 0, clipPath: 'inset(0 0 0% 0)', duration: 1.1, ease: EASE.reveal }, 'couple+=1.9')
    .fromTo(q('.couple .ornament'), { scaleX: 0, autoAlpha: 0 }, { scaleX: 1, autoAlpha: 1, duration: 0.9, ease: EASE.reveal }, 'couple+=2.6')
    .fromTo(q('.couple__sub'), { autoAlpha: 0, letterSpacing: '0.6em' }, { autoAlpha: 1, letterSpacing: '0.32em', duration: 1.2, ease: EASE.soft }, 'couple+=2.9')

  // ── Scene 05 · Invitation reveal ──────────────────────────────────────
  tl.call(() => { root.dataset.scene = tl.reversed() ? '' : 'invite' }, [], 'invitation')
    .fromTo(q('.invite'), { clipPath: 'circle(0% at 50% 50%)', autoAlpha: 1 },
      { clipPath: 'circle(75% at 50% 50%)', duration: 1.3, ease: EASE.cinematic }, 'invitation-=0.3')
    .set(q('.couple'), { autoAlpha: 0 }, 'invitation+=1.0')
    .fromTo(q('.invite__save'), { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 'invitation+=0.5')
    .fromTo(q('.invite__date-part'), { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.14, ease: EASE.reveal }, 'invitation+=0.8')
    .fromTo(q('.invite__line'), { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: EASE.cinematic, stagger: 0.1 }, 'invitation+=1.3')
    .fromTo(q('.invite__names'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8 }, 'invitation+=1.6')
    // hold on the card for a moment, then the overlay moves into the website by itself
    .addLabel('end', SCENE.end)
    .to({}, { duration: HOLD_ON_CARD })

  return tl
}

/** Reduced motion: no camera moves, show the final invitation card directly. */
export const showIntroStatic = (root: HTMLElement) => {
  const q = gsap.utils.selector(root)
  gsap.set(q('.gate__ui, .glow, .church, .blessing, .couple'), { autoAlpha: 0 })
  root.dataset.scene = 'invite'
  gsap.set(q('.invite'), { autoAlpha: 1, clipPath: 'none' })
  gsap.set(q('.invite__save, .invite__date-part, .invite__names'), { autoAlpha: 1, y: 0 })
  gsap.set(q('.invite__line'), { scaleX: 1 })
}
