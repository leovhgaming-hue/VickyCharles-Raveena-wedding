import { PORTRAITS } from '../../assets/assetConfig'
import { COUPLE } from '../../config/wedding'
import { useLanguage } from '../../hooks/useLanguage'
import { PortraitSection } from '../Groom/PortraitSection'

export const Bride = () => {
  const { t } = useLanguage()
  return <PortraitSection id="bride" role={t('couple.bride')} name={COUPLE.bride} asset={PORTRAITS.bride} side="right" tone="cream" />
}
