import { ArtPicture } from '../../components/Picture/Picture'
import { Ornament } from '../../components/Ornament/Ornament'
import { SECTION_IMAGES } from '../../assets/assetConfig'
import { COUPLE } from '../../config/wedding'
import { useLanguage } from '../../hooks/useLanguage'

/** Scene 04 — dissolve to an actual pre-wedding photograph, names revealed. */
export const CoupleReveal = () => {
  const { t } = useLanguage()
  const { mobile, desktop } = SECTION_IMAGES.introCouple
  return (
    <div className="scene couple">
      <ArtPicture mobile={mobile} desktop={desktop} className="couple__pic" imgClassName="couple__img" eager />
      <div className="couple__shade" aria-hidden="true" />
      <div className="couple__text">
        <h2 className="couple__names">
          <span className="couple__groom">{COUPLE.groom}</span>
          <span className="couple__amp" aria-label="and">&amp;</span>
          <span className="couple__bride">{COUPLE.bride}</span>
        </h2>
        <Ornament tone="light" />
        <p className="couple__sub">{t('intro.gettingMarried')}</p>
      </div>
    </div>
  )
}
