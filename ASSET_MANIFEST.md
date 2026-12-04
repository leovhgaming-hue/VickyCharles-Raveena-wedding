# Asset manifest

Generated from `Pics.zip` and the supplied church video. The originals are not modified.

## Church video

| File | Notes |
|---|---|
| `source-assets/church-original-480x854.mp4` | Original as supplied: H.264, 480×854 portrait, 24 fps, 20.0 s, with AAC audio, 3.5 MB. Kept untouched. |
| `public/video/church-480x854.mp4` | Web encode: H.264 High, CRF 30, capped at 900 kb/s, faststart, **audio removed**, 1.5 MB. This is the one the site uses. |
| `source-assets/church-480x854.webm` | VP9 encode, 2.0 MB. Not served, because the MP4 turned out smaller. |
| `public/video/church-poster.webp` / `.jpg` | Still frame at 1.5 s. Used as the fallback if the video fails and as the blurred backdrop. |

The church video is used **only in the opening animation**.

The footage is not upscaled. It's shown at its native aspect ratio in a contained frame.

## Music

| File | Notes |
|---|---|
| `source-assets/music-original.mpeg` | As supplied: MP3, 30.9 s, with cover art embedded. |
| `public/audio/wedding-theme.mp3` | Web encode: 128 kbps, cover art removed, 1.5 s fade-in and 2.5 s fade-out so the loop is smooth. 484 KB. |

## Photographs (29 supplied)

Each one is exported as AVIF and WebP at 480/960/1440/2048 px (long edge, lightly sharpened), plus a 32 px blurred preview. All 29 are processed. Where each is used is controlled in `src/assets/assetConfig.ts`.

| Source | id | Original size | Orientation | Used in |
|---|---|---|---|---|
| AK_01973.jpg | `ak-01973` | 9984×6656 | landscape | gallery #2 |
| AK_01998.jpg | `ak-01998` | 9652×6435 | landscape | gallery #11 |
| AK_02031.jpg | `ak-02031` | 8955×5970 | landscape | not currently used (available) |
| AK_02084.jpg | `ak-02084` | 6656×9984 | portrait | closing (mobile) |
| AK_02107.jpg | `ak-02107` | 2851×4276 | portrait | gallery #4 |
| AK_02137.jpg | `ak-02137` | 9984×6656 | landscape | countdown |
| AK_02185.jpg | `ak-02185` | 9984×6656 | landscape | gallery #7 |
| AK_02240.jpg | `ak-02240` | 6656×9984 | portrait | story |
| AK_02262.jpg | `ak-02262` | 6166×9250 | portrait | gallery #3 |
| AK_02371.jpg | `ak-02371` | 5940×8908 | portrait | gallery #10 |
| AK_02412.jpg | `ak-02412` | 6528×4352 | landscape | hero (desktop) |
| AK_02457.jpg | `ak-02457` | 9984×6656 | landscape | closing (desktop) |
| AK_02489.jpg | `ak-02489` | 6528×4352 | landscape | gallery #5 |
| AK_02496.jpg | `ak-02496` | 6528×4352 | landscape | story |
| AK_02534.jpg | `ak-02534` | 5467×9718 | portrait | gallery #1 |
| AK_02654.jpg | `ak-02654` | 6528×4352 | landscape | introCouple (desktop) |
| AK_02670.jpg | `ak-02670` | 3833×2556 | landscape | gallery #13 |
| AK_02812.jpg | `ak-02812` | 4352×6528 | portrait | gallery #8 |
| AK_02902.jpg | `ak-02902` | 4352×6528 | portrait | ceremony section |
| AK_03042.jpg | `ak-03042` | 6656×9984 | portrait | gallery #14 |
| AK_03114.jpg | `ak-03114` | 6656×9984 | portrait | gallery #15, bride portrait crop |
| AK_03118.jpg | `ak-03118` | 6656×9984 | portrait | invitation |
| AK_03119.jpg | `ak-03119` | 6656×9984 | portrait | gallery #6, groom portrait crop |
| AK_03133.jpg | `ak-03133` | 6656×9984 | portrait | gallery #12 |
| AK_03145.jpg | `ak-03145` | 6656×9984 | portrait | story |
| AK_03151.jpg | `ak-03151` | 6656×9984 | portrait | introCouple (mobile) |
| AK_03162.jpg | `ak-03162` | 6656×9984 | portrait | hero (mobile) |
| AK_03182.jpg | `ak-03182` | 4276×2851 | landscape | gallery #9 |
| IMG_4746.jpg | `img-4746` | 9984×6656 | landscape | reception |

### Derived portraits (interim)

| File | Source | Crop |
|---|---|---|
| `portrait-groom-*` | AK_03119.jpg | 4:5 crop on the groom's face |
| `portrait-bride-*` | AK_03114.jpg | 4:5 crop on the bride's face |

Replace these with individual portraits when they arrive (see README).

### Other

- `public/images/og-image.jpg`: 1200×630 link-preview image, from AK_02412.

## Missing assets

| Asset | Effect until supplied |
|---|---|
| Individual groom and bride portraits | Crops of couple photos are used. |
| Confirmed venue map pins | Google Maps search links are used, labelled "pin to be confirmed". |
| Permission to republish the church's Facebook footage | Needs to be obtained before the site goes public. |
