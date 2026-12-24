"""Pengolahan foto dokumentasi NON-GENERATIF: python3 sistem/olah-foto.py foto/asli/*.jpg
Hanya menggeser nada seluruh gambar (white balance, pencahayaan, kontras, saturasi, ketajaman, noise). Tidak ada objek
yang ditambah, dihapus, atau direkonstruksi. File asli tidak ditimpa; hasil di foto/, metadata (GPS) dibuang.
Foto sebelum-sesudah: pakai --pasangan agar keduanya memakai koreksi yang sama persis."""
import sys, os
import numpy as np
from PIL import Image, ImageOps, ImageFilter
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'foto')
arg = sys.argv[1:]; pasangan = '--pasangan' in arg; berkas = [a for a in arg if not a.startswith('--')]
def baca(f): return np.asarray(ImageOps.exif_transpose(Image.open(f)).convert('RGB')).astype(np.float32) / 255
def ukur(a):
    s = a[::4, ::4].reshape(-1, 3); m = s.mean(0)
    wb = np.clip(1 + .45 * (m.mean() / np.maximum(m, .02) - 1), .9, 1.12)
    y = (s * wb) @ [.2126, .7152, .0722]
    lo, hi = np.percentile(y, [.5, 99.5]); lo, hi = min(lo, .08), max(hi, .85)
    med = np.clip((np.median(y) - lo) / (hi - lo), .02, .98)
    return wb, lo, hi, float(np.clip(np.log(.46) / np.log(med), .72, 1.2))
def terap(a, p):
    wb, lo, hi, g = p
    a = np.clip((a * wb - lo) / (hi - lo), 0, 1) ** g
    a = a + .10 * (a - .5) * (1 - np.abs(2 * a - 1))                       # kurva S lembut
    y = (a @ np.array([.2126, .7152, .0722], np.float32))[..., None]
    a = y + (a - y) * 1.06
    a = a + (np.array([-.012, 0, .014], np.float32) * (1 - y) ** 2)          # bayangan sedikit ke navy
    return Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))
data = [(f, baca(f)) for f in berkas]
if not data: sys.exit(__doc__)
par = [ukur(a) for _, a in data]
if pasangan: par = [tuple(np.mean([p[i] for p in par], axis=0) for i in range(4))] * len(par)
for (f, a), p in zip(data, par):
    im = terap(a, p); w, h = im.size; r = w / h
    if max(w, h) > 3200: im.thumbnail((3200, 3200), Image.LANCZOS)
    im = im.filter(ImageFilter.UnsharpMask(1.4, 55, 3))
    out = os.path.join(D, os.path.splitext(os.path.basename(f))[0].lower().replace(' ', '-') + '-olah.jpg'); im.save(out, quality=93)
    g = np.asarray(im.convert('L').resize((90, max(1, int(90 / r))))).astype(float); e = np.abs(np.gradient(g)[0]) + np.abs(np.gradient(g)[1])
    fy = (e.sum(1) * np.arange(e.shape[0])).sum() / e.sum() / e.shape[0]; fx = (e.sum(0) * np.arange(90)).sum() / e.sum() / 90
    tj = np.asarray(Image.fromarray(a[..., 1].__mul__(255).astype(np.uint8)).filter(ImageFilter.Kernel((3, 3), [0, 1, 0, 1, -4, 1, 0, 1, 0], scale=1, offset=128))).std()
    saran = 'Reels/Story layar penuh (sinema, penuh)' if r < .7 else 'Feed sinematik atau korporat' if r < 1 else 'Feed editorial, progres, dokumentasi; Reels bingkai' 
    print(f"{os.path.basename(f)}: {w}x{h} | saran: {saran} | fokus '{fx:.0%} {fy:.0%}'" + (' | PERINGATAN resolusi rendah' if min(w, h) < 1000 else '') + (' | PERINGATAN mungkin buram' if tj < 4 else '') + f' -> foto/{os.path.basename(out)}')
