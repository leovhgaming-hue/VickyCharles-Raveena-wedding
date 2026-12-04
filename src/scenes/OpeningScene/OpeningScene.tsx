import { useCallback, useEffect, useRef, useState } from 'react'
import { Play, SkipForward } from 'lucide-react'
import { gsap } from '../../animations/gsapSetup'
import { buildIntroTimeline, showIntroStatic } from '../../animations/introTimeline'
import { exitIntro, gateIdle } from '../../animations/sceneTransitions'
import { useAudio } from '../../hooks/useAudio'
import { useLanguage } from '../../hooks/useLanguage'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { SHOW_SKIP_INTRO } from '../../config/wedding'
import { SECTION_IMAGES, GALLERY, warmImage } from '../../assets/assetConfig'
import { LanguageSwitcher } from '../../components/LanguageSwitcher/LanguageSwitcher'
import { MusicPlayer } from '../../components/MusicPlayer/MusicPlayer'
import { ChurchReveal } from '../ChurchReveal/ChurchReveal'
import { BlessingReveal } from '../BlessingReveal/BlessingReveal'
import { CoupleReveal } from '../CoupleReveal/CoupleReveal'
import { InvitationReveal } from '../InvitationReveal/InvitationReveal'

/**
 * Cinematic opening — a separate overlay from the main website.
 * Starts with a "Begin" gate (the user gesture that allows music to start),
 * then plays the 18-second master timeline. Skippable at any time.
 */
export const OpeningScene = ({ onDone }: { onDone: () => void }) => {
  const { t } = useLanguage()
  const audio = useAudio()
  const reduced = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const master = useRef<gsap.core.Timeline | null>(null)
  const idle = useRef<gsap.core.Timeline | null>(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const el = root.current
    if (!el) return
    document.body.classList.add('no-scroll')
    const ctx = gsap.context(() => {
      if (reduced) { showIntroStatic(el); return }
      master.current = buildIntroTimeline({ root: el, video: video.current })
      // when the opening finishes, go straight into the website (no second "open" button)
      master.current.eventCallback('onComplete', () => finishRef.current())
      idle.current = gateIdle(el)
    }, el)
    return () => {
      ctx.revert()
      master.current = null
      document.body.classList.remove('no-scroll')
    }
  }, [reduced])

  const finishRef = useRef<() => void>(() => {})
  const finish = useCallback(() => {
    const el = root.current
    if (!el) return
    master.current?.pause()
    video.current?.pause()
    exitIntro(el, onDone)
  }, [onDone])
  finishRef.current = finish

  // Reduced motion: show the card briefly, then open the site
  useEffect(() => {
    if (!reduced) return
    const timer = window.setTimeout(() => finishRef.current(), 3500)
    return () => window.clearTimeout(timer)
  }, [reduced])

  const begin = () => {
    if (started) return
    setStarted(true)
    if (audio.availability === 'available' && !audio.playing) audio.play() // inside the click = allowed on mobile
    idle.current?.kill()
    master.current?.play(0)
  }

  // While the opening plays, quietly fetch the hero and first gallery photos so the site appears instantly after
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 900px)').matches
    const w = window.innerWidth
    const timer = window.setTimeout(() => {
      warmImage(desktop ? SECTION_IMAGES.hero.desktop : SECTION_IMAGES.hero.mobile, w)
      warmImage(desktop ? SECTION_IMAGES.closing.desktop : SECTION_IMAGES.closing.mobile, w)
      warmImage(SECTION_IMAGES.invitation, Math.min(w * 0.8, 360))
      GALLERY.slice(0, 4).forEach(a => warmImage(a, desktop ? w * 0.3 : w * 0.5))
    }, 2500)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') finish() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [finish])

  return (
    <div ref={root} className={`intro ${reduced ? 'intro--static' : ''}`} role="dialog" aria-modal="true" aria-label={t('intro.theme')}>
      <ChurchReveal ref={video} reduced={reduced} />
      <BlessingReveal />
      <CoupleReveal />
      <InvitationReveal />

      {/* Scene 01 — darkness, golden light; doubles as the start gate */}
      <div className="scene glow" aria-hidden="true">
        <span className="glow__halo" />
        <span className="glow__point" />
      </div>
      {!reduced && (
        <div className="gate__ui">
          <p className="gate__mono" aria-hidden="true">V <span>&amp;</span> R</p>
          <p className="gate__theme">{t('intro.theme')}</p>
          <button type="button" className="btn btn--solid btn--gold gate__begin" onClick={begin}>
            <Play size={16} aria-hidden="true" /> {t('intro.begin')}
          </button>
          <p className="gate__hint">{t('intro.beginHint')}</p>
        </div>
      )}

      <div className="intro__controls">
        <MusicPlayer showVolume={false} />
        <LanguageSwitcher />
        {SHOW_SKIP_INTRO && (
          <button type="button" className="chip intro__skip" onClick={finish}>
            {t('intro.skip')} <SkipForward size={15} aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  )
}
