# Desain Instagram Dinas PU Kota Balikpapan

- `output/brand-design-system.pdf`: panduan warna, huruf, grid, logo, foto
- `output/feed`, `output/story`, `output/reels`: PNG 1080 px
- `output/live-report`: template Live Report transparan, master SVG, contoh
- `output/editable`: PPTX dengan elemen terpisah, untuk diimpor ke Canva
- `output/grid-preview.png`: pratinjau profil 3 kolom
- `logo/`: logo siap pakai; `logo/asli/`: file asli
- `konten.mjs`: isi semua desain

```
node buat.mjs feed-03        # render satu desain (tambah --2x untuk 2160 px)
node ekspor-pptx.mjs feed-03 # versi Canva
node buat-panduan.mjs        # panduan dan grid
```
Perlu Node dan Playwright; ekspor PPTX perlu `npm i`; olah foto perlu Python dengan Pillow, NumPy, dan (untuk logo) SciPy.
