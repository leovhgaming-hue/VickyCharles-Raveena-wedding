import { useEffect, useState } from 'react'

export type CountdownState =
  | { phase: 'counting'; days: number; hours: number; minutes: number; seconds: number }
  | { phase: 'today' }
  | { phase: 'past' }

const DAY = 86_400_000

/**
 * Live countdown to an absolute instant (ISO string with offset, e.g. +05:30).
 * Computed from the real clock every tick — no hardcoded values.
 * `dayEndIso` marks the end of the wedding day; between target and dayEnd we show "today".
 */
export const computeCountdown = (targetMs: number, dayEndMs: number, now = Date.now()): CountdownState => {
  const diff = targetMs - now
  if (diff <= 0) return now < dayEndMs ? { phase: 'today' } : { phase: 'past' }
  return {
    phase: 'counting',
    days: Math.floor(diff / DAY),
    hours: Math.floor((diff % DAY) / 3_600_000),
    minutes: Math.floor((diff % 3_600_000) / 60_000),
    seconds: Math.floor((diff % 60_000) / 1000),
  }
}

export const useCountdown = (targetIso: string, dayEndIso: string): CountdownState => {
  const target = Date.parse(targetIso)
  const dayEnd = Date.parse(dayEndIso)
  const [state, setState] = useState(() => computeCountdown(target, dayEnd))

  useEffect(() => {
    let timer: number
    const tick = () => {
      setState(computeCountdown(target, dayEnd))
      // re-align to the next whole second so the display never drifts or skips
      timer = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 5)
    }
    tick()
    return () => window.clearTimeout(timer)
  }, [target, dayEnd])

  return state
}
