---
name: desain-ig-dpu
description: Membuat desain Instagram (Feed, Story, Cover Reels) resmi Dinas Pekerjaan Umum Kota Balikpapan dengan brand system terkunci. Pakai setiap kali diminta "buatkan Feed/Story/Cover Reels/infografis/ucapan ..." untuk Dinas PU, atau saat pengguna mengirim foto dokumentasi Dinas PU.
---
# Desain Instagram Dinas PU Kota Balikpapan

Semua ada di `desain-ig-dpu/`. Kerjakan hanya saat diminta; jangan riset atau membuat konten tanpa perintah.

## Langkah
1. **Tentukan mode.** Ada foto dari pengguna, atau topiknya kegiatan/pekerjaan/progres/rapat/Kepala Dinas/sebelum–sesudah → `mode:'A'` (foto asli wajib). Edukasi, kampanye, ucapan, pengumuman, infografis → `mode:'B'`.
2. **Bila ada foto:** lihat semuanya, tentukan objek utama dan foto terbaik. Salin ke `foto/asli/`, jalankan `python3 sistem/olah-foto.py foto/asli/<file>` (sebelum–sesudah: tambah `--pasangan`). Skrip menyarankan format, layout, dan titik fokus; putuskan sendiri setelah melihat fotonya.
3. **Pilih layout** (tabel di bawah) sesuai orientasi foto dan jumlah informasi, jangan satu template untuk semua.
4. **Tambah entri** di `konten.mjs` dengan id baru (`feed-21-...`). Contoh foto: `gambar:{foto:'foto/x-olah.jpg', fokus:'50% 40%'}`.
5. **Render:** `node buat.mjs <id>` (QC otomatis: logo, proporsi, kanal, area aman, tumpang tindih). Lihat PNG-nya, pastikan judul dan logo tidak menutupi wajah atau objek pekerjaan. Hanya serahkan yang berstatus SIAP TAYANG.
6. **Versi edit Canva:** `npm i` sekali, lalu `node ekspor-pptx.mjs <id>`. Kirim PNG dan PPTX.

## Layout
| Format | Layout | Cocok untuk |
|---|---|---|
| feed | editorial | satu foto mendatar + penjelasan |
| feed | sinematik | satu foto tegak atau drone yang kuat |
| feed | korporat | foto tegak, tokoh, atau gedung; ada poin |
| feed | dokumentasi | 2 atau 3 foto (`galeri`) |
| feed | progres | persentase realisasi (`angka`) |
| feed | bandingkan | `sebelum`, `sesudah` |
| feed | minimal | pengumuman (`data`: pasangan label–isi) |
| feed | tebal | satu pernyataan kampanye atau edukasi |
| feed | grafik, capaian, langkah, penampang | data, angka, tahapan, penjelasan saluran |
| feed | ucapan | hari besar (`ornamen`: bintang, bulan, atau kosong) |
| story | foto, penuh, daftar, tebal, polling, bandingkan, progres, ucapan, repost | |
| reels | sinema (foto tegak), bingkai (foto mendatar), blok (ilustrasi) | |

`nada`: terang, putih, navy, biru. Ilustrasi: jembatan, jalan, drainase, sda, gedung, kota, lapangan, rapat, bersih.

## Aturan yang tidak boleh dilanggar
- Enam elemen identitas selalu ada: logo Pemkot asli, tulisan DINAS PEKERJAAN UMUM KOTA BALIKPAPAN, BerAKHLAK putih, Balikpapan Nyaman putih, @dpu_balikpapan, dpu.balikpapan.go.id. Pakai `Kop`, `Kaki`, `Pendukung`; jangan buat ulang atau mengubah logo.
- Jangan mengarang fakta, angka, tanggal, nama, atau kutipan. Yang belum diketahui ditanyakan, atau dibiarkan dalam [kurung siku].
- Foto: hanya koreksi non-generatif. Jangan menambah, menghapus, atau merekonstruksi objek.
- Visual AI tidak boleh tampil sebagai dokumentasi. Bila tampak seperti proyek nyata, beri tanda "Ilustrasi".
- Bahasa Indonesia baku, kalimat singkat, kapital di awal kalimat saja.
