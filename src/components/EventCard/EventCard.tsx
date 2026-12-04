import { useEffect, useRef, useState } from 'react'
import { CalendarPlus, Clock, MapPin, Navigation, CalendarDays } from 'lucide-react'
import { EVENTS, mapsDirectionsUrl, mapsSearchUrl, type EventId } from '../../config/wedding'
import { useLanguage } from '../../hooks/useLanguage'
import { downloadIcs, googleCalendarUrl } from '../../utils/calendar'

export const AddToCalendar = ({ id, tone = 'dark' }: { id: EventId; tone?: 'dark' | 'light' }) => {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const title = t(id === 'ceremony' ? 'calendar.ceremonyTitle' : 'calendar.receptionTitle')

  useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey) }
  }, [open])

  return (
    <div className="cal" ref={wrap}>
      <button type="button" className={`btn btn--ghost btn--${tone}`} aria-expanded={open} aria-haspopup="menu" onClick={() => setOpen(o => !o)}>
        <CalendarPlus size={16} aria-hidden="true" /> {t('calendar.add')}
      </button>
      {open && (
        <div className="cal__menu" role="menu">
          <a role="menuitem" href={googleCalendarUrl(id, title)} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>{t('calendar.google')}</a>
          <button role="menuitem" type="button" onClick={() => { downloadIcs(id, title); setOpen(false) }}>{t('calendar.ics')}</button>
        </div>
      )}
    </div>
  )
}

export const EventCard = ({ id, tone = 'dark' }: { id: EventId; tone?: 'dark' | 'light' }) => {
  const { t } = useLanguage()
  const e = EVENTS[id]
  const k = (s: string) => t(`${id}.${s}`)
  return (
    <article className={`event-card event-card--${tone}`} aria-labelledby={`${id}-title`}>
      <p className="event-card__eyebrow">{k('eyebrow')}</p>
      <h3 id={`${id}-title`} className="event-card__title">{k('title')}</h3>
      <div className="event-card__rule" aria-hidden="true" />
      <dl className="event-card__details">
        <div className="event-card__row"><dt><CalendarDays size={16} aria-hidden="true" /><span className="sr-only">{t('event.date')}</span></dt><dd>{k('date')}</dd></div>
        <div className="event-card__row"><dt><Clock size={16} aria-hidden="true" /><span className="sr-only">{t('event.time')}</span></dt><dd>{k('time')}</dd></div>
        <div className="event-card__row"><dt><MapPin size={16} aria-hidden="true" /><span className="sr-only">{t('event.venue')}</span></dt>
          <dd><strong lang="en">{k('venue')}</strong><br />{k('locality')}</dd></div>
      </dl>
      <div className="event-card__actions">
        <a className={`btn btn--solid btn--${tone}`} href={mapsDirectionsUrl(e)} target="_blank" rel="noopener noreferrer">
          <Navigation size={16} aria-hidden="true" /> {t('event.directions')}
        </a>
        <AddToCalendar id={id} tone={tone} />
      </div>
      {!e.mapsPinConfirmed && (
        <p className="event-card__note"><a href={mapsSearchUrl(e)} target="_blank" rel="noopener noreferrer">{t('event.maps')}</a> · {t('event.pinNote')}</p>
      )}
    </article>
  )
}
