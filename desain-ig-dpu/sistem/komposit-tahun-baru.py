"""Lapisan "Tahun Baru 2027": angka 20/27 sebagai jendela foto kota, jalan cahaya, dan pekerja.
Pakai: python komposit-tahun-baru.py <kota.jpg> <pekerja.png transparan> <font 800.ttf> <folder keluaran>   (numpy, pillow, scipy)
Foto: Burst (lisensi bebas pakai); jangan unggah foto mentahnya ke repo publik."""
import sys, os, numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
KOTA, KERJA, FONT, OUT = sys.argv[1:5]; os.makedirs(OUT, exist_ok=True); K = 1.5; rng = np.random.default_rng(7)
c = lambda h: np.array([int(h[i:i+2], 16) for i in (0, 2, 4)], np.float32)/255
def ramp(L, titik):
    xs = [t[0] for t in titik]; cs = np.array([c(t[1]) for t in titik]); return np.stack([np.interp(L, xs, cs[:, i]) for i in range(3)], -1)
def simpan(a, n, **k): Image.fromarray((np.clip(a, 0, 1)*255+.5).astype(np.uint8)).save(f'{OUT}/{n}', **k)
src = Image.open(KOTA).convert('RGB'); HZ = .505                                     # letak cakrawala pada foto
def kota(H, hy, sk):
    """foto kota skala sk, cakrawala tepat di y=hy; kembalikan kanvas RGB penuh"""
    w, h = round(src.width*sk*K), round(src.height*sk*K); im = src.resize((w, h), 1); cv = Image.new('RGB', (round(1080*K), round(H*K)), (120, 120, 120))
    x = round(540*K-w*.555); y = round(hy*K-h*HZ); 
    if y > 0: cv.paste(im.crop((0, 0, w, 40)).resize((w, y+2)), (x, 0))
    cv.paste(im, (x, y)); return np.asarray(cv, np.float32)/255
for F, H, atas, th, hy, sk, jln in (('feed', 1350, 306, 344, 834, .41, 999), ('story', 1920, 578, 424, 1236, .50, 1431)):
    hh, ww = round(H*K), round(1080*K); Y, X = np.mgrid[0:hh, 0:ww].astype(np.float32)/K
    im = kota(H, hy, sk); L = im @ np.array([.3, .59, .11], np.float32)
    # warna: langit biru cerah, awan putih, kota jernih
    langit = ramp(L, [(0, '0A3D78'), (.2, '0E6FC9'), (.42, '2F9BEA'), (.66, 'BFE2FA'), (.85, 'FFFFFF'), (1, 'FFFFFF')]); kt = np.clip(L[..., None]+(im-L[..., None])*.35, 0, 1)**.55*.84+np.array([.15, .19, .24]); m = np.clip((Y-hy+26)/34, 0, 1)[..., None]
    cerah = langit*(1-m)+np.clip(kt, 0, 1)*m
    # latar biru tua + cahaya + kota redup
    cy = atas+th*1.05; r = np.sqrt(((X-540)/520)**2+((Y-cy)/620)**2); g = np.exp(-(r**2)*1.5)[..., None]; bg = c('0C2747')*(1-g)+c('1D63BE')*g
    redup = ramp(L, [(0, '071A33'), (.35, '123F77'), (.8, '3F7FC4'), (1, '5C9ADB')]); a = np.clip((Y-hy+120)/130, 0, 1)*np.clip(1-(Y-jln+60)/90, 0, 1)*.6; bg = bg*(1-a[..., None])+redup*a[..., None]
    bwh = np.clip((Y-jln+70)/90, 0, 1)[..., None]*.55; bg = bg*(1-bwh)+c('0A2342')*bwh; bg += rng.normal(0, .017, (hh, ww, 1)); simpan(bg, f'latar-{F}.jpg', quality=93)
    # angka bertumpuk
    ms = Image.new('L', (ww, hh), 0); f = ImageFont.truetype(FONT, 1000); lebar = 0
    for i, t in enumerate(('20', '27')):
        g2 = []
        for ch in t:
            b = f.getbbox(ch); q = Image.new('L', (b[2]-b[0], b[3]-b[1]), 0); ImageDraw.Draw(q).text((-b[0], -b[1]), ch, font=f, fill=255); s = th*K/q.height; g2.append(q.resize((round(q.width*s*1.10), round(th*K)), 1))
        rap = round(-6*K); tot = sum(q.width for q in g2)+rap; x = round(ww/2-(tot0:=tot if i == 0 else tot0)/2)
        for q in g2:
            z = Image.new('L', (ww, hh), 0); z.paste(q, (x, round((atas+i*(th+5))*K))); ms = Image.fromarray(np.maximum(np.asarray(ms), np.asarray(z))); x += q.width+rap
    A = np.asarray(ms, np.float32)/255; gl = np.asarray(ms.filter(ImageFilter.GaussianBlur(30*K)), np.float32)/255*.6; al = A+gl*(1-A)
    rgb = (cerah*A[..., None]+c('4FA6FF')*(gl*(1-A))[..., None])/np.maximum(al, 1e-4)[..., None]; bx = (0, round((atas-90)*K), ww, round((atas+2*th+95)*K)); simpan(np.dstack([rgb, al])[bx[1]:bx[3]], f'angka-{F}.png')
    # jalan cahaya
    bl = {'feed': 1350, 'story': 1920}[F]; t = np.clip((Y-jln)/(bl-jln), 0, 1); le, be = 288+t*30, 0; hw = 300+t*({'feed': 330, 'story': 420}[F]); so = 3+t*46; e = np.clip((hw-np.abs(X-540))/so, 0, 1); e = e*e*(3-2*e)
    al = e*np.clip((Y-jln)/2, 0, 1)*(1-.12*t)*np.clip(1-(t-.25)/.75, 0, 1); br = np.repeat((.985-.17*t-.10*np.abs(X-540)/hw)[..., None], 3, 2)*np.array([.96, .98, 1.])
    br += rng.normal(0, .012, (hh, ww, 1)); simpan(np.dstack([br, al])[round(jln*K):], f'jalan-{F}.png')
p = Image.open(KERJA); a = np.asarray(p).astype(np.float32)/255; L = a[..., :3].mean(-1, keepdims=True); a[..., :3] = np.clip((a[..., :3]-.5)*1.03+.52, 0, 1); n = a.shape[0]; z = np.clip((np.arange(n)/n-.70)/.27, 0, 1); a[..., 3] *= (1-z*z*(3-2*z))[:, None]; bb = Image.fromarray((a[..., 3] > .01).astype(np.uint8)).getbbox()
simpan(a, 'x.png'); q = Image.open(f'{OUT}/x.png').crop(bb); os.remove(f'{OUT}/x.png'); q.resize((900, round(900*q.height/q.width)), 1).save(f'{OUT}/pekerja.png'); print('pekerja', 900, round(900*q.height/q.width))
