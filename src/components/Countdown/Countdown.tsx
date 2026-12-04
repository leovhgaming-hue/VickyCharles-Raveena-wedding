import { COUNTDOWN_TARGET } from '../../config/wedding'
import { useCountdown } from '../../hooks/useCountdown'
import { useLanguage } from '../../hooks/useLanguage'

// End of the wedding day in IST — after this the "past" message is shown.
const DAY_END = '2027-02-11T00:00:00+05:30'

export const Countdown = () => {
  const { t } = useLanguage()
  const state = useCountdown(COUNTDOWN_TARGET, DAY_END)

  if (state.phase !== 'counting') {
    return <p className="countdown__done" role="status">{t(state.phase === 'today' ? 'countdown.today' : 'countdown.past')}</p>
  }
  const units = [
    ['days', state.days],
    ['hours', state.hours],
    ['minutes', state.minutes],
    ['seconds', state.seconds],
  ] as const
  return (
    <div className="countdown__grid" role="timer" aria-live="off">
      {units.map(([k, v]) => (
        <div className="countdown__unit" key={k}>
          <span className="countdown__value">{String(v).padStart(2, '0')}</span>
          <span className="countdown__label">{t(`countdown.${k}`)}</span>
        </div>
      ))}
    </div>
  )
}
