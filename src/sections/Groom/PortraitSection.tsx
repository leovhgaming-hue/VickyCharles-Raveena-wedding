import { useEffect, useRef } from 'react'
import { Picture } from '../../components/Picture/Picture'
import { Ornament } from '../../components/Ornament/Ornament'
import type { ImageAsset } from '../../assets/assetConfig'
import { coupleReveal } from '../../animations/coupleReveal'

type Props = { id: string; role: string; name: string; asset: ImageAsset; side: 'left' | 'right'; tone: 'ivory' | 'cream' }

/** Editorial portrait: image + name. No invented biography — names and roles only. */
export const PortraitSection = ({ id, role, name, asset, side, tone }: Props) => {
  const root = useRef<HTMLElement>(null)
  useEffect(() => (root.current ? coupleReveal(root.current, side) : undefined), [side])
  const [first, ...rest] = name.split(' ')
  return (
    <section id={id} ref={root} className={`section section--${tone} portrait portrait--${side}`} aria-labelledby={`${id}-name`}>
      <div className="container portrait__grid">
        <div className="portrait__frame">
          <Picture asset={asset} sizes="(min-width: 900px) 40vw, 88vw" className="portrait__pic" imgClassName="portrait__img fill" />
        </div>
        <div className="portrait__text">
          <p className="portrait__role eyebrow-script">{role}</p>
          <h2 id={`${id}-name`} className="portrait__name">
            <span className="portrait__name-line">{first}</span>
            {rest.length > 0 && <span className="portrait__name-line portrait__name-line--initial">{rest.join(' ')}</span>}
          </h2>
          <Ornament />
        </div>
      </div>
    </section>
  )
}
