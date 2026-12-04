import { Picture } from '../../components/Picture/Picture'
import { Ornament } from '../../components/Ornament/Ornament'
import { SECTION_IMAGES } from '../../assets/assetConfig'
import { useLanguage } from '../../hooks/useLanguage'

export const Invitation = () => {
  const { t } = useLanguage()
  return (
    <section id="invitation" className="section section--ivory invitation" aria-labelledby="invitation-title">
      <div className="container invitation__grid">
        <div className="invitation__copy">
          <p className="eyebrow-script" data-reveal>{t('invitation.eyebrow')}</p>
          <h2 id="invitation-title" className="display-2" data-reveal>{t('invitation.title')}</h2>
          <Ornament />
          <p className="invitation__body lead" data-reveal>{t('invitation.body')}</p>
        </div>
        <div className="invitation__photo" data-reveal>
          <div className="frame frame--arch">
            <Picture asset={SECTION_IMAGES.invitation} sizes="(min-width: 900px) 34vw, 80vw" imgClassName="fill" />
          </div>
        </div>
      </div>
    </section>
  )
}
