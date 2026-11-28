# Changelog

## Belum dirilis

- Identitas visual dipasang: lambang MRP Virtual Tour di atas pil layar pembuka, logo Universitas Brawijaya dan FILKOM UB di bawah tombol pembuka dan di dialog Tentang (tinggi sama, pemisah garis tipis), serta favicon baru (32 dan 192 px) dan apple-touch-icon. Berkas di `src/assets/logos/`, semua gambar HTML memakai `.protected-image`. Detail di `docs/ASET.md`.
- README.md dilengkapi berdasarkan dokumen rancangan PA-1 (informasi proyek, objek, tujuan, persona, kebutuhan fungsional beserta statusnya, tim dan jadwal) digabung penjelasan fitur, struktur, cara menjalankan, pengelolaan konten, dan batasan website.
- Foto beranda tidak lagi didahului kotak oranye: placeholder diganti abu netral (`--photo-placeholder`), thumbnail hero dipasang lewat CSS supaya mulai diunduh bersama stylesheet, dan penggantian ke foto penuh menunggu `decode()` selesai. Kartu Pilih Area ikut memakai placeholder netral dan fade-in saat foto siap.
- Proteksi akses gambar sesuai Niconsite Image Access Protection Standard: foto hero, thumbnail kartu area, dan gambar panel info kini berupa `div.protected-image` dengan `background-image`, `role="img"`, dan `aria-label` (bukan `<img>`). Tidak ada "Open image in new tab" atau drag. `user-select: none` dan `-webkit-user-drag: none` aktif, overlay transparan tanpa pointer event. Context menu hanya diblokir di `.protected-image` dan scene panorama (`src/ui/protected-image.js`), bukan global.
- Perbaikan kilasan HTML tanpa gaya saat dibuka atau di-refresh: CSS dipindah dari `import` di `src/main.js` ke tag `<link>` di `index.html` (memblokir render), font Poppins 600 dan 800 di-preload, foto hero mulai diunduh dari HTML, dan layar awal ditentukan dari hash lewat skrip kecil di `<head>` supaya refresh di `#/area` atau `#/tur/...` tidak menampilkan layar pembuka dulu.
- Penyebutan arah mata angin dihapus dari judul titik, label panah, deskripsi pin, dan naskah voice over. Ruang salat kini dibedakan lewat "Putri" dan "Putra". ID titik dan nama file audio/panorama tidak berubah.

## 0.6.0 (voice over)

- Narasi suara untuk 9 titik dan 9 pin info. Narasi titik diputar otomatis saat tiba, narasi pin diputar saat pin dibuka dan berhenti saat panel ditutup. Memulai klip baru menghentikan klip lama.
- Naskah lengkap dan panduan ElevenLabs ada di `docs/NASKAH-VOICE-OVER.md`. Berkas MP3 ditaruh di `public/audio/` dengan nama sesuai judul naskah. Berkas audionya belum dibuat.
- Tombol suara di HUD (aria-pressed, ikon gelombang atau silang) dan di dok VR (label berubah menjadi "Suara mati"). Pilihan hidup atau mati diingat di perangkat.
- Berkas audio yang belum ada tidak menimbulkan galat. Pengguna baru diberi tahu bila ia sendiri yang meminta (mengetuk pin atau menyalakan suara).
- Pemutaran otomatis yang ditolak peramban sebelum ada sentuhan pertama dicoba lagi pada sentuhan berikutnya. Suara dijeda saat tab disembunyikan.
- Ditambah tes `voiceover` (penamaan berkas, kelengkapan naskah, perilaku pemutar).

## 0.5.2 (label dan panah hotspot)

- Label panah dan pin kini sejajar layar kamera (komponen `billboard` di `src/scene/hotspots.js`). Sebelumnya label hanya menghadap titik kepala, sehingga saat pengguna menunduk ke lantai label terlihat tipis dan miring seperti garis.
- Label digambar di atas panah (`renderOrder` dan `depthTest` dimatikan khusus label hotspot) supaya tidak terpotong chevron atau lantai.
- Tekstur label digambar 2x resolusi agar teks tidak pecah. Ukuran di scene tetap sama.
- Panah lantai digambar ulang: tiga chevron simetris dengan jarak sama, kanvas 512 px, kontur gelap lebih tipis, memudar ke belakang. Anisotropi tekstur 8 agar tetap tajam saat dilihat miring.

## 0.5.1 (perapian visual)

- Layar Pembuka: blok teks dan tombol kini benar-benar rata tengah. Penyebabnya `.intro-copy` ber-`max-width` tanpa margin otomatis di kolom flex, sehingga blok menempel ke kiri walau teksnya `text-align: center`.
- Semua style inline di `index.html` dan `modals.js` dipindah ke kelas CSS.
- Warna hover, tekan, scrim, dan garis di atas foto dijadikan token. Dua abu hover (`#2B2B2B`, `#2E2E2E`) disatukan menjadi `--ink-hover`.
- Ketebalan garis memakai `--bw-hairline`, `--bw-thin`, `--bw-medium`. Spasi di luar skala (6 px, 2 px, 96 px, 80 px, 72 px) diganti token `--sp-*`.
- Ukuran ikon, handle sheet, ikon bantuan, titik langkah, dan panah kartu memakai token. Titik langkah kini 8 px (sebelumnya 10 px), aktif 24 px (sebelumnya 28 px).
- Teks lencana lantai di HUD 12 px (sebelumnya 11 px, di luar skala tipografi).
- Pil kini berpadding vertikal 8 px (sebelumnya 6 px).
- Breakpoint potret ponsel 719 px disamakan menjadi 767 px.
- Badan kartu area mengisi tinggi baris grid (`flex: 1`) menggantikan `min-height` 76 px.

## 0.5.0 (rombak UI tahap 3: UI di dalam VR)

- Panel info di dalam scene untuk mode VR: pil lantai, judul, isi, dan tombol Tutup besar. Melayang sekitar 2 m di depan arah pandang saat dibuka, setinggi mata. Panel HTML tetap dipakai di layar biasa.
- Menu area di dalam VR: tab lantai, daftar titik, dan pager otomatis bila satu lantai lebih dari 5 titik (siap untuk 29 titik). Titik yang fotonya belum ada tampil redup berlabel "Segera hadir" dan tidak bisa dipilih.
- Dok di dekat kaki (pitch -50 derajat, jarak 1 m) berisi Kembali dan Menu. Dok mengikuti arah hadap saat kepala tegak, lalu diam saat pengguna menunduk menatap tombolnya.
- Tombol Kembali memakai jejak titik yang dikunjungi (`src/ui/trail.js`), bukan riwayat browser, karena riwayat bisa berisi layar HTML yang tidak terlihat di VR.
- Notifikasi singkat di dalam scene menggantikan toast HTML di VR. Nama ruang disebut saat tiba di titik baru dan saat masuk VR.
- Panel VR bersifat modal: hotspot di belakangnya disembunyikan dan diabaikan sampai panel ditutup.
- UI HTML (HUD, panel info, modal, toast) disembunyikan saat masuk VR lewat kelas `is-vr`.
- Teks WebGL tetap memakai Poppins lewat kanvas, jadi atlas font MSDF yang direncanakan tidak diperlukan.
- Ditambah tes `vr-layout` dan `trail`.

## 0.4.0 (rombak UI tahap 2: hotspot)

- Panah pindah ruang berupa tiga chevron yang rebah di lantai, mengarah ke tujuan, dengan kontur gelap agar terbaca di lantai terang maupun gelap. Tidak lagi melayang di tengah pandangan.
- Pin info berupa cincin "i" setinggi mata (pitch 0 sampai 8 derajat dari horizon), selalu menghadap kamera. Judul dan nama tujuan muncul sebagai pil saat disentuh atau ditatap.
- Posisi hotspot berbasis arah (`yaw`, `dist`, `pitch`) menggantikan koordinat `pos`. Nilai awal dikonversi dari koordinat lama dan dikoreksi lewat tinjauan visual (pin menara dan mihrab dipindah).
- Teks label di dalam scene digambar dengan Poppins lewat kanvas, jadi font sama dengan UI.
- Kursor: mouse dan sentuhan di layar biasa, kursor tatap (fuse 1,5 detik) hanya di mode VR. Cincin kursor tidak lagi muncul di desktop.
- Mode kalibrasi `?debug`: titik silang, pembacaan yaw, pitch, dan jarak lantai langsung, serta tombol salin. Panduan di `docs/KALIBRASI.md`.
- Denyut panah dan pin berhenti bila pengguna memilih pengurangan gerak.
- Hotspot lama dibersihkan dari memori GPU saat pindah titik.
- Teks Bantuan kembali memakai istilah "panah di lantai" dan "pin i".
- Ditambah tes `placement`, tes data hotspot diperbarui ke format baru.

## 0.3.0 (rombak UI tahap 1: DNA desain)

- Desain mengikuti DNA di `docs/referensi/dna-desain.html` (monokrom, Poppins, pil, foto tetap berwarna). Rinciannya di `docs/DESIGN.md`.
- Layar Pembuka dan Pilih Area baru. Pilih Area memakai tab lantai (Eksterior, Lantai 1, Lantai 2, Bawah Tanah).
- HUD tur baru: pil lokasi, ikon Menu, Bantuan, Layar penuh (disembunyikan bila browser tidak mendukung), dan petunjuk geser yang hilang setelah pengguna berinteraksi.
- Panel informasi jadi bottom sheet atau kartu samping tanpa scrim. Bantuan jadi onboarding 3 langkah. Tentang dirapikan.
- Rute hash (`#/`, `#/area`, `#/tur/<id>`) sehingga tombol Back, refresh, dan tautan ke satu titik berfungsi.
- Font Poppins 400, 600, 800 (subset latin, lisensi OFL) disimpan di `src/assets/fonts/`, tanpa CDN.
- Kartu dengan foto yang belum ada ditandai "Segera hadir" dan tidak bisa dibuka.
- Warna hotspot sementara disesuaikan ke monokrom. Bentuk panah lantai dan pin info menyusul di tahap 2.
- Ditambah tes `floors` dan `router`.

## 0.2.0 (tahap 1: fondasi)

- Pindah ke Vite + A-Frame 1.6.0 (npm), tanpa mengubah alur aplikasi.
- Kode dipecah jadi modul: data, scene, UI.
- Id titik diganti dari kode foto (mis. `2188`) ke nama bermakna (mis. `halaman-depan`).
- Foto dinamai ulang, diubah ke 4096x2048, dan dibuat thumbnail 480x240.
- Tekstur panorama dimuat per titik. Sembilan tag `img` di HTML dihapus.
- Ditambah tes data tur (vitest) dan skrip `npm run verify`.
- Folder `assets/` lama diganti `public/panorama/`.
