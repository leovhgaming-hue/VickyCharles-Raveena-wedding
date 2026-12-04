import { CREDIT } from '../../config/wedding'
import { useLanguage } from '../../hooks/useLanguage'

/** Instagram glyph (lucide no longer ships brand icons) */
export const InstagramIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
  </svg>
)

/** Round icon button linking to the photographer's Instagram */
export const InstagramLink = ({ className = '' }: { className?: string }) => {
  const { t } = useLanguage()
  const label = t('credit.instagram', { name: CREDIT.name })
  return (
    <a className={`icon-btn ${className}`} href={CREDIT.instagram} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
      <InstagramIcon />
    </a>
  )
}
