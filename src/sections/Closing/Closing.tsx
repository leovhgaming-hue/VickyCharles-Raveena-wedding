import { useState } from 'react'
import { ArrowUp, Check, Share2 } from 'lucide-react'
import { ArtPicture } from '../../components/Picture/Picture'
import { Ornament } from '../../components/Ornament/Ornament'
import { SECTION_IMAGES } from '../../assets/assetConfig'
import { COUPLE, SITE_URL } from '../../config/wedding'
import { useLanguage } from '../../hooks/useLanguage'
import { copyText } from '../../utils/clipboard'

export const Closing = () => {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)
  const { mobile, desktop } = SECTION_IMAGES.closing

  const share = async () => {
    const text = t('closing.shareText')
    // WhatsApp first (the guests' main channel); copy the link as a quiet fallback
    const wa = `https://wa.me/?text=${encodeURIComponent(`${text}\n${SITE_URL}`)}`
    const win = window.open(wa, '_blank')
    if (win) win.opener = null
    else if (await copyText(SITE_URL)) { setCopied(true); setTimeout(() => setCopied(false), 2500) }
  }
  const top = () => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })

  return (
    <section id="closing" className="closing" aria-labelledby="closing-title">
      <div className="closing__media"><ArtPicture mobile={mobile} desktop={desktop} imgClassName="closing__img" /></div>
      <div className="closing__shade" aria-hidden="true" />
      <div className="closing__content">
        <p className="closing__message" data-reveal>{t('closing.message')}</p>
        <Ornament tone="light" />
        <h2 id="closing-title" className="closing__names" data-reveal>
          {COUPLE.groom} <span>&amp;</span> {COUPLE.bride}
        </h2>
        <p className="closing__date" data-reveal>{t('hero.date')}</p>
        <div className="closing__actions" data-reveal>
          <button type="button" className="btn btn--solid btn--gold" onClick={share}>
            {copied ? <Check size={17} aria-hidden="true" /> : <Share2 size={17} aria-hidden="true" />} {copied ? t('closing.linkCopied') : t('closing.share')}
          </button>
          <button type="button" className="btn btn--ghost btn--light" onClick={top}>
            <ArrowUp size={17} aria-hidden="true" /> {t('closing.top')}
          </button>
        </div>
      </div>
    </section>
  )
}
