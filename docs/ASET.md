# Aset Panorama

Semua file di `public/panorama/` berukuran 4096x2048 (WEBP, kualitas 82). Thumbnail 480x240 ada di `thumb/` dengan nama sama.
Sumber: foto 5760x2880 hasil konversi tim. Foto asli kamera tetap disimpan di luar repo.

## Logo dan ikon

Semua di `src/assets/logos/`. Dimuat lewat CSS sebagai elemen `.protected-image`, kecuali ikon di `<head>`.

| File | Ukuran | Dipakai di |
| --- | --- | --- |
| `mrp-mark.webp` | 217x192 | Lambang di atas pil layar pembuka (tampil 64 px tinggi, 3x) |
| `mrp-logo.webp` | 477x480 | Logo lengkap dengan teks, untuk README. Belum dipakai di halaman karena judul pembuka sudah memuat teks yang sama |
| `ub.webp`, `filkom.webp` | 119x120, 376x120 | Logo UB dan FILKOM di bawah tombol pembuka dan di dialog Tentang (tampil 32 px tinggi, 3x) |
| `favicon-32.png`, `favicon-192.png` | 32 dan 192 px | Favicon tab dan ikon besar |
| `apple-touch-icon.png` | 180x180 | Ikon layar utama iOS, latar `#F8F8F8` karena iOS tidak mendukung transparan |

Sumber: logo MRP Virtual Tour dan favicon buatan tim (WEBP transparan), logo UB dan FILKOM dari berkas resmi yang diberikan tim. Margin transparan dipangkas. Lambang `mrp-mark` adalah logo lengkap tanpa baris teks.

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
