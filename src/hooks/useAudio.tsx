import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import gsap from 'gsap'
import { MUSIC } from '../assets/assetConfig'

/**
 * One <audio> element for the whole site, owned by this provider, so playback
 * never restarts when sections change. Playback only ever starts from a user
 * gesture (button click). Volume fades are skipped on iOS, where volume is read-only.
 */
type Availability = 'checking' | 'available' | 'unavailable'
type Ctx = {
  availability: Availability
  playing: boolean
  volume: number
  play: () => void
  pause: () => void
  toggle: () => void
  setVolume: (v: number) => void
}

const AudioContext = createContext<Ctx | null>(null)

export const AudioProvider = ({ children }: { children: ReactNode }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const fade = useRef({ v: 0 })
  const tween = useRef<gsap.core.Tween | null>(null)
  const [availability, setAvailability] = useState<Availability>('checking')
  const [playing, setPlaying] = useState(false)
  const [volume, setVolumeState] = useState(MUSIC.volume)
  const volumeRef = useRef(volume)

  useEffect(() => {
    let cancelled = false
    // HEAD request avoids downloading the track just to check it exists.
    // Content-type check matters: dev servers answer missing files with index.html.
    fetch(MUSIC.src, { method: 'HEAD' })
      .then(r => {
        if (cancelled) return
        const type = r.headers.get('content-type') ?? ''
        if (r.ok && (type.startsWith('audio') || type === 'application/octet-stream')) {
          const a = new Audio()
          a.src = MUSIC.src
          a.loop = true
          a.preload = 'auto'
          a.addEventListener('play', () => setPlaying(true))
          a.addEventListener('pause', () => setPlaying(false))
          a.addEventListener('error', () => { setAvailability('unavailable'); setPlaying(false) })
          audioRef.current = a
          setAvailability('available')
        } else setAvailability('unavailable')
      })
      .catch(() => !cancelled && setAvailability('unavailable'))
    return () => {
      cancelled = true
      tween.current?.kill()
      audioRef.current?.pause()
      audioRef.current = null
    }
  }, [])

  const fadeTo = useCallback((target: number, duration: number, onDone?: () => void) => {
    const a = audioRef.current
    if (!a) return
    tween.current?.kill()
    tween.current = gsap.to(fade.current, {
      v: target, duration, ease: 'sine.inOut',
      onUpdate: () => { try { a.volume = Math.max(0, Math.min(1, fade.current.v)) } catch { /* iOS */ } },
      onComplete: onDone,
    })
  }, [])

  const play = useCallback(() => {
    const a = audioRef.current
    if (!a) return
    fade.current.v = 0
    try { a.volume = 0 } catch { /* iOS */ }
    // play() must be called synchronously inside the click handler for mobile browsers
    a.play().then(() => fadeTo(volumeRef.current, 2.4)).catch(() => setPlaying(false))
  }, [fadeTo])

  const pause = useCallback(() => {
    const a = audioRef.current
    if (!a || a.paused) return
    fadeTo(0, 0.9, () => a.pause())
  }, [fadeTo])

  const toggle = useCallback(() => (audioRef.current && !audioRef.current.paused ? pause() : play()), [pause, play])

  const setVolume = useCallback((v: number) => {
    volumeRef.current = v
    setVolumeState(v)
    const a = audioRef.current
    if (a && !a.paused) { tween.current?.kill(); fade.current.v = v; try { a.volume = v } catch { /* iOS */ } }
  }, [])

  // Pause when the tab is hidden, resume when it returns (only if it was playing)
  useEffect(() => {
    let wasPlaying = false
    const onVis = () => {
      const a = audioRef.current
      if (!a) return
      if (document.hidden) { wasPlaying = !a.paused; if (wasPlaying) a.pause() }
      else if (wasPlaying) a.play().catch(() => {})
    }
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  const value = useMemo(() => ({ availability, playing, volume, play, pause, toggle, setVolume }), [availability, playing, volume, play, pause, toggle, setVolume])
  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>
}

export const useAudio = () => {
  const ctx = useContext(AudioContext)
  if (!ctx) throw new Error('useAudio must be used inside AudioProvider')
  return ctx
}
