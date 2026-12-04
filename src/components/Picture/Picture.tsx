import type { CSSProperties, SyntheticEvent } from 'react'
import { USE_AVIF, imgSrc, lqip, srcSet, type ImageAsset } from '../../assets/assetConfig'
import { useLanguage } from '../../hooks/useLanguage'

/** CSS variables resolve url() against the stylesheet, not the page — make the path absolute */
const absUrl = (path: string) => new URL(path, document.baseURI).href

/** Images fade in over the blurred preview once decoded, instead of popping in line by line */
const markLoaded = (e: SyntheticEvent<HTMLImageElement>) => e.currentTarget.classList.add('is-loaded')
const markIfCached = (el: HTMLImageElement | null) => { if (el?.complete && el.naturalWidth) el.classList.add('is-loaded') }

type Props = {
  asset: ImageAsset
  sizes: string
  className?: string
  imgClassName?: string
  eager?: boolean
  alt?: string
  style?: CSSProperties
}

/** Responsive AVIF/WebP picture with a blurred preview behind it. */
export const Picture = ({ asset, sizes, className = '', imgClassName = '', eager, alt, style }: Props) => {
  const { t } = useLanguage()
  if (asset.placeholder) return <Placeholder className={className} ratio={asset.ratio} />
  const fallbackW = asset.widths.includes(960) ? 960 : asset.widths[0]
  return (
    <picture className={`pic ${className}`} style={{ backgroundImage: `url(${lqip(asset)})`, ...style }}>
      {USE_AVIF && <source type="image/avif" srcSet={srcSet(asset, 'avif')} sizes={sizes} />}
      <source type="image/webp" srcSet={srcSet(asset, 'webp')} sizes={sizes} />
      <img
        ref={markIfCached}
        onLoad={markLoaded}
        className={imgClassName}
        src={imgSrc(asset, fallbackW)}
        alt={alt ?? t(`alt.${asset.altKey}`)}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : 'auto'}
        style={{ objectPosition: asset.focus }}
      />
    </picture>
  )
}

/** Art-directed picture: different photograph on mobile vs desktop. */
export const ArtPicture = ({ mobile, desktop, className = '', imgClassName = '', eager, breakpoint = 900 }: {
  mobile: ImageAsset; desktop: ImageAsset; className?: string; imgClassName?: string; eager?: boolean; breakpoint?: number
}) => {
  const { t } = useLanguage()
  const mq = `(min-width: ${breakpoint}px)`
  return (
    <picture className={`pic pic--art ${className}`}
      style={{ ['--lqip-m' as string]: `url(${absUrl(lqip(mobile))})`, ['--lqip-d' as string]: `url(${absUrl(lqip(desktop))})` }}>
      {USE_AVIF && <source media={mq} type="image/avif" srcSet={srcSet(desktop, 'avif')} sizes="100vw" />}
      <source media={mq} type="image/webp" srcSet={srcSet(desktop, 'webp')} sizes="100vw" />
      {USE_AVIF && <source type="image/avif" srcSet={srcSet(mobile, 'avif')} sizes="100vw" />}
      <source type="image/webp" srcSet={srcSet(mobile, 'webp')} sizes="100vw" />
      <img
        ref={markIfCached}
        onLoad={markLoaded}
        className={`${imgClassName} art-img`}
        src={imgSrc(mobile, 960)}
        alt={t(`alt.${mobile.altKey}`)}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : 'auto'}
        style={{ ['--focus-m' as string]: mobile.focus, ['--focus-d' as string]: desktop.focus }}
      />
    </picture>
  )
}

export const Placeholder = ({ className = '', ratio }: { className?: string; ratio: number }) => {
  const { t } = useLanguage()
  return (
    <div className={`pic pic--placeholder ${className}`} style={{ aspectRatio: String(ratio) }} role="img" aria-label={t('alt.placeholder')}>
      <span>{t('gallery.placeholder')}</span>
    </div>
  )
}
