import { RSVPForm } from '../../components/RSVP/RSVPForm'
import { SectionHeading } from '../../components/SectionHeading/SectionHeading'
import { useLanguage } from '../../hooks/useLanguage'

export const RSVPSection = () => {
  const { t } = useLanguage()
  return (
    <section id="rsvp" className="section section--ivory rsvp" aria-labelledby="rsvp-title">
      <div className="container container--narrow">
        <SectionHeading id="rsvp-title" eyebrow={t('rsvp.eyebrow')} title={t('rsvp.title')} />
        <p className="rsvp__intro" data-reveal>{t('rsvp.intro')}</p>
        <div className="rsvp__card" data-reveal><RSVPForm /></div>
      </div>
    </section>
  )
}
