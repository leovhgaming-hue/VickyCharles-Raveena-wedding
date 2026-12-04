import { forwardRef, useState } from 'react'
import { CHURCH_VIDEO } from '../../assets/assetConfig'
import { useLanguage } from '../../hooks/useLanguage'

type Props = { className?: string; loop?: boolean; preload?: 'auto' | 'metadata' | 'none'; showVideo?: boolean }

/**
 * The actual St John the Baptist Church footage (portrait 480×854).
 * Rendered at its native aspect ratio; if the video can't load, the still frame is shown.
 */
export const ChurchVideo = forwardRef<HTMLVideoElement, Props>(({ className = '', loop = false, preload = 'auto', showVideo = true }, ref) => {
  const { t } = useLanguage()
  const [failed, setFailed] = useState(false)
  return (
    <div className={`church-video ${className}`} role="img" aria-label={t('alt.church')}>
      <picture>
        <source type="image/webp" srcSet={CHURCH_VIDEO.poster} />
        <img className="church-video__still" src={CHURCH_VIDEO.posterJpg} alt="" width={CHURCH_VIDEO.width} height={CHURCH_VIDEO.height} />
      </picture>
      {showVideo && !failed && (
        <video
          ref={ref}
          className="church-video__video"
          muted
          playsInline
          loop={loop}
          preload={preload}
          poster={CHURCH_VIDEO.poster}
          width={CHURCH_VIDEO.width}
          height={CHURCH_VIDEO.height}
          onError={() => setFailed(true)}
          aria-hidden="true"
        >
          <source src={CHURCH_VIDEO.mp4} type="video/mp4" onError={() => setFailed(true)} />
        </video>
      )}
    </div>
  )
})
ChurchVideo.displayName = 'ChurchVideo'
