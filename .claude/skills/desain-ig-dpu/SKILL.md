---
name: desain-ig-dpu
description: Membuat desain Instagram (Feed, Story, Cover Reels, Live Report Harian) resmi Dinas Pekerjaan Umum Kota Balikpapan dengan brand system terkunci. Pakai setiap kali diminta "buatkan Feed/Story/Cover Reels/Live Report/infografis/ucapan ..." untuk Dinas PU, atau saat pengguna mengirim foto dokumentasi Dinas PU.
---
# Desain Instagram Dinas PU Kota Balikpapan

Semua ada di `desain-ig-dpu/`. Kerjakan hanya saat diminta; jangan riset atau membuat konten tanpa perintah.

## Langkah
1. **Tentukan mode.** Ada foto dari pengguna, atau topiknya kegiatan/pekerjaan/progres/rapat/Kepala Dinas/sebelum–sesudah → `mode:'A'` (foto asli wajib). Edukasi, kampanye, ucapan, pengumuman, infografis → `mode:'B'`.
2. **Bila ada foto:** lihat semuanya, tentukan objek utama dan foto terbaik. Salin ke `foto/asli/`, jalankan `python3 sistem/olah-foto.py foto/asli/<file>` (sebelum–sesudah: tambah `--pasangan`). Skrip menyarankan format, layout, dan titik fokus; putuskan sendiri setelah melihat fotonya.
3. **Pilih layout** (tabel di bawah) sesuai orientasi foto dan jumlah informasi, jangan satu template untuk semua.
4. **Tambah entri** di `konten.mjs` dengan id baru (`feed-21-...`). Contoh foto: `gambar:{foto:'foto/x-olah.jpg', fokus:'50% 40%'}`.
5. **Render:** `node buat.mjs <id>` (QC otomatis: logo, proporsi, kanal, area aman, tumpang tindih). Lihat PNG-nya, pastikan judul dan logo tidak menutupi wajah atau objek pekerjaan. Hanya serahkan yang berstatus SIAP TAYANG.
6. **Hasil akhir: PNG saja.** Jangan mengirim PPTX kecuali pengguna memintanya. **Versi editable ditaruh di Canva pengguna**, kirim tautannya: unggah tiap lapisan gambar (`create-upload-url`), susun dengan `edit-design-v2` (koordinat dari `layout.mjs`), lalu bandingkan thumbnail dengan PNG. Unggahan langsung menolak PPTX. Plus Jakarta Sans tidak ada di daftar font alat Canva, jadi teks memakai Inter. Bidang dan garis transparan kehilangan opasitas saat diimpor: setel ulang.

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
| feed, story | ucapan-foto | ucapan dengan foto penuh, ruang teks kiri atas (contoh komposit: `sistem/komposit-natal.py`; foto stok berlisensi bebas, file mentah tidak di-commit) |
| feed, story | ucapan-lapis | ucapan latar putih dari gambar kiriman yang dipisah menjadi lapisan (`sistem/lapis-natal.py`), kop dan teks di tengah |
| feed, story | ucapan-jendela | angka tahun sebagai jendela foto kota + pekerja (`sistem/komposit-tahun-baru.py`; foto stok Burst, mentahnya tidak di-commit) |
| feed, story | ucapan-blok | adegan 3D balok beton + crane, teks kiri atas (`sistem/blok-2027.py`, Blender; model buatan sendiri) |
| feed, story | natal | ucapan Natal: pohon dari jalan berkelok (`sistem/natal.mjs`) |
| feed | ucapan | hari besar (`ornamen`: bintang, bulan, atau kosong) |
| story | foto, penuh, daftar, tebal, polling, bandingkan, progres, ucapan, repost | |
| reels | sinema (foto tegak), bingkai (foto mendatar), blok (ilustrasi) | |

**Identitas ringkas (arahan pengguna 1 Januari 2027, mengikuti feed akun):** logo instansi kecil kiri atas dan logo pendukung kecil kanan atas (`KopRingkas`), bagian bawah hanya satu baris Instagram + situs (`KanalBaris`), tanpa pita, garis emas, atau hiasan bersudut. Pakai ini untuk desain baru; `Kop` + `Kaki` hanya untuk desain lama.

`nada`: terang, putih, navy, biru. Ilustrasi: jembatan, jalan, drainase, sda, gedung, kota, lapangan, rapat, bersih.

## Caption
Hashtag utama wajib di setiap caption, ejaan persis: `#Balikpapan #BalikpapanNyaman #WeLoveBalikpapan #PUnyaBPN`. Hashtag tema (mis. hari besar) boleh ditambahkan setelahnya.

## Live Report Harian (Story 1080 × 1920)
Pengguna mengirim foto lapangan. Tunggu perintah.
**Lokasi:** jangan menebak, mengarang, atau membaca lokasi dari foto/metadata. Bila pengguna memberi nama lokasi, masukkan persis: ejaan, singkatan, dan huruf besar-kecil tidak diubah. Bila tidak diberi, biarkan kolom kosong (tanpa `--lokasi`) dan tawarkan untuk mengisinya setelah pengguna memberi nama lokasi.
1. Lihat semua foto, pilih yang terbaik (paling banyak 4), olah dengan `olah-foto.py`.
2. `node buat-live.mjs --lokasi "..." --foto foto/a-olah.jpg foto/b-olah.jpg --fokus "50% 40%" "50% 60%"`. Foto pertama menjadi foto utama. Layout dipilih otomatis; ganti dengan `--layout`.
3. Layout: `satu`, `dua-tegak`, `dua-mendatar`, `tiga` (sel sangat lebar 3,5:1, hanya untuk panorama), `utama` (1 besar + 2 kecil, pilihan umum untuk 3 foto), `empat`.
4. Lihat PNG di `output/live-report/harian/`. Atur `--fokus` sampai objek pekerjaan tidak terpotong; pada `satu`, kop menutup y 246–484. Lalu kirim.
5. Versi editable, bila diminta: taruh di Canva (aturan 6).
Template kosong: `node buat-live.mjs`, lalu wajib `python3 sistem/cek-alpha.py`.

## Aturan yang tidak boleh dilanggar
- Enam elemen identitas selalu ada: logo Pemkot asli, tulisan DINAS PEKERJAAN UMUM KOTA BALIKPAPAN, BerAKHLAK putih, Balikpapan Nyaman putih, @dpu_balikpapan, dpu.balikpapan.go.id. Pakai `Kop`, `Kaki`, `Pendukung`; jangan buat ulang atau mengubah logo.
- Hierarki logo: Pemkot dan nama instansi dominan; BerAKHLAK dan Balikpapan Nyaman kecil (260 dan 124 px pada kanvas 1080). Jangan samakan ukuran ketiganya, jangan ulang logo dalam satu desain. Foto dan konten tetap fokus utama.
- Jangan mengarang fakta, angka, tanggal, nama, atau kutipan. Yang belum diketahui ditanyakan, atau dibiarkan dalam [kurung siku].
- Foto: hanya koreksi non-generatif. Jangan menambah, menghapus, atau merekonstruksi objek.
- Visual AI tidak boleh tampil sebagai dokumentasi. Bila tampak seperti proyek nyata, beri tanda "Ilustrasi".
- Bahasa Indonesia baku, kalimat singkat, kapital di awal kalimat saja.
