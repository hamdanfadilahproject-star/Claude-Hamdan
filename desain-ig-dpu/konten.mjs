// Isi seluruh desain. Ubah teks di sini lalu jalankan: node buat.mjs <id>
// mode A = dokumentasi nyata (wajib foto asli), mode B = grafis/edukasi/kampanye (ilustrasi boleh)
// *teks* = kata yang diberi warna aksen. gambar: 'jalan' (ilustrasi) atau {foto:'foto/nama.jpg', fokus:'50% 40%'}
// Teks dalam [kurung siku] dan angka 00 adalah isian contoh: WAJIB diganti dengan data resmi sebelum tayang.
const TGL='[Hari, tanggal]', LOK='[Lokasi]';
export default [
 // ---------- FEED: 20 kategori ----------
 {id:'feed-01-kegiatan',mode:'A',format:'feed',layout:'editorial',label:'Kegiatan Dinas',judul:'[Nama kegiatan]',sub:'[Satu kalimat: apa kegiatannya, siapa yang terlibat, dan manfaatnya bagi warga.]',tanggal:TGL,lokasi:LOK,gambar:'kota'},
 {id:'feed-02-lapangan',mode:'A',format:'feed',layout:'dokumentasi',label:'Dokumentasi Lapangan',judul:'Pekerjaan [nama pekerjaan] di [lokasi]',sub:'[Keterangan singkat pekerjaan yang terlihat pada foto.]',tanggal:TGL,lokasi:LOK,galeri:['lapangan','jalan','drainase']},
 {id:'feed-03-progres',mode:'A',format:'feed',layout:'progres',label:'Progres Pembangunan',judul:'[Nama paket pekerjaan]',sub:'Posisi per [tanggal]',angka:'00',tanggal:'[Tahun anggaran]',lokasi:LOK,gambar:'lapangan'},
 {id:'feed-04-jalan-jembatan',mode:'A',format:'feed',layout:'sinematik',label:'Jalan dan Jembatan',judul:'Pemeliharaan Jembatan [nama jembatan]',sub:'[Jadwal pekerjaan dan pengaturan lalu lintas yang perlu diketahui pengguna jalan.]',tanggal:TGL,lokasi:LOK,gambar:'jembatan'},
 {id:'feed-05-drainase',mode:'B',format:'feed',layout:'penampang',label:'Drainase dan Pengendalian Banjir',judul:'Sedimen membuat saluran cepat penuh',sub:'Endapan di dasar saluran mengurangi ruang air. Karena itu saluran perlu dikeruk secara berkala.',bagian:['Endapan sedimen','Ruang aliran air','Dinding saluran'],gambar:'drainase'},
 {id:'feed-06-sumber-daya-air',mode:'B',format:'feed',layout:'editorial',nada:'navy',label:'Sumber Daya Air',judul:'Menampung air, menahan banjir',sub:'Bendali menahan sebagian air hujan di hulu, lalu melepasnya perlahan agar saluran di hilir tidak langsung penuh.',gambar:'sda'},
 {id:'feed-07-bangunan-gedung',mode:'B',format:'feed',layout:'korporat',label:'Bangunan Gedung',judul:'Gedung andal, warga aman',sub:'Empat syarat keandalan bangunan gedung:',poin:['Keselamatan','Kesehatan','Kenyamanan','Kemudahan'],gambar:'gedung'},
 {id:'feed-08-edukasi',mode:'B',format:'feed',layout:'tebal',label:'Edukasi Infrastruktur',judul:'Musuh utama jalan aspal: *air*',sub:'Genangan meresap lewat retakan dan melemahkan lapisan di bawah aspal.',gambar:'jalan'},
 {id:'feed-09-infografis',mode:'B',format:'feed',layout:'grafik',label:'Data Pembangunan',judul:'[Judul data, misalnya panjang jalan ditangani]',sub:'Contoh grafik. Ganti seluruh angka dengan data resmi.',satuan:' km',batang:[['[Kecamatan A]',50],['[Kecamatan B]',40],['[Kecamatan C]',30],['[Kecamatan D]',20],['[Kecamatan E]',10]],tanggal:'Sumber: [bidang]',lokasi:'[Tahun data]'},
 {id:'feed-10-pengumuman',mode:'B',format:'feed',layout:'minimal',label:'Pengumuman Resmi',judul:'[Pokok pengumuman]',sub:'[Penjelasan singkat dalam satu atau dua kalimat.]',data:[['Tanggal','[Hari, tanggal]'],['Waktu','[00.00–00.00 WITA]'],['Lokasi','[Nama tempat]'],['Narahubung','[Kontak resmi]']]},
 {id:'feed-11-hari-bakti-pu',mode:'B',format:'feed',layout:'ucapan',pembuka:'Selamat memperingati',judul:'Hari Bakti *PU*',sub:'Terima kasih kepada seluruh insan pekerjaan umum yang bekerja membangun negeri.',tanggal:'3 Desember',gambar:'jembatan'},
 {id:'feed-12-keagamaan',mode:'B',format:'feed',layout:'ucapan',nada:'biru',pembuka:'Selamat Hari Raya',judul:'Natal',sub:'Semoga damai dan sukacita Natal menyertai kita semua.',tanggal:'25 Desember 2026',ornamen:'bintang',gambar:'kota'},
 {id:'feed-13-kebersihan',mode:'B',format:'feed',layout:'tebal',nada:'putih',label:'Kebersihan Lingkungan',judul:'Saluran bukan tempat *sampah*',sub:'Buang sampah pada tempatnya agar air hujan mengalir lancar.',gambar:'bersih'},
 {id:'feed-14-antikorupsi',mode:'B',format:'feed',layout:'tebal',nada:'navy',ukuran:168,label:'Kampanye Antikorupsi',judul:'Tolak.\nCatat.\n*Laporkan.*',sub:'Layanan Dinas PU tidak memerlukan imbalan. Laporkan setiap permintaan gratifikasi melalui kanal pengaduan resmi.'},
 {id:'feed-15-pelayanan',mode:'B',format:'feed',layout:'langkah',label:'Pelayanan Publik',judul:'Cara menyampaikan laporan',sub:'Laporkan jalan rusak atau saluran tersumbat.',langkah:[['Foto kondisi di lokasi','Ambil dari tempat yang aman'],['Catat alamatnya','Sertakan patokan yang mudah dikenali'],['Kirim ke kanal resmi','[Nomor atau tautan kanal pengaduan]'],['Simpan bukti laporan','Gunakan untuk memantau tindak lanjut']]},
 {id:'feed-16-kepala-dinas',mode:'A',format:'feed',layout:'korporat',nada:'biru',label:'Agenda Kepala Dinas',judul:'[Judul kegiatan Kepala Dinas]',sub:'“[Kutipan pernyataan resmi yang sudah disetujui.]”',poin:['[Nama lengkap dan gelar]\nKepala Dinas Pekerjaan Umum'],tanggal:TGL,lokasi:LOK,gambar:'sosok'},
 {id:'feed-17-rapat',mode:'A',format:'feed',layout:'dokumentasi',nada:'putih',label:'Rapat dan Koordinasi',judul:'Rapat koordinasi [pokok bahasan]',sub:'[Hasil atau kesepakatan utama rapat.]',tanggal:TGL,lokasi:LOK,galeri:['rapat','gedung','kota']},
 {id:'feed-18-program-kerja',mode:'B',format:'feed',layout:'langkah',nada:'navy',label:'Program Kerja',judul:'Prioritas [tahun]',sub:'[Pengantar singkat program prioritas.]',langkah:[['[Program pertama]','[Sasaran atau lokasi]'],['[Program kedua]','[Sasaran atau lokasi]'],['[Program ketiga]','[Sasaran atau lokasi]'],['[Program keempat]','[Sasaran atau lokasi]']]},
 {id:'feed-19-sebelum-sesudah',mode:'A',format:'feed',layout:'bandingkan',label:'Sebelum dan Sesudah',judul:'Penanganan [nama ruas atau saluran]',sub:'[Jenis pekerjaan, volume, dan waktu pelaksanaan.]',tanggal:TGL,lokasi:LOK,sebelum:'kosong',sesudah:'kosong'},
 {id:'feed-20-capaian',mode:'B',format:'feed',layout:'capaian',label:'Capaian Kinerja',judul:'Capaian Dinas PU [tahun]',sub:'Ganti seluruh angka dengan data resmi.',angka:[['00 km','Jalan ditangani','[Keterangan singkat]'],['00 km','Saluran dinormalisasi','[Keterangan singkat]'],['00','Laporan ditindaklanjuti','[Keterangan singkat]']]},
 // ---------- STORY ----------
 {id:'story-01-kegiatan',mode:'A',format:'story',layout:'foto',label:'Kegiatan Dinas',judul:'[Nama kegiatan]',sub:'[Satu kalimat ringkas tentang kegiatan.]',tanggal:TGL,lokasi:LOK,gambar:'kota'},
 {id:'story-02-lapangan',mode:'A',format:'story',layout:'penuh',label:'Dari Lapangan',judul:'[Pekerjaan yang sedang berjalan]',sub:'[Keterangan singkat foto.]',tanggal:TGL,lokasi:LOK,gambar:'lapangan'},
 {id:'story-03-pengumuman',mode:'B',format:'story',layout:'daftar',label:'Pengumuman Resmi',judul:'[Pokok pengumuman]',sub:'[Penjelasan satu kalimat.]',data:[['Tanggal','[Hari, tanggal]'],['Waktu','[00.00–00.00 WITA]'],['Lokasi','[Nama tempat]']]},
 {id:'story-04-edukasi',mode:'B',format:'story',layout:'tebal',label:'Tahukah Anda?',judul:'Jalan rusak bermula dari *air*',sub:'Genangan meresap lewat retakan dan melemahkan lapisan di bawah aspal.',gambar:'jalan'},
 {id:'story-05-polling',mode:'B',format:'story',layout:'polling',label:'Suara Warga',judul:'Saluran di sekitar rumah Anda lancar saat hujan?',sub:'Pilih jawaban Anda di bawah.',stiker:'[Pasang stiker polling di sini]'},
 {id:'story-06-sebelum-sesudah',mode:'A',format:'story',layout:'bandingkan',label:'Sebelum dan Sesudah',judul:'[Nama ruas atau saluran]',sebelum:'kosong',sesudah:'kosong'},
 {id:'story-07-progres',mode:'A',format:'story',layout:'progres',label:'Per [tanggal]',judul:'[Nama paket pekerjaan]',angka:'00',gambar:'jembatan'},
 {id:'story-08-ucapan',mode:'B',format:'story',layout:'ucapan',nada:'biru',pembuka:'Selamat Hari Raya',judul:'Natal',sub:'Semoga damai dan sukacita Natal menyertai kita semua.',tanggal:'25 Desember 2026',ornamen:'bintang',gambar:'kota'},
 {id:'story-09-repost',mode:'B',format:'story',layout:'repost',judul:'Baca unggahan terbaru',dariFeed:'feed-05-drainase'},
 {id:'story-10-pelayanan',mode:'B',format:'story',layout:'daftar',nada:'navy',label:'Pelayanan Publik',judul:'Jam layanan',sub:'[Nama layanan atau loket]',data:[['Senin sampai Kamis','[00.00–00.00 WITA]'],['Jumat','[00.00–00.00 WITA]'],['Kanal resmi','[Nomor atau tautan]']]},
 // ---------- COVER REELS ----------
 {id:'reels-01-dokumentasi',mode:'A',format:'reels',layout:'sinema',label:'Dokumentasi Kegiatan',judul:'[Nama kegiatan]',gambar:'kota'},
 {id:'reels-02-progres',mode:'A',format:'reels',layout:'bingkai',label:'Progres Pembangunan',judul:'Sampai mana *pekerjaannya?*',gambar:'lapangan'},
 {id:'reels-03-edukasi',mode:'B',format:'reels',layout:'blok',label:'Edukasi Infrastruktur',judul:'Kenapa jalan *berlubang?*',gambar:'jalan'},
 {id:'reels-04-informasi-publik',mode:'B',format:'reels',layout:'blok',nada:'putih',label:'Informasi Publik',judul:'Cara lapor *jalan rusak*',gambar:'gedung'},
 {id:'reels-05-lapangan',mode:'A',format:'reels',layout:'sinema',label:'Kegiatan Lapangan',judul:'Sehari di *lapangan*',gambar:'lapangan'},
 {id:'reels-06-kampanye',mode:'B',format:'reels',layout:'blok',nada:'navy',label:'Kampanye',judul:'Jaga saluran, *cegah banjir*',gambar:'bersih'},
 {id:'reels-07-sinematik',mode:'A',format:'reels',layout:'sinema',label:'Video Sinematik',judul:'Membangun *Balikpapan*',gambar:'jembatan'},
 {id:'reels-08-kepala-dinas',mode:'A',format:'reels',layout:'bingkai',nada:'navy',label:'Kepala Dinas',judul:'[Topik pernyataan]',gambar:'sosok'},
 {id:'reels-09-drainase',mode:'B',format:'reels',layout:'bingkai',label:'Drainase',judul:'Ke mana air hujan *mengalir?*',gambar:'drainase'},
 {id:'reels-10-sumber-daya-air',mode:'B',format:'reels',layout:'bingkai',nada:'navy',label:'Sumber Daya Air',judul:'Cara bendali *bekerja*',gambar:'sda'},
 {id:'feed-21-natal-2026',mode:'B',format:'feed',layout:'natal',pembuka:'Selamat Hari Raya',judul:'Natal',sub:'Semoga damai dan sukacita Natal menyertai kita semua.',tanggal:'25 Desember 2026'},
 {id:'story-11-natal-2026',mode:'B',format:'story',layout:'natal',pembuka:'Selamat Hari Raya',judul:'Natal',sub:'Semoga damai dan sukacita Natal menyertai kita semua.',tanggal:'25 Desember 2026'},
 {id:'feed-22-natal-2026-foto',mode:'B',format:'feed',layout:'ucapan-foto',gambar:{foto:'foto/natal-feed.jpg'},pembuka:'Selamat Hari Raya',judul:'Natal',sub:'Semoga damai dan sukacita Natal menyertai kita semua.',tanggal:'25 Desember 2026'},
 {id:'story-12-natal-2026-foto',mode:'B',format:'story',layout:'ucapan-foto',gambar:{foto:'foto/natal-story.jpg'},pembuka:'Selamat Hari Raya',judul:'Natal',sub:'Semoga damai dan sukacita Natal menyertai kita semua.',tanggal:'25 Desember 2026'},
];
