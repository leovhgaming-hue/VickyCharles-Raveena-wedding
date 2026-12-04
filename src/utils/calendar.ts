import { EVENTS, type EventId } from '../config/wedding'

const toUtcStamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

export const googleCalendarUrl = (id: EventId, title: string) => {
  const e = EVENTS[id]
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${toUtcStamp(e.start)}/${toUtcStamp(e.end)}`,
    location: `${e.venue}, ${e.locality}`,
    ctz: 'Asia/Kolkata',
    details: `${e.venue}, ${e.locality}`,
  })
  return `https://calendar.google.com/calendar/render?${p.toString()}`
}

const escapeIcs = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\n/g, '\\n')

export const downloadIcs = (id: EventId, title: string) => {
  const e = EVENTS[id]
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//VickyCharles & Raveena//Wedding//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${id}-20270210@vickycharles-raveena`,
    `DTSTAMP:${toUtcStamp(new Date().toISOString())}`,
    `DTSTART:${toUtcStamp(e.start)}`,
    `DTEND:${toUtcStamp(e.end)}`,
    `SUMMARY:${escapeIcs(title)}`,
    `LOCATION:${escapeIcs(`${e.venue}, ${e.locality}`)}`,
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n')
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = `vickycharles-raveena-${id}.ics`
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}
