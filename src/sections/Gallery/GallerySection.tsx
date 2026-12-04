import { GalleryGrid } from '../../components/Gallery/GalleryGrid'
import { SectionHeading } from '../../components/SectionHeading/SectionHeading'
import { GALLERY } from '../../assets/assetConfig'
import { useLanguage } from '../../hooks/useLanguage'

export const GallerySection = () => {
  const { t } = useLanguage()
  return (
    <section id="gallery" className="section section--ivory gallery" aria-labelledby="gallery-title">
      <div className="container">
        <SectionHeading id="gallery-title" eyebrow={t('gallery.eyebrow')} title={t('gallery.title')} />
        <GalleryGrid items={GALLERY} />
      </div>
    </section>
  )
}
