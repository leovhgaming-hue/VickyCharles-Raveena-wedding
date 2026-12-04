"""Re-encode photos: capped at 2048px, sharper downscale, tuned quality. Long-edge widths."""
import sys, os
from PIL import Image, ImageOps, ImageFilter
src_dir, out_dir = sys.argv[1], sys.argv[2]
WIDTHS = [480, 960, 1440, 2048]
crops = {
  'portrait-groom': ('AK_03119.jpg', 0.06, 0.13, 0.72),
  'portrait-bride': ('AK_03114.jpg', 0.31, 0.10, 0.69),
}
def export(name, im, widths):
    base = im.copy(); base.thumbnail((2048, 2048), Image.LANCZOS)
    for w in widths:
        r = base.copy()
        if w < max(r.size): r.thumbnail((w, w), Image.LANCZOS)
        # light sharpening restores crispness lost in downscaling (prevents a soft, "pixelated" look)
        r = r.filter(ImageFilter.UnsharpMask(radius=0.6, percent=60, threshold=2))
        r.save(f'{out_dir}/{name}-{w}.webp', 'WEBP', quality=78, method=6)
        r.save(f'{out_dir}/{name}-{w}.avif', 'AVIF', quality=52, speed=6)
    t = base.copy(); t.thumbnail((32, 32)); t.save(f'{out_dir}/{name}-lqip.webp', 'WEBP', quality=50)
for f in sorted(os.listdir(src_dir)):
    if not f.lower().endswith('.jpg'): continue
    im = Image.open(os.path.join(src_dir, f)); im.draft('RGB', (2400, 2400))
    im = ImageOps.exif_transpose(im).convert('RGB')
    export(os.path.splitext(f)[0].lower().replace('_', '-'), im, WIDTHS); print(f, flush=True)
for name, (f, x0, y0, wf) in crops.items():
    im = ImageOps.exif_transpose(Image.open(os.path.join(src_dir, f))).convert('RGB')
    W, H = im.size; cw = int(W*wf); ch = min(int(cw*1.25), H - int(H*y0)); l, t = int(W*x0), int(H*y0)
    export(name, im.crop((l, t, l+cw, t+ch)), [480, 960, 1440]); print(name, flush=True)
