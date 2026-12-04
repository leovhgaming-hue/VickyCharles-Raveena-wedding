import { useEffect, useRef } from 'react'
import { EventCard } from '../../components/EventCard/EventCard'
import { Picture } from '../../components/Picture/Picture'
import { SECTION_IMAGES } from '../../assets/assetConfig'
import { eventReveal } from '../../animations/eventReveals'

/** Wedding ceremony — a couple photograph in an arched frame (the church video appears only in the opening). */
export const Wedding = () => {
  const root = useRef<HTMLElement>(null)
  useEffect(() => (root.current ? eventReveal(root.current, 'left') : undefined), [])
  return (
    <section id="ceremony" ref={root} className="section section--dark event event--ceremony" aria-label="Ceremony">
      <div className="container event__grid">
        <div className="event__media event__media--church">
          <Picture asset={SECTION_IMAGES.ceremony} sizes="(min-width: 900px) 30vw, 78vw" imgClassName="fill" />
        </div>
        <EventCard id="ceremony" tone="light" />
      </div>
    </section>
  )
}
