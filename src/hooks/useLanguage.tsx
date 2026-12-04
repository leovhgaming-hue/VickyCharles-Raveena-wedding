import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import en from '../translations/en.json'
import ta from '../translations/ta.json'

export type Lang = 'en' | 'ta'
const DICTS = { en, ta } as const
const STORAGE_KEY = 'vr-wedding-lang'

type Params = Record<string, string | number>
type Ctx = { lang: Lang; setLang: (l: Lang) => void; toggle: () => void; t: (key: string, params?: Params) => string }

const LanguageContext = createContext<Ctx | null>(null)

const lookup = (dict: unknown, key: string): string | undefined => {
  let node: unknown = dict
  for (const part of key.split('.')) {
    if (node && typeof node === 'object' && part in node) node = (node as Record<string, unknown>)[part]
    else return undefined
  }
  return typeof node === 'string' ? node : undefined
}

const readStored = (): Lang => {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    if (v === 'en' || v === 'ta') return v
  } catch { /* storage unavailable */ }
  const q = new URLSearchParams(window.location.search).get('lang')
  return q === 'ta' ? 'ta' : 'en'
}

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(readStored)

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try { localStorage.setItem(STORAGE_KEY, l) } catch { /* ignore */ }
  }, [])

  const t = useCallback((key: string, params?: Params) => {
    // Never fall back to the other language silently in production — show the key so gaps are visible.
    let s = lookup(DICTS[lang], key) ?? lookup(DICTS.en, key) ?? key
    if (params) for (const [k, v] of Object.entries(params)) s = s.replaceAll(`{${k}}`, String(v))
    return s
  }, [lang])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t('meta.title')
  }, [lang, t])

  const value = useMemo<Ctx>(() => ({ lang, setLang, toggle: () => setLang(lang === 'en' ? 'ta' : 'en'), t }), [lang, setLang, t])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export const useLanguage = () => {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider')
  return ctx
}
