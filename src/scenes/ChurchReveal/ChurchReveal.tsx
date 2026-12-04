import { forwardRef } from 'react'
import { ChurchVideo } from '../../components/ChurchVideo/ChurchVideo'
import { CHURCH_VIDEO } from '../../assets/assetConfig'

/** Scene 02 — the real church footage in a contained portrait frame. */
export const ChurchReveal = forwardRef<HTMLVideoElement, { reduced: boolean }>(({ reduced }, ref) => (
  <div className="scene church" aria-hidden="false">
    <img className="church__backdrop" src={CHURCH_VIDEO.poster} alt="" aria-hidden="true" />
    <div className="church__frame">
      <div className="church__media">
        <ChurchVideo ref={ref} showVideo={!reduced} />
      </div>
      <div className="church__shade" aria-hidden="true" />
      <span className="church__frame-line" aria-hidden="true" />
    </div>
  </div>
))
ChurchReveal.displayName = 'ChurchReveal'
