import { useEffect, useRef } from 'react'
import { Countdown } from '../../components/Countdown/Countdown'
import { Picture } from '../../components/Picture/Picture'
import { Ornament } from '../../components/Ornament/Ornament'
import { SECTION_IMAGES } from '../../assets/assetConfig'
import { useLanguage } from '../../hooks/useLanguage'
import { countdownReveal } from '../../animations/eventReveals'

export const CountdownSection = () => {
  const { t } = useLanguage()
  const root = useRef<HTMLElement>(null)
  useEffect(() => (root.current ? countdownReveal(root.current) : undefined), [])
  return (
    <section id="countdown" ref={root} className="countdown" aria-labelledby="countdown-title">
      <div className="countdown__bg"><Picture asset={SECTION_IMAGES.countdown} sizes="100vw" imgClassName="fill" alt="" /></div>
      <div className="countdown__shade" aria-hidden="true" />
      <div className="container countdown__inner">
        <p className="eyebrow-script eyebrow-script--light">{t('countdown.eyebrow')}</p>
        <h2 id="countdown-title" className="display-2 display-2--light">{t('countdown.title')}</h2>
        <Ornament tone="light" />
        <Countdown />
        <p className="countdown__target">{t('countdown.target')}</p>
      </div>
    </section>
  )
}
