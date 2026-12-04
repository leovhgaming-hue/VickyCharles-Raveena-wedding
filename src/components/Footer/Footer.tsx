import { useLanguage } from '../../hooks/useLanguage'
import { COUPLE, CREDIT } from '../../config/wedding'
import { InstagramIcon } from '../Instagram/InstagramLink'

export const Footer = () => {
  const { t } = useLanguage()
  return (
    <footer className="footer">
      <p className="footer__mono" aria-hidden="true">V <span>&amp;</span> R</p>
      <p className="footer__names">{COUPLE.groom} &amp; {COUPLE.bride}</p>
      <p className="footer__note">{t('footer.note')} · {t('hero.date')}</p>
      <p className="footer__credit">
        {t('credit.poweredBy')}{' '}
        <a href={CREDIT.instagram} target="_blank" rel="noopener noreferrer" aria-label={t('credit.instagram', { name: CREDIT.name })}>
          <InstagramIcon size={16} /> <span lang="en">{CREDIT.name}</span>
        </a>
      </p>
    </footer>
  )
}
