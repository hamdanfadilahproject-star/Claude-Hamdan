"""Pemeriksaan alpha channel template Live Report: setiap area foto harus alpha 0."""
import json, os, sys
import numpy as np
from PIL import Image
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'output', 'live-report', 'template'); gagal = 0
for id, sel in json.load(open(f'{D}/sel-foto.json')).items():
    im = Image.open(f'{D}/{id}.png'); a = np.array(im)[..., 3]; ok = im.mode == 'RGBA' and im.size == (1080, 1920); out = []
    for i, (x, y, w, h) in enumerate(sel):
        c = a[y:y+h, x:x+w]; v = (c == 0).mean(); inti = a[max(y, 490):y+h, x:x+w]
        ok &= bool((inti == 0).all()); out.append(f'foto {i+1}: {v:.0%} terbuka')
    luar = a[1390:, :]; ok &= bool((luar == 255).all()); kolom = np.array(im)[1412:1496, 148:1000]; kosong = bool((kolom == 255).all()); ok &= kosong; gagal += not ok
    print('OK ' if ok else 'GAGAL', id, im.mode, im.size, '|', ', '.join(out), '| kolom lokasi kosong' if kosong else '| KOLOM LOKASI TERISI', f'| total transparan {(a==0).mean():.0%}')
sys.exit(gagal > 0)
