# Aset Panorama

Semua file di `public/panorama/` berukuran 4096x2048 (WEBP, kualitas 82). Thumbnail 480x240 ada di `thumb/` dengan nama sama.
Sumber: foto 5760x2880 hasil konversi tim. Foto asli kamera tetap disimpan di luar repo.

## Logo

`src/assets/logos/`: `ub.webp` (119x120) dan `filkom.webp` (376x120) untuk tampil setinggi 48 px (pembuka) dan 32 px (dialog Tentang) dengan ketajaman 3x, serta `ub-favicon.png` (64x64). Dibuat dari logo resmi yang diberikan tim (PNG transparan), margin transparan dipangkas. Dimuat lewat CSS (`.brand-logo`) sebagai elemen terlindungi.

## Audio voice over

Berkas MP3 di `public/audio/`, 18 file (9 narasi titik dan 9 narasi pin). Nama dan teksnya ada di `NASKAH-VOICE-OVER.md`. Status: belum dibuat.

## Titik aktif (9, ada di menu)

| Kode foto | File | Id di data | Catatan |
| --- | --- | --- | --- |
| GS__2188 | ext-01-halaman-depan.webp | halaman-depan | Nama file asli tim: halaman_selatan |
| GS__2197 | l1-01-teras-pintu-utama.webp | teras-utama | Nama file asli tim: teras_utama |
| GS__2186 | l1-02-lobi-dalam.webp | lobi-dalam | **FILE BELUM ADA**, tidak termasuk di assets.zip |
| GS__2187 | l1-03-salat-selatan-putri.webp | salat-selatan | Nama file asli tim: salat_wanita |
| GS__2212 | l1-04-salat-utara-putra.webp | salat-utara | Nama file asli tim: salat_pria |
| GS__2201 | l1-05-area-wudhu.webp | area-wudhu | Nama file asli tim: area_wudhu_pria |
| GS__2189 | l2-01-balkon-saf.webp | balkon-saf | Nama mengikuti README PA-2, belum dicek lapangan |
| GS__2191 | l2-02-balkon-void.webp | balkon-void | Nama file asli tim: balkon_lt2 |
| GS__2216 | ug-01-aula-diskusi.webp | aula-diskusi | Nama file asli tim: underground_fasilitas_diskusi_dan_pengajian |

## Belum dipetakan (20, belum ada di menu)

Nama file `gs-NNNN.webp`. Kolom kesan hanya dugaan dari tampilan foto, belum diverifikasi di lokasi.

| File | Kesan dari foto |
| --- | --- |
| gs-2190, gs-2192 | Aula berlantai mengilap dengan dinding bata, mirip ruang balkon Lt. 2 |
| gs-2193, gs-2196 | Koridor dengan jendela besar dan lantai hitam-putih |
| gs-2194 | Ruang salat berkarpet bermotif dengan tiang kayu |
| gs-2195, gs-2199 | Tangga dengan pagar |
| gs-2198, gs-2209, gs-2214 | Area pintu utama berkarpet merah dari sudut berbeda |
| gs-2200 | Koridor panjang berdinding pualam |
| gs-2202, gs-2203, gs-2205, gs-2206, gs-2207 | Selasar beratap di sisi bangunan |
| gs-2204 | Pintu kaca gelap tanpa karpet merah |
| gs-2210, gs-2215 | Halaman depan dari sudut lain |
| gs-2211, gs-2213 | Ruang salat berkarpet krem |

## Hilang atau ganda

- GS__2186 (lobi dalam) dan GS__2208 tidak ada di assets.zip.
- Tujuh file bernama deskriptif di assets.zip identik dengan versi GS__ (isi sama), sehingga hanya satu salinan yang dipakai.
