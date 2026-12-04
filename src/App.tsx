import { useCallback, useEffect, useRef, useState } from 'react'
import { LanguageProvider, useLanguage } from './hooks/useLanguage'
import { AudioProvider } from './hooks/useAudio'
import { ScrollTrigger } from './animations/gsapSetup'
import { initScrollAnimations } from './animations/scrollAnimations'
import { OpeningScene } from './scenes/OpeningScene/OpeningScene'
import { Navbar } from './components/Navbar/Navbar'
import { Footer } from './components/Footer/Footer'
import { Hero } from './sections/Hero/Hero'
import { Invitation } from './sections/Invitation/Invitation'
import { Groom } from './sections/Groom/Groom'
import { Bride } from './sections/Bride/Bride'
import { OurStory } from './sections/OurStory/OurStory'
import { Wedding } from './sections/Wedding/Wedding'
import { Reception } from './sections/Reception/Reception'
import { CountdownSection } from './sections/Countdown/CountdownSection'
import { GallerySection } from './sections/Gallery/GallerySection'
import { Venue } from './sections/Venue/Venue'
import { RSVPSection } from './sections/RSVP/RSVPSection'
import { Closing } from './sections/Closing/Closing'

/** ?intro=0 (or a #section link) opens the site directly, e.g. for sharing a deep link to RSVP. */
const shouldShowIntro = () => {
  const p = new URLSearchParams(window.location.search)
  if (p.get('intro') === '0') return false
  if (window.location.hash && window.location.hash !== '#home') return false
  return true
}

const Site = () => {
  const { t } = useLanguage()
  const [intro, setIntro] = useState(shouldShowIntro)
  const [entered, setEntered] = useState(!intro)
  const main = useRef<HTMLDivElement>(null)

  useEffect(() => (main.current ? initScrollAnimations(main.current) : undefined), [])

  useEffect(() => {
    if (!entered) return
    ScrollTrigger.refresh()
    const id = window.location.hash.slice(1)
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }, [entered])

  const onIntroDone = useCallback(() => {
    window.scrollTo(0, 0)
    setIntro(false)
    setEntered(true)
    requestAnimationFrame(() => document.getElementById('home')?.focus({ preventScroll: true }))
  }, [])

  const replay = useCallback(() => { setEntered(false); setIntro(true) }, [])

  return (
    <>
      <a className="skip-link" href="#invitation">{t('meta.skipToContent')}</a>
      {intro && <OpeningScene onDone={onIntroDone} />}
      <div ref={main} className="site" inert={intro || undefined} aria-hidden={intro || undefined}>
        <Navbar onReplayIntro={replay} />
        <main tabIndex={-1}>
          <Hero active={entered} />
          <Invitation />
          <Groom />
          <Bride />
          <OurStory />
          <Wedding />
          <Reception />
          <CountdownSection />
          <GallerySection />
          <Venue />
          <RSVPSection />
          <Closing />
        </main>
        <Footer />
      </div>
    </>
  )
}

export const App = () => (
  <LanguageProvider>
    <AudioProvider>
      <Site />
    </AudioProvider>
  </LanguageProvider>
)
