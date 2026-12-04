import { useEffect, useRef } from 'react'
import { EventCard } from '../../components/EventCard/EventCard'
import { Picture } from '../../components/Picture/Picture'
import { SECTION_IMAGES } from '../../assets/assetConfig'
import { eventReveal } from '../../animations/eventReveals'

export const Reception = () => {
  const root = useRef<HTMLElement>(null)
  useEffect(() => (root.current ? eventReveal(root.current, 'right') : undefined), [])
  return (
    <section id="reception" ref={root} className="section section--sage event event--reception" aria-label="Reception">
      <div className="container event__grid event__grid--reverse">
        <div className="event__media event__media--photo">
          <Picture asset={SECTION_IMAGES.reception} sizes="(min-width: 900px) 46vw, 92vw" imgClassName="fill" />
        </div>
        <EventCard id="reception" tone="dark" />
      </div>
    </section>
  )
}
