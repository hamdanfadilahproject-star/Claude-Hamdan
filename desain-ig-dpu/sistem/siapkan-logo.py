"""Menurunkan versi pakai dari file logo asli. Tidak ada bentuk yang digambar ulang.
Pemkot : hanya latar putih DI LUAR garis emas terluar yang dibuat transparan; isi lambang identik piksel demi piksel.
BerAKHLAK & Balikpapan Nyaman : warna -> #FFFFFF, bentuk dibawa oleh kanal alpha dari file asli."""
import numpy as np
from PIL import Image
from scipy import ndimage as nd
import os
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'logo')

# --- Pemkot
a = np.array(Image.open(f'{D}/asli/pemkot-balikpapan.png').convert('RGB'))
putih = a.min(axis=2) > 243
lab, n = nd.label(np.pad(putih, 1, constant_values=True))
luar = (lab == lab[0, 0])[1:-1, 1:-1]
tepi = nd.binary_dilation(np.pad(luar, 2, constant_values=True), iterations=2)[2:-2, 2:-2] & ~luar          # piksel anti-alias garis terluar
b = a[..., 2].astype(float)
alpha = np.where(luar, 0, 255).astype(float)
campur = tepi & (b > 12) & (a[..., 0] > 235)                    # emas bercampur latar putih
alpha[campur] = 255 - b[campur]
rgb = a.copy(); rgb[campur] = (255, 209, 0); rgb[luar] = (255, 209, 0)
Image.fromarray(np.dstack([rgb, alpha.astype(np.uint8)]), 'RGBA').save(f'{D}/pemkot.png')
inti = ~luar & ~campur
assert (rgb[inti] == a[inti]).all()
print('Pemkot: piksel isi identik = True', '| piksel tepi disesuaikan =', int(campur.sum()))

# --- versi putih
def putihkan(nama, skala=3):
    im = np.array(Image.open(f'{D}/asli/{nama}.png').convert('RGBA')).astype(float)
    rgb, al = im[..., :3], im[..., 3] / 255
    if al.min() < 1:
        m = al                                                  # file asli sudah transparan
    else:
        gelap = 255 - rgb.min(axis=2)                           # jarak dari latar putih
        puncak = nd.maximum_filter(gelap, 7)                    # normalisasi per warna (biru / hijau)
        m = np.where(puncak > 60, gelap / np.maximum(puncak, 1), 0)
    im1 = Image.fromarray((np.clip(m, 0, 1) * 255).astype(np.uint8))
    w, h = im1.size
    b = np.array(im1.resize((w * skala, h * skala), Image.LANCZOS)) / 255
    t = np.clip((b - .22) / .56, 0, 1); b = t * t * (3 - 2 * t)  # tepi tajam, kontur 50% tetap
    out = np.full(b.shape + (4,), 255, np.uint8); out[..., 3] = (b * 255).round()
    i = Image.fromarray(out, 'RGBA'); i = i.crop(i.getchannel('A').getbbox())
    i.save(f'{D}/{nama}-putih.png', optimize=True)
    # QC: bentuk versi putih vs asli
    asli = m > .5; baru = np.array(Image.fromarray((b * 255).astype(np.uint8)).resize((w, h), Image.BOX)) > 127
    print(nama, i.size, 'kecocokan bentuk (IoU) = %.4f' % ((asli & baru).sum() / (asli | baru).sum()))
putihkan('berakhlak'); putihkan('balikpapan-nyaman')
