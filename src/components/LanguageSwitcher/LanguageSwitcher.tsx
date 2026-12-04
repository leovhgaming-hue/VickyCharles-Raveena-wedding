import { Languages } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'

export const LanguageSwitcher = ({ className = '' }: { className?: string }) => {
  const { t, toggle, lang } = useLanguage()
  return (
    <button type="button" className={`chip ${className}`} onClick={toggle} aria-label={t('lang.aria')} lang={lang === 'en' ? 'ta' : 'en'}>
      <Languages size={16} aria-hidden="true" />
      <span>{t('lang.switchTo')}</span>
    </button>
  )
}
