"""Latar Natal dari tiga foto stok (tanpa AI generatif): bola di depan, bokeh di belakang, bola gantung di sudut.
Sumber: picjumbo.com, lisensi gratis untuk desain; file mentah tidak boleh dibagikan ulang, jadi foto/stok/ tidak masuk git.
 bola.jpg    https://picjumbo.com/christmas-tree-decorations-with-lovely-bokeh/
 bokeh.jpg   https://picjumbo.com/christmas-sparklers-fun/
 gantung.jpg https://picjumbo.com/beautiful-christmas-decoration-on-a-christmas-tree/
"""
import os, numpy as np
from PIL import Image, ImageDraw, ImageFilter
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')); Q = 1.5
buka = lambda f: Image.open(f'foto/stok/{f}.jpg').convert('RGB'); arr = lambda i: np.asarray(i, np.float32) / 255
halus = lambda x, a, b: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a), 0, 1))
NAVY, GELAP, BIRU, EMAS = [np.array([int(h[i:i+2], 16) for i in (0, 2, 4)], np.float32)/255 for h in ('12345B', '071A33', '2C6DB4', 'FFD28A')]
def potong(im, s, x0, y0, W, H, blur=0):
    """s = skala dari lebar asli 1600; (x0,y0) = titik kiri atas pada skala 1600"""
    f = im.width/1600; o = im.transform((W, H), Image.AFFINE, (f/s, 0, x0*f, 0, f/s, y0*f), Image.BICUBIC) if f/s < 2 else None
    if o is None:
        k = im.resize((round(1600*s), round(im.height/f*s)), Image.LANCZOS); o = k.transform((W, H), Image.AFFINE, (1, 0, x0*s, 0, 1, y0*s), Image.BICUBIC)
    return o.filter(ImageFilter.GaussianBlur(blur)) if blur else o
def buat(nama, H, dasar, gx, gy, gr):
    w, h = round(1080*Q), round(H*Q); Y, X = np.mgrid[0:h, 0:w].astype(np.float32)/Q
    # 1. latar malam + bokeh emas dan biru
    t = (Y/dasar)[..., None]; L = GELAP*(1-t)+NAVY*1.15*t
    b = buka('bokeh'); b = b.crop((round(b.width*.56), 0, b.width, b.height)); k = max(w/b.width, h/b.height)
    b = b.resize((round(b.width*k)+1, round(b.height*k)+1), Image.LANCZOS).filter(ImageFilter.GaussianBlur(3*Q)).crop((0, 0, w, h))
    lum = arr(b).mean(2); teks = 1-.88*halus(720-X, 0, 260)*halus(dasar-365-Y, 0, 90)
    for c, l, kuat in ((np.array([.24, .52, .88], np.float32), lum[:, ::-1], .55), (np.array([1., .70, .30], np.float32), lum, .85)):
        a = (np.clip(l-.14, 0, 1)**1.25*kuat*teks)[..., None]; L = L*(1-a)+c*a
    # 2. bola gantung di sudut, memudar ke malam
    s = gr/195; g = arr(potong(buka('gantung'), s*Q, 467-gx/s, 250-gy/s, w, h)); d = np.hypot(X-gx, (Y-gy)*.95)
    m = 1-halus(d, gr*1.25, gr*2.4); m *= 1-halus(gx-X, gr*1.5, gr*2.2); m = m[..., None]
    bola = 1-halus(np.hypot(X-gx-1.5*s, Y-gy), 194*s, 203*s); bola = np.maximum(bola, (np.abs(X-gx+22*s) < 34*s)*(Y < gy-150*s))[..., None]      # ranting didinginkan, bola tetap asli
    g = g*bola + (g.mean(2, keepdims=True)*np.array([.62, .92, 1.35], np.float32)*.8+NAVY*.12)*(1-bola); L = L*(1-m)+g*m
    # 3. bola dan salju di depan
    x0, s = 45, 1080/840; y0 = 770-dasar/s; img = potong(buka('bola'), s*Q, x0, y0, w, h); P = arr(img)
    mk = Image.new('L', (w, h)); D = ImageDraw.Draw(mk); px = lambda x, y: ((x-x0)*s*Q, (y-y0)*s*Q)
    for cx, cy, rx, ry in ((240, 620, 174, 152), (538, 562, 140, 143), (717, 668, 119, 109), (858, 590, 140, 140), (18, 595, 112, 142)): D.ellipse([*px(cx-rx, cy-ry), *px(cx+rx, cy+ry)], fill=255)
    mk = arr(mk.filter(ImageFilter.GaussianBlur(2.2*Q))); yy = Y/s+y0; mk = np.maximum(mk, halus(yy, 640, 700))
    sat = P.max(2)-P.min(2); dingin = (1-np.clip(sat*4, 0, 1))*halus(yy, 640, 720)
    P = P*(1-dingin[..., None]*(1-np.array([.76, .87, 1.0], np.float32)))
    pagar = np.clip(arr(img).mean(2)/.66, 0, 1)**1.5*halus(yy, 360, 385) + (1-halus(yy, 360, 385))        # pengait dan bayangan halus di luar bola
    kait = np.clip((sat-.30)*5, 0, 1)*halus(yy, 385, 400)*(1-mk)
    tali = Image.new('L', (w, h)); ImageDraw.Draw(tali).line([px(*q) for q in ((690, 540), (681, 505), (680, 470), (690, 440), (708, 415), (730, 398), (745, 393), (750, 402), (745, 424), (733, 450), (718, 475), (706, 502), (702, 540))], fill=255, width=round(13*s*Q), joint='curve')
    ImageDraw.Draw(tali).rectangle([*px(662, 518), *px(722, 562)], fill=255); kotak = arr(tali.filter(ImageFilter.GaussianBlur(2*Q))); kait *= kotak; pagar = 1-(1-pagar)*kotak
    L = L*(1-kait[..., None])+P*kait[..., None]; L = L*pagar[..., None]
    L = L*(1-mk[..., None])+P*mk[..., None]
    Image.fromarray((np.clip(L, 0, 1)*255+.5).astype(np.uint8)).save(f'foto/natal-{nama}.jpg', quality=93); print(nama, w, h)
buat('feed', 1350, 1125, 868, 250*135/195, 135); buat('story', 1920, 1372, 850, 250*188/195, 188)
