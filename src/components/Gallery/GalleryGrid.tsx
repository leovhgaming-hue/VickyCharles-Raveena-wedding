import { useEffect, useRef, useState } from 'react'
import { Expand } from 'lucide-react'
import type { ImageAsset } from '../../assets/assetConfig'
import { useLanguage } from '../../hooks/useLanguage'
import { Picture } from '../Picture/Picture'
import { Lightbox } from './Lightbox'
import { galleryReveal } from '../../animations/galleryInteractions'

export const GalleryGrid = ({ items }: { items: ImageAsset[] }) => {
  const { t } = useLanguage()
  const [active, setActive] = useState<number | null>(null)
  const grid = useRef<HTMLUListElement>(null)

  useEffect(() => (grid.current ? galleryReveal(grid.current) : undefined), [])

  return (
    <>
      <ul className="gallery__grid" ref={grid}>
        {items.map((a, i) => (
          <li key={`${a.id}-${i}`} className={`gallery__tile gallery__tile--${a.orientation}`}>
            <button type="button" className="gallery__btn" onClick={() => setActive(i)} aria-label={t('gallery.open', { n: i + 1, total: items.length })}>
              <Picture asset={a} sizes="(min-width: 1200px) 30vw, (min-width: 700px) 45vw, 50vw" style={{ aspectRatio: String(a.ratio) }} />
              <span className="gallery__zoom" aria-hidden="true"><Expand size={18} /></span>
            </button>
          </li>
        ))}
      </ul>
      {active !== null && <Lightbox items={items} index={active} onIndex={setActive} onClose={() => setActive(null)} />}
    </>
  )
}
