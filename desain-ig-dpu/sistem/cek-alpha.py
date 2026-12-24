"""Pemeriksaan alpha channel template Live Report: setiap area foto harus alpha 0."""
import json, os, sys
import numpy as np
from PIL import Image
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'output', 'live-report', 'template'); gagal = 0
for id, sel in json.load(open(f'{D}/sel-foto.json')).items():
    im = Image.open(f'{D}/{id}.png'); a = np.array(im)[..., 3]; ok = im.mode == 'RGBA' and im.size == (1080, 1920); out = []
    for i, (x, y, w, h) in enumerate(sel):
        c = a[y:y+h, x:x+w]; v = (c == 0).mean(); inti = a[y+max(0, 490-y):min(y+h, 1370), x+3:x+w-3]
        ok &= bool((inti == 0).all()); out.append(f'foto {i+1}: {v:.0%} terbuka')
    luar = a[1480:, :]; ok &= bool((luar == 255).all()); gagal += not ok
    print('OK ' if ok else 'GAGAL', id, im.mode, im.size, '|', ', '.join(out), f'| total transparan {(a==0).mean():.0%}')
sys.exit(gagal > 0)
