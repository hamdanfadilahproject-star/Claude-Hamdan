"""Pisahkan gambar Natal kiriman pengguna (latar putih) menjadi lapisan transparan: pohon, empat sudut cemara, dan pola salju.
Pakai: python3 sistem/lapis-natal.py <gambar>   -> foto/natal-lapis/*.png (tidak masuk git)
Hanya pemotongan dan penghapusan latar; bentuk dan warna objek tidak diubah."""
import sys, os, numpy as np
from PIL import Image
from scipy import ndimage as nd
im = Image.open(sys.argv[1]).convert('RGB'); k = im.width/1500
o = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'foto', 'natal-lapis'); os.makedirs(o, exist_ok=True)
KOTAK = dict(pohon=(395, 330, 1105, 1285), ka=(0, 0, 630, 305), kn=(1195, 0, 1500, 812), ba=(0, 1185, 300, 2000), bn=(870, 1690, 1500, 2000))
for n, b in KOTAK.items():
    a = np.array(im.crop([round(v*k) for v in b]), np.float32)
    if n == 'ba': 
        for y0, y1, x0 in ((1320, 1570, 190), (1570, 1632, 202)): a[round((y0-b[1])*k):round((y1-b[1])*k), round(x0*k):] = 255        # teks lama; diganti teks yang bisa diedit
    mn = a.min(2); sat = a.max(2)-mn
    alfa = np.clip(np.maximum((234-mn)/40, (sat-10)/25), 0, 1)
    lab, j = nd.label(alfa > .1); luas = nd.sum(alfa > .1, lab, range(1, j+1)); inti = 1+int(np.argmax(luas))
    if n == 'pohon':                                          # buang kepingan salju di sekeliling, isi sorot lampu di dalam pohon
        ok = lab == inti
        for i in range(1, j+1):
            if i != inti and sat[lab == i].mean() > 45: ok |= lab == i
        alfa = alfa*ok; alfa = np.maximum(alfa, nd.binary_fill_holes(alfa > .5))
    else:
        alfa = np.where(sat < 16, np.clip((222-mn)/75, 0, 1)*np.clip((250-mn)/28, 0, 1), alfa); lab, j = nd.label(alfa > .1); luas = nd.sum(alfa > .1, lab, range(1, j+1))      # bayangan abu dilembutkan
        for i in range(1, j+1):
            if luas[i-1] < 40 or sat[lab == i].mean() < 14: alfa[lab == i] = 0
    # keluarkan putih latar dari tepi supaya bersih di atas warna apa pun
    A = np.maximum(alfa, 1e-3)[..., None]; c = np.clip((a-255*(1-A))/A, 0, 255)
    Image.fromarray(np.dstack([c, alfa*255]).astype(np.uint8), 'RGBA').save(f'{o}/{n}.png'); print(n, a.shape[1], a.shape[0])
# pola salju: kepingan utuh dari gambar yang sama, ditata ulang mengikuti kanvas
S = [(990, 463, 1158, 638), (322, 498, 526, 712), (457, 179, 554, 285), (121, 708, 218, 814), (345, 757, 443, 862)]
T = {'feed': (1350, [(1, 40, 300, 1), (0, 900, 470, 1), (2, 262, 236, .9), (3, 760, 215, .9), (4, 60, 640, 1), (2, 210, 520, .8), (3, 830, 700, .8), (4, 930, 860, 1), (3, 940, 690, .7)]),
     'story': (1920, [(1, 30, 560, 1.1), (0, 890, 720, 1.1), (2, 250, 470, 1), (3, 790, 460, 1), (4, 80, 890, 1), (3, 975, 1150, .9), (4, 250, 760, .8), (2, 60, 1160, 1), (3, 130, 1665, .8), (2, 500, 1700, 1), (4, 850, 1690, .8)])}
for n, (h, d) in T.items():
    c = Image.new('RGB', (1620, round(h*1.5)), '#fff')
    for i, x, y, s in d:
        g = im.crop([round(v*k) for v in S[i]]); q = s*1.5*.8; g = g.resize((round((S[i][2]-S[i][0])*q), round((S[i][3]-S[i][1])*q)), 1)
        t = np.asarray(g, np.float32).min(2); t = np.where(t < 225, 255, t); c.paste(Image.fromarray(t.astype(np.uint8)).convert('RGB'), (round(x*1.5), round(y*1.5)))
    c.save(f'{o}/salju-{n}.png')
