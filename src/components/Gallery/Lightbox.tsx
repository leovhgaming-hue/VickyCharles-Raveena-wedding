import { useCallback, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { USE_AVIF, srcSet, imgSrc, type ImageAsset } from '../../assets/assetConfig'
import { useLanguage } from '../../hooks/useLanguage'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { lightboxClose, lightboxOpen, lightboxSlide } from '../../animations/galleryInteractions'

type Props = { items: ImageAsset[]; index: number; onIndex: (i: number) => void; onClose: () => void }

export const Lightbox = ({ items, index, onIndex, onClose }: Props) => {
  const { t } = useLanguage()
  const reduced = useReducedMotion()
  const overlay = useRef<HTMLDivElement>(null)
  const media = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const dir = useRef<-1 | 0 | 1>(0)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const closing = useRef(false)
  const total = items.length
  const item = items[index]

  const go = useCallback((d: -1 | 1) => { dir.current = d; onIndex((index + d + total) % total) }, [index, total, onIndex])
  const close = useCallback(() => {
    if (closing.current || !overlay.current) return
    closing.current = true
    lightboxClose(overlay.current, reduced, onClose)
  }, [onClose, reduced])

  // open: lock scroll, focus, remember opener
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    document.body.classList.add('no-scroll')
    if (overlay.current) lightboxOpen(overlay.current, reduced)
    closeBtn.current?.focus()
    return () => { document.body.classList.remove('no-scroll'); opener?.focus() }
  }, [reduced])

  useEffect(() => { if (media.current) lightboxSlide(media.current, dir.current, reduced) }, [index, reduced])

  // keyboard: arrows, escape, simple focus trap
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === 'Tab' && overlay.current) {
        const f = overlay.current.querySelectorAll<HTMLElement>('button')
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, close])

  // preload neighbours
  useEffect(() => {
    for (const d of [1, -1]) {
      const n = items[(index + d + total) % total]
      if (n && !n.placeholder) { const i = new Image(); i.src = imgSrc(n, 1440) }
    }
  }, [index, items, total])

  const onTouchStart = (e: React.TouchEvent) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touch.current) return
    const dx = e.changedTouches[0].clientX - touch.current.x
    const dy = e.changedTouches[0].clientY - touch.current.y
    touch.current = null
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) go(dx < 0 ? 1 : -1)
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.5) close()
  }

  return (
    <div ref={overlay} className="lightbox" role="dialog" aria-modal="true" aria-label={t('gallery.title')}
      onClick={e => { if (e.target === e.currentTarget) close() }} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <button ref={closeBtn} type="button" className="icon-btn lightbox__close" onClick={close} aria-label={t('gallery.close')}><X size={22} aria-hidden="true" /></button>
      <button type="button" className="icon-btn lightbox__nav lightbox__nav--prev" onClick={() => go(-1)} aria-label={t('gallery.prev')}><ChevronLeft size={26} aria-hidden="true" /></button>
      <div className="lightbox__media" ref={media} onClick={e => { if (e.target === e.currentTarget) close() }}>
        {item.placeholder ? (
          <div className="pic--placeholder lightbox__placeholder"><span>{t('gallery.placeholder')}</span></div>
        ) : (
          <picture>
            {USE_AVIF && <source type="image/avif" srcSet={srcSet(item, 'avif')} sizes="100vw" />}
            <source type="image/webp" srcSet={srcSet(item, 'webp')} sizes="100vw" />
            <img key={item.id} src={imgSrc(item, 1440)} alt={t(`alt.${item.altKey}`)} decoding="async" />
          </picture>
        )}
      </div>
      <button type="button" className="icon-btn lightbox__nav lightbox__nav--next" onClick={() => go(1)} aria-label={t('gallery.next')}><ChevronRight size={26} aria-hidden="true" /></button>
      <p className="lightbox__counter" aria-live="polite">{t('gallery.counter', { n: index + 1, total })}</p>
    </div>
  )
}
