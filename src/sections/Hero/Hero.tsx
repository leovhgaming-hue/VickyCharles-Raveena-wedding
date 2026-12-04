import { useEffect, useRef } from 'react'
import { ChevronDown, MailOpen, Sparkles } from 'lucide-react'
import { ArtPicture } from '../../components/Picture/Picture'
import { Ornament } from '../../components/Ornament/Ornament'
import { scrollToId } from '../../components/Navbar/Navbar'
import { SECTION_IMAGES } from '../../assets/assetConfig'
import { COUPLE } from '../../config/wedding'
import { useLanguage } from '../../hooks/useLanguage'
import { playHeroIn } from '../../animations/heroAnimation'

export const Hero = ({ active }: { active: boolean }) => {
  const { t } = useLanguage()
  const root = useRef<HTMLElement>(null)
  const { mobile, desktop } = SECTION_IMAGES.hero

  // Entrance plays once the opening overlay has gone
  useEffect(() => (active && root.current ? playHeroIn(root.current) : undefined), [active])

  return (
    <section id="home" ref={root} tabIndex={-1} className="hero" aria-labelledby="hero-title">
      <div className="hero__media">
        <ArtPicture mobile={mobile} desktop={desktop} imgClassName="hero__img" eager />
        <div className="hero__shade" aria-hidden="true" />
      </div>
      <div className="hero__content">
        <div className="hero__top">
          <p className="hero__eyebrow">{t('hero.eyebrow')}</p>
          <h1 id="hero-title" className="hero__names">
            <span className="hero__name">{COUPLE.groom}</span>
            <span className="hero__amp" aria-label="and">&amp;</span>
            <span className="hero__name">{COUPLE.bride}</span>
          </h1>
        </div>
        <div className="hero__bottom">
        <Ornament tone="light" />
        <p className="hero__date">{t('hero.date')}</p>
        <p className="hero__tagline">{t('hero.tagline')}</p>
        <div className="hero__actions">
          <button type="button" className="btn btn--solid btn--gold" onClick={() => scrollToId('invitation')}>
            <MailOpen size={17} aria-hidden="true" /> {t('hero.open')}
          </button>
          <button type="button" className="btn btn--ghost btn--light" onClick={() => scrollToId('ceremony')}>
            <Sparkles size={17} aria-hidden="true" /> {t('hero.explore')}
          </button>
        </div>
        </div>
      </div>
      <button type="button" className="hero__scroll" onClick={() => scrollToId('invitation')} aria-label={t('hero.scroll')}>
        <span>{t('hero.scroll')}</span><ChevronDown size={18} aria-hidden="true" />
      </button>
    </section>
  )
}
