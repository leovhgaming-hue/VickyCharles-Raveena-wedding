/**
 * Central media configuration.
 * Reorder or replace photographs here — no component code needs editing.
 *
 * Each image id refers to files in /public/images named
 *   <id>-<width>.webp and <id>-<width>.avif   (480/960/1440/2048, long edge)
 *   <id>-lqip.webp                              (tiny blurred preview)
 * Run `npm run images -- <folder of JPEGs>` to regenerate them.
 */

/** Respects Vite's `base`, so the site also works from a sub-path */
export const BASE = import.meta.env.BASE_URL
const u = (path: string) => `${BASE}${path}`
/** AVIF sources can be switched off (VITE_NO_AVIF=1) for hosts that only accept WebP */
export const USE_AVIF = import.meta.env.VITE_NO_AVIF !== '1'

export type Orientation = 'portrait' | 'landscape'

export type ImageAsset = {
  id: string
  orientation: Orientation
  /** intrinsic aspect ratio width / height */
  ratio: number
  widths: number[]
  /** CSS object-position, used to keep faces in frame when cropping */
  focus?: string
  /** alt text key suffix (translations: alt.<altKey>) or literal fallback */
  altKey: string
  /** true for a temporary placeholder (no real photo yet) */
  placeholder?: boolean
}

const P = (id: string, altKey: string, focus = '50% 35%'): ImageAsset => ({
  id, orientation: 'portrait', ratio: 2 / 3, widths: [480, 960, 1440, 2048], focus, altKey,
})
const L = (id: string, altKey: string, focus = '50% 45%', ratio = 3 / 2): ImageAsset => ({
  id, orientation: 'landscape', ratio, widths: [480, 960, 1440, 2048], focus, altKey,
})

/** All processed photographs from the pre-wedding shoot (source: Pics.zip) */
export const PHOTOS = {
  streetCart: L('ak-01973', 'streetCart', '62% 50%'),
  cartLaugh: L('ak-01998', 'cartLaugh', '70% 50%'),
  cartSeated: L('ak-02031', 'cartSeated', '75% 55%'),
  silhouetteKiss: P('ak-02084', 'silhouetteKiss', '50% 30%'),
  lighthouseWalk: { ...P('ak-02107', 'lighthouseWalk', '50% 60%'), ratio: 2851 / 4276 },
  lighthouse: L('ak-02137', 'lighthouse', '68% 50%'),
  hut: L('ak-02185', 'hut', '50% 60%'),
  foreheads: P('ak-02240', 'foreheads', '55% 40%'),
  hutStanding: { ...P('ak-02262', 'hutStanding', '50% 45%'), ratio: 6166 / 9250 },
  hutSeated: { ...P('ak-02371', 'hutSeated', '50% 50%'), ratio: 5940 / 8908 },
  beachEmbrace: L('ak-02412', 'beachEmbrace', '62% 45%'),
  sandSeated: L('ak-02457', 'sandSeated', '60% 55%'),
  nightBeach: L('ak-02489', 'nightBeach', '55% 45%'),
  handsHeld: L('ak-02496', 'handsHeld', '50% 50%'),
  heartSwing: { ...P('ak-02534', 'heartSwing', '50% 55%'), ratio: 5467 / 9718 },
  roadEmbrace: L('ak-02654', 'roadEmbrace', '55% 45%'),
  roadWalk: { ...L('ak-02670', 'roadWalk', '62% 50%'), ratio: 3833 / 2556 },
  laughWalk: P('ak-02812', 'laughWalk', '45% 45%'),
  plaza: P('ak-02902', 'plaza', '45% 55%'),
  streetWide: P('ak-03042', 'streetWide', '62% 60%'),
  closeSmile: P('ak-03114', 'closeSmile', '40% 30%'),
  rings: P('ak-03118', 'rings', '50% 50%'),
  gaze: P('ak-03119', 'gaze', '50% 30%'),
  bench: P('ak-03133', 'bench', '50% 50%'),
  embraceSeated: P('ak-03145', 'embraceSeated', '50% 35%'),
  embraceStanding: P('ak-03151', 'embraceStanding', '50% 30%'),
  avenue: P('ak-03162', 'avenue', '50% 50%'),
  avenueWide: { ...L('ak-03182', 'avenueWide', '42% 55%'), ratio: 4276 / 2851 },
  cafe: L('img-4746', 'cafe', '50% 40%'),
} satisfies Record<string, ImageAsset>

/**
 * Individual portraits.
 * INTERIM: no separate solo portraits were supplied, so these are crops of real
 * couple photographs (AK_03119 for the groom, AK_03114 for the bride).
 * Replace with the individual portraits when they arrive.
 */
export const PORTRAITS = {
  groom: { id: 'portrait-groom', orientation: 'portrait', ratio: 4 / 5, widths: [480, 960, 1440], focus: '45% 40%', altKey: 'groom' },
  bride: { id: 'portrait-bride', orientation: 'portrait', ratio: 4 / 5, widths: [480, 960, 1440], focus: '55% 40%', altKey: 'bride' },
} satisfies Record<string, ImageAsset>

/** Section → image selection. Change these to swap images per section. */
export const SECTION_IMAGES = {
  /** Opening scene 04 – couple reveal (art-directed: portrait on mobile, landscape on desktop) */
  introCouple: { mobile: PHOTOS.embraceStanding, desktop: PHOTOS.roadEmbrace },
  hero: { mobile: PHOTOS.avenue, desktop: PHOTOS.beachEmbrace },
  invitation: PHOTOS.rings,
  story: [PHOTOS.foreheads, PHOTOS.handsHeld, PHOTOS.embraceSeated],
  /** Ceremony section photo (the church video is used only in the opening) */
  ceremony: PHOTOS.plaza,
  reception: PHOTOS.cafe,
  countdown: PHOTOS.lighthouse,
  closing: { mobile: PHOTOS.silhouetteKiss, desktop: PHOTOS.sandSeated },
}

/**
 * Gallery – exactly 15 slots, shown in this order.
 * To use a temporary slot, put `placeholderSlot(n)` in its place.
 */
export const placeholderSlot = (n: number): ImageAsset => ({
  id: `placeholder-${n}`, orientation: n % 2 ? 'portrait' : 'landscape', ratio: n % 2 ? 2 / 3 : 3 / 2,
  widths: [], altKey: 'placeholder', placeholder: true,
})

export const GALLERY: ImageAsset[] = [
  PHOTOS.heartSwing,
  PHOTOS.streetCart,
  PHOTOS.hutStanding,
  PHOTOS.lighthouseWalk,
  PHOTOS.nightBeach,
  PHOTOS.gaze,
  PHOTOS.hut,
  PHOTOS.laughWalk,
  PHOTOS.avenueWide,
  PHOTOS.hutSeated,
  PHOTOS.cartLaugh,
  PHOTOS.bench,
  PHOTOS.roadWalk,
  PHOTOS.streetWide,
  PHOTOS.closeSmile,
]

export const CHURCH_VIDEO = {
  /** Optimised web encode (H.264, 480×854, 24 fps, no audio, faststart). Original kept in /source-assets */
  mp4: u('video/church-480x854.mp4'),
  poster: u('video/church-poster.webp'),
  posterJpg: u('video/church-poster.jpg'),
  width: 480,
  height: 854,
}

/**
 * Custom instrumental track — NOT YET SUPPLIED.
 * Drop the file at public/audio/wedding-theme.mp3 (or change the path).
 * Until then the music button shows "music coming soon" and nothing plays.
 */
export const MUSIC = {
  src: u('audio/wedding-theme.mp3'),
  volume: 0.6,
}

export const imgSrc = (a: ImageAsset, w: number, ext: 'webp' | 'avif' = 'webp') => u(`images/${a.id}-${w}.${ext}`)
/** File widths are the image's LONG edge; srcset needs the real pixel width */
const realWidth = (a: ImageAsset, w: number) => (a.ratio < 1 ? Math.round(w * a.ratio) : w)
export const srcSet = (a: ImageAsset, ext: 'webp' | 'avif') =>
  a.widths.map(w => `${u(`images/${a.id}-${w}.${ext}`)} ${realWidth(a, w)}w`).join(', ')
/**
 * Start downloading an image in the background (used while the opening plays).
 * A detached <picture> lets the browser choose the same format and size it will
 * use on the page (AVIF where supported), so nothing is downloaded twice.
 */
export const warmImage = (a: ImageAsset, cssWidth: number) => {
  if (a.placeholder) return
  const pic = document.createElement('picture')
  const sizes = `${Math.round(cssWidth)}px`
  for (const ext of USE_AVIF ? (['avif', 'webp'] as const) : (['webp'] as const)) {
    const s = document.createElement('source')
    s.type = `image/${ext}`; s.srcset = srcSet(a, ext); s.sizes = sizes
    pic.appendChild(s)
  }
  const img = document.createElement('img')
  img.decoding = 'async'; img.sizes = sizes; img.srcset = srcSet(a, 'webp')
  pic.appendChild(img)
}
export const lqip = (a: ImageAsset) => u(`images/${a.id}-lqip.webp`)
