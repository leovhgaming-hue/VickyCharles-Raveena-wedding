import { COUPLE } from '../../config/wedding'
import { useLanguage } from '../../hooks/useLanguage'

/** Scene 05 — ivory and gold Save the Date card. The site opens automatically afterwards. */
export const InvitationReveal = () => {
  const { t } = useLanguage()
  const parts = t('intro.date').split(' ')
  return (
    <div className="scene invite">
      <div className="invite__inner">
        <p className="invite__save">{t('intro.saveTheDate')}</p>
        <span className="invite__line" aria-hidden="true" />
        <p className="invite__date" aria-label={t('intro.date')}>
          {parts.map((p, i) => <span key={i} className={`invite__date-part invite__date-part--${i}`}>{p}</span>)}
        </p>
        <span className="invite__line" aria-hidden="true" />
        <p className="invite__names">{COUPLE.groom} <span>&amp;</span> {COUPLE.bride}</p>
      </div>
    </div>
  )
}
