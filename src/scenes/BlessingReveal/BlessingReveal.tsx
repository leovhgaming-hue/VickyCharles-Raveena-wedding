import { Ornament } from '../../components/Ornament/Ornament'
import { useLanguage } from '../../hooks/useLanguage'

/** Scene 03 — "United in Love, Blessed by God", revealed word by word. */
export const BlessingReveal = () => {
  const { t } = useLanguage()
  const words = t('intro.blessing').split(' ')
  return (
    <div className="scene blessing">
      <Ornament tone="light" />
      <h2 className="blessing__text">
        {words.map((w, i) => <span className="blessing__word" key={i}>{w}{i < words.length - 1 ? ' ' : ''}</span>)}
      </h2>
      <p className="blessing__theme">{t('intro.theme')}</p>
    </div>
  )
}
