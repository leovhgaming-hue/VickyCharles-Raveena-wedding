import { useMemo, useState } from 'react'
import { Check, Copy, Minus, Plus, Send, AlertCircle } from 'lucide-react'
import { WHATSAPP_RSVP_NUMBER, isWhatsAppConfigured } from '../../config/wedding'
import { useLanguage } from '../../hooks/useLanguage'
import { copyText } from '../../utils/clipboard'

type Status = 'attend' | 'decline' | ''
type Errors = Partial<Record<'name' | 'attendees' | 'status', string>>
const MAX = 20

export const buildRsvpMessage = (t: (k: string) => string, name: string, attendees: number, status: Exclude<Status, ''>) =>
  [
    t(status === 'attend' ? 'rsvp.msgAttend' : 'rsvp.msgDecline'),
    '',
    `${t('rsvp.msgName')}: ${name}`,
    '',
    `${t('rsvp.msgAttendees')}: ${status === 'attend' ? attendees : 0}`,
    '',
    `${t('rsvp.msgStatus')}: ${t(status === 'attend' ? 'rsvp.attend' : 'rsvp.decline')}`,
  ].join('\n')

export const whatsappUrl = (message: string) => `https://wa.me/${WHATSAPP_RSVP_NUMBER}?text=${encodeURIComponent(message)}`

export const RSVPForm = () => {
  const { t } = useLanguage()
  const [name, setName] = useState('')
  const [attendees, setAttendees] = useState('1')
  const [status, setStatus] = useState<Status>('')
  const [errors, setErrors] = useState<Errors>({})
  const [result, setResult] = useState<null | { kind: 'sent' | 'unconfigured'; message: string; url?: string }>(null)
  const [copyState, setCopyState] = useState<'idle' | 'ok' | 'fail'>('idle')
  const configured = useMemo(isWhatsAppConfigured, [])

  const validate = (): Errors => {
    const e: Errors = {}
    if (name.trim().length < 2) e.name = t('rsvp.errName')
    const n = Number(attendees)
    if (status !== 'decline' && (!Number.isInteger(n) || n < 1 || n > MAX)) e.attendees = t('rsvp.errAttendees')
    if (!status) e.status = t('rsvp.errStatus')
    return e
  }

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    setCopyState('idle')
    if (Object.keys(e).length) {
      const first = e.name ? 'rsvp-name' : e.attendees ? 'rsvp-attendees' : 'rsvp-attend'
      document.getElementById(first)?.focus()
      return
    }
    const message = buildRsvpMessage(t, name.trim().replace(/\s+/g, ' '), Number(attendees), status as 'attend' | 'decline')
    if (!configured) { setResult({ kind: 'unconfigured', message }); return }
    const url = whatsappUrl(message)
    window.open(url, '_blank', 'noopener')
    setResult({ kind: 'sent', message, url })
  }

  const step = (d: number) => setAttendees(a => String(Math.min(MAX, Math.max(1, (Number(a) || 1) + d))))
  const onCopy = async () => setCopyState((await copyText(result?.message ?? '')) ? 'ok' : 'fail')

  return (
    <form className="rsvp-form" onSubmit={onSubmit} noValidate>
      <div className={`field ${errors.name ? 'has-error' : ''}`}>
        <label htmlFor="rsvp-name">{t('rsvp.name')}</label>
        <input id="rsvp-name" type="text" autoComplete="name" maxLength={80} placeholder={t('rsvp.namePlaceholder')}
          value={name} onChange={e => setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'rsvp-name-err' : undefined} />
        {errors.name && <p id="rsvp-name-err" className="field__error">{errors.name}</p>}
      </div>

      <fieldset className={`field ${errors.status ? 'has-error' : ''}`} aria-describedby={errors.status ? 'rsvp-status-err' : undefined}>
        <legend>{t('rsvp.status')}</legend>
        <div className="choice-row">
          {(['attend', 'decline'] as const).map(s => (
            <label key={s} className={`choice ${status === s ? 'is-checked' : ''}`}>
              <input id={`rsvp-${s}`} type="radio" name="status" value={s} checked={status === s} onChange={() => setStatus(s)} />
              <span className="choice__dot" aria-hidden="true" />
              {t(`rsvp.${s}`)}
            </label>
          ))}
        </div>
        {errors.status && <p id="rsvp-status-err" className="field__error">{errors.status}</p>}
      </fieldset>

      {status !== 'decline' && (
        <div className={`field ${errors.attendees ? 'has-error' : ''}`}>
          <label htmlFor="rsvp-attendees">{t('rsvp.attendees')}</label>
          <div className="stepper">
            <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label="−1"><Minus size={16} aria-hidden="true" /></button>
            <input id="rsvp-attendees" type="number" inputMode="numeric" min={1} max={MAX} value={attendees}
              onChange={e => setAttendees(e.target.value.replace(/[^\d]/g, '').slice(0, 2))} aria-invalid={!!errors.attendees}
              aria-describedby={errors.attendees ? 'rsvp-att-err' : undefined} />
            <button type="button" className="icon-btn" onClick={() => step(1)} aria-label="+1"><Plus size={16} aria-hidden="true" /></button>
          </div>
          {errors.attendees && <p id="rsvp-att-err" className="field__error">{errors.attendees}</p>}
        </div>
      )}

      <button type="submit" className="btn btn--solid btn--dark btn--wide">
        <Send size={16} aria-hidden="true" /> {t('rsvp.submit')}
      </button>

      <div aria-live="polite" className="rsvp-form__status">
        {result?.kind === 'sent' && (
          <div className="notice notice--ok">
            <Check size={18} aria-hidden="true" />
            <p>{t('rsvp.success')} <a href={result.url} target="_blank" rel="noopener noreferrer">{t('rsvp.retry')}</a></p>
          </div>
        )}
        {result?.kind === 'unconfigured' && (
          <div className="notice notice--warn">
            <AlertCircle size={18} aria-hidden="true" />
            <div>
              <p>{t('rsvp.notConfigured')}</p>
              <pre className="notice__message">{result.message}</pre>
              <button type="button" className="btn btn--ghost btn--dark" onClick={onCopy}>
                {copyState === 'ok' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                {copyState === 'ok' ? t('rsvp.copied') : t('rsvp.copy')}
              </button>
              {copyState === 'fail' && <p className="field__error">{t('rsvp.copyFailed')}</p>}
            </div>
          </div>
        )}
      </div>
    </form>
  )
}
