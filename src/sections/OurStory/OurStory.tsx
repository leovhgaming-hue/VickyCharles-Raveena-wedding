import { Picture } from '../../components/Picture/Picture'
import { Ornament } from '../../components/Ornament/Ornament'
import { SECTION_IMAGES } from '../../assets/assetConfig'
import { useLanguage } from '../../hooks/useLanguage'

/**
 * Couple section. No story text was supplied, so no milestones are invented:
 * the section carries the theme, the tagline and three real photographs.
 */
export const OurStory = () => {
  const { t } = useLanguage()
  const [a, b, c] = SECTION_IMAGES.story
  return (
    <section id="story" className="section section--dark story" aria-labelledby="story-title">
      <div className="container story__grid">
        <div className="story__copy">
          <p className="eyebrow-script eyebrow-script--light" data-reveal>{t('story.eyebrow')}</p>
          <p className="story__theme" data-reveal>{t('story.theme')}</p>
          <h2 id="story-title" className="story__tagline" data-reveal>{t('story.tagline')}</h2>
          <Ornament tone="light" />
        </div>
        <div className="story__collage">
          <div className="story__img story__img--a" data-reveal><Picture asset={a} sizes="(min-width: 900px) 24vw, 46vw" imgClassName="fill" /></div>
          <div className="story__img story__img--b" data-reveal><Picture asset={b} sizes="(min-width: 900px) 26vw, 60vw" imgClassName="fill" /></div>
          <div className="story__img story__img--c" data-reveal><Picture asset={c} sizes="(min-width: 900px) 20vw, 40vw" imgClassName="fill" /></div>
        </div>
      </div>
    </section>
  )
}
