import { useState } from 'react'
import { ExternalLink, Map, MapPin, Navigation } from 'lucide-react'
import { SectionHeading } from '../../components/SectionHeading/SectionHeading'
import { EVENTS, mapsDirectionsUrl, mapsEmbedUrl, mapsSearchUrl, type EventId } from '../../config/wedding'
import { useLanguage } from '../../hooks/useLanguage'

const VenueCard = ({ id }: { id: EventId }) => {
  const { t } = useLanguage()
  const e = EVENTS[id]
  const [showMap, setShowMap] = useState(false)
  return (
    <article className="venue-card" data-reveal aria-labelledby={`venue-${id}`}>
      <p className="venue-card__label">{t(`venue.${id}`)} · {t(`${id}.time`)}</p>
      <h3 id={`venue-${id}`} className="venue-card__name" lang="en">{e.venue}</h3>
      <p className="venue-card__place"><MapPin size={15} aria-hidden="true" /> {t(`${id}.locality`)}</p>
      <div className="venue-card__actions">
        <a className="btn btn--solid btn--dark" href={mapsDirectionsUrl(e)} target="_blank" rel="noopener noreferrer">
          <Navigation size={16} aria-hidden="true" /> {t('event.directions')}
        </a>
        <a className="btn btn--ghost btn--dark" href={mapsSearchUrl(e)} target="_blank" rel="noopener noreferrer">
          <ExternalLink size={16} aria-hidden="true" /> {t('event.maps')}
        </a>
        <button type="button" className="btn btn--text" aria-expanded={showMap} aria-controls={`map-${id}`} onClick={() => setShowMap(s => !s)}>
          <Map size={16} aria-hidden="true" /> {showMap ? t('venue.hideMap') : t('venue.showMap')}
        </button>
      </div>
      {/* Map iframe is only requested when asked for — no third-party load by default */}
      <div id={`map-${id}`} className="venue-card__map" hidden={!showMap}>
        {showMap && <iframe title={t('venue.mapTitle', { venue: e.venue })} src={mapsEmbedUrl(e)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />}
      </div>
      {!e.mapsPinConfirmed && <p className="venue-card__note">{t('event.pinNote')}</p>}
    </article>
  )
}

export const Venue = () => {
  const { t } = useLanguage()
  return (
    <section id="venues" className="section section--cream venue" aria-labelledby="venue-title">
      <div className="container">
        <SectionHeading id="venue-title" eyebrow={t('venue.eyebrow')} title={t('venue.title')} />
        <div className="venue__grid">
          <VenueCard id="ceremony" />
          <VenueCard id="reception" />
        </div>
      </div>
    </section>
  )
}
