import { useState } from 'react'
import { Music2, Pause, VolumeX } from 'lucide-react'
import { useAudio } from '../../hooks/useAudio'
import { useLanguage } from '../../hooks/useLanguage'

export const MusicPlayer = ({ className = '', showVolume = true }: { className?: string; showVolume?: boolean }) => {
  const { availability, playing, toggle, volume, setVolume } = useAudio()
  const { t } = useLanguage()
  const [note, setNote] = useState(false)
  const unavailable = availability !== 'available'

  const onClick = () => {
    if (unavailable) { setNote(true); window.setTimeout(() => setNote(false), 2600); return }
    toggle()
  }

  return (
    <div className={`music ${playing ? 'is-playing' : ''} ${className}`}>
      <button
        type="button"
        className="icon-btn music__btn"
        onClick={onClick}
        aria-pressed={playing}
        aria-disabled={unavailable}
        aria-label={unavailable ? t('music.unavailable') : playing ? t('music.pause') : t('music.play')}
        title={unavailable ? t('music.unavailable') : playing ? t('music.pause') : t('music.play')}
      >
        {unavailable ? <VolumeX size={18} aria-hidden="true" /> : playing ? <Pause size={18} aria-hidden="true" /> : <Music2 size={18} aria-hidden="true" />}
        {playing && <span className="music__bars" aria-hidden="true"><i /><i /><i /></span>}
      </button>
      {showVolume && !unavailable && playing && (
        <label className="music__volume">
          <span className="sr-only">{t('music.volume')}</span>
          <input type="range" min={0} max={1} step={0.05} value={volume} onChange={e => setVolume(Number(e.target.value))} />
        </label>
      )}
      <span className={`music__note ${note ? 'is-visible' : ''}`} role="status" aria-live="polite">{note ? t('music.unavailable') : ''}</span>
    </div>
  )
}
