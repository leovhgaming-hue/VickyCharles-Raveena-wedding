/**
 * Central event configuration.
 * Everything a non-developer may need to change lives here or in
 * src/assets/assetConfig.ts and src/translations/*.json.
 */

/**
 * WhatsApp number that receives RSVPs, in international format, digits only
 * (country code + number, no "+", spaces or dashes). Example format: 91XXXXXXXXXX
 *
 * Supplied: +91 73050 75132. The environment variable VITE_WHATSAPP_RSVP_NUMBER,
 * if set, overrides it. If the value is not a valid number, the RSVP form falls back
 * to offering to copy the message.
 */
export const WHATSAPP_RSVP_NUMBER: string =
  (import.meta.env.VITE_WHATSAPP_RSVP_NUMBER as string | undefined)?.trim() || '917305075132'

export const isWhatsAppConfigured = (): boolean => /^\d{8,15}$/.test(WHATSAPP_RSVP_NUMBER)

/**
 * Published website URL, used for "Share Invitation".
 * Set VITE_SITE_URL on Vercel once the final domain is known. Falls back to the
 * URL the page is currently served from.
 */
export const SITE_URL: string =
  (import.meta.env.VITE_SITE_URL as string | undefined)?.trim() ||
  (typeof window !== 'undefined' ? window.location.origin + window.location.pathname : '')

/** Photographer credit (header icon + footer "Powered by") */
export const CREDIT = {
  name: 'Lumos Capture',
  instagram: 'https://www.instagram.com/lumos__capture/',
}

/** Show the "Skip intro" button during the opening. Hidden for now at the couple's request; set to true to bring it back. */
export const SHOW_SKIP_INTRO = false

export const TIME_ZONE = 'Asia/Kolkata'

export const COUPLE = {
  groom: 'VickyCharles P',
  bride: 'Raveena B',
  groomShort: 'VickyCharles',
  brideShort: 'Raveena',
} as const

export type EventId = 'ceremony' | 'reception'

export type WeddingEvent = {
  id: EventId
  /** ISO 8601 with explicit IST offset */
  start: string
  /** Reception has no stated end time; `end` is used only for calendar entries */
  end: string
  hasStatedEnd: boolean
  venue: string
  locality: string
  /**
   * Google Maps search query. The exact venue pin has NOT been confirmed,
   * so we use a search URL rather than invented coordinates.
   * Replace mapsUrl with the confirmed place link when available.
   */
  mapsQuery: string
  mapsPinConfirmed: boolean
}

export const EVENTS: Record<EventId, WeddingEvent> = {
  ceremony: {
    id: 'ceremony',
    start: '2027-02-10T16:00:00+05:30',
    end: '2027-02-10T17:00:00+05:30',
    hasStatedEnd: true,
    venue: 'St John the Baptist Church',
    locality: 'Poonamallee, Chennai, Tamil Nadu, India',
    mapsQuery: 'St John the Baptist Church, Poonamallee, Chennai, Tamil Nadu',
    mapsPinConfirmed: false,
  },
  reception: {
    id: 'reception',
    start: '2027-02-10T19:00:00+05:30',
    // No end time was given ("7:00 PM onwards"); calendar entry uses a 3-hour block.
    end: '2027-02-10T22:00:00+05:30',
    hasStatedEnd: false,
    venue: 'Idhayam Mahal',
    locality: 'Poonamallee, Chennai, Tamil Nadu, India',
    mapsQuery: 'Idhayam Mahal, Poonamallee, Chennai, Tamil Nadu',
    mapsPinConfirmed: false,
  },
}

/** Countdown target: ceremony start, 10 Feb 2027 4:00 PM IST */
export const COUNTDOWN_TARGET = EVENTS.ceremony.start

export const mapsSearchUrl = (e: WeddingEvent) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.mapsQuery)}`

export const mapsDirectionsUrl = (e: WeddingEvent) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(e.mapsQuery)}`

export const mapsEmbedUrl = (e: WeddingEvent) =>
  `https://www.google.com/maps?q=${encodeURIComponent(e.mapsQuery)}&output=embed`
