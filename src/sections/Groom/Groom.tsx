import { PORTRAITS } from '../../assets/assetConfig'
import { COUPLE } from '../../config/wedding'
import { useLanguage } from '../../hooks/useLanguage'
import { PortraitSection } from './PortraitSection'

export const Groom = () => {
  const { t } = useLanguage()
  return <PortraitSection id="groom" role={t('couple.groom')} name={COUPLE.groom} asset={PORTRAITS.groom} side="left" tone="ivory" />
}
