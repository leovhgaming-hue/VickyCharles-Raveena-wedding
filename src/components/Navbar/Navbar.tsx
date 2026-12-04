import { useEffect, useRef, useState } from 'react'
import { Menu, RotateCcw, X } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage'
import { LanguageSwitcher } from '../LanguageSwitcher/LanguageSwitcher'
import { MusicPlayer } from '../MusicPlayer/MusicPlayer'
import { InstagramLink } from '../Instagram/InstagramLink'

const LINKS = [
  ['invitation', 'nav.invitation'],
  ['groom', 'nav.couple'],
  ['ceremony', 'nav.ceremony'],
  ['reception', 'nav.reception'],
  ['gallery', 'nav.gallery'],
  ['venues', 'nav.venue'],
  ['rsvp', 'nav.rsvp'],
] as const

export const scrollToId = (id: string) => {
  const el = document.getElementById(id)
  if (!el) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
}

export const Navbar = ({ onReplayIntro }: { onReplayIntro: () => void }) => {
  const { t } = useLanguage()
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const menuBtn = useRef<HTMLButtonElement>(null)
  const drawer = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    document.body.classList.add('no-scroll')
    drawer.current?.querySelector<HTMLElement>('a,button')?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('no-scroll')
      window.removeEventListener('keydown', onKey)
      menuBtn.current?.focus()
    }
  }, [open])

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    // wait a frame so the body scroll lock is released before scrolling
    requestAnimationFrame(() => scrollToId(id))
  }

  return (
    <header className={`nav ${solid ? 'nav--solid' : ''}`}>
      <div className="nav__inner">
        <a href="#home" className="nav__brand" onClick={go('home')} aria-label={t('nav.home')}>
          V <span>&amp;</span> R
        </a>
        <nav className="nav__links" aria-label="Primary">
          {LINKS.map(([id, key]) => <a key={id} href={`#${id}`} onClick={go(id)}>{t(key)}</a>)}
        </nav>
        <div className="nav__tools">
          <InstagramLink className="nav__insta" />
          <MusicPlayer />
          <LanguageSwitcher className="nav__lang" />
          <button ref={menuBtn} type="button" className="icon-btn nav__menu-btn" aria-expanded={open} aria-controls="nav-drawer" aria-label={open ? t('nav.close') : t('nav.menu')} onClick={() => setOpen(o => !o)}>
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <div id="nav-drawer" ref={drawer} className={`nav__drawer ${open ? 'is-open' : ''}`} hidden={!open}>
        <nav aria-label="Mobile">
          {LINKS.map(([id, key]) => <a key={id} href={`#${id}`} onClick={go(id)}>{t(key)}</a>)}
        </nav>
        <div className="nav__drawer-tools">
          <LanguageSwitcher />
          <button type="button" className="chip" onClick={() => { setOpen(false); onReplayIntro() }}>
            <RotateCcw size={16} aria-hidden="true" /> {t('nav.replayIntro')}
          </button>
        </div>
      </div>
    </header>
  )
}
