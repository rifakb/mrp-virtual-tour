# DNA Desain UI

Sumber: slide laporan P2 (font Poppins, monokrom) yang diterjemahkan menjadi `referensi/dna-desain.html`.
File referensi itu adalah acuan visual. Kode produksi ada di `src/styles/`.

## Aturan

- Semua elemen UI monokrom. Semua foto (panorama, thumbnail, hero) dan logo institusi (UB, FILKOM) tetap berwarna asli, tidak diubah warnanya.
- Label di atas foto selalu memakai pil solid, bukan teks lepas, supaya terbaca di foto terang maupun gelap.
- Fungsi dibedakan lewat bentuk dan label, tidak bergantung pada warna.
- Judul kapital, berat 800, rapat tapi tidak bersentuhan. Dipakai hanya untuk judul layar.
- Area sentuh minimal 44 px. Fokus papan ketik selalu terlihat. `prefers-reduced-motion` dihormati.

## Token (src/styles/base.css)

| Token | Nilai |
| --- | --- |
| `--bg` | `#F8F8F8` |
| `--ink` | `#171717` |
| `--ink-2` | `#525252` |
| `--pill-off` | `#CFCFCF` |
| `--surface-on-photo` | `rgba(23, 23, 23, 0.88)` |
| Spasi | 4, 8, 12, 16, 24, 32, 48, 64, 96 px (`--sp-*`) |
| Garis | `--bw-hairline` 1 px, `--bw-thin` 1,5 px, `--bw-medium` 2 px |
| Tata letak | `--container-max` 1200 px, `--gutter` 24 px |
| Interaksi | `--ink-hover`, `--ink-pressed`, `--tint-hover`, `--tint-pressed`, `--scrim` |
| Garis di atas foto | `--line-on-photo`, `--line-on-photo-strong`, `--line-on-photo-hover` |
| Ikon dan fokus | `--icon-md` 20 px, `--icon-sm` 16 px, `--focus-offset` 2 px |
| Radius | pil 999 px, kartu dan sheet 20 px |
| Gerak | 200 ms dan 260 ms, `cubic-bezier(0.22, 1, 0.36, 1)` |

Nilai warna diekstrak dari gambar PDF, jadi bisa meleset tipis dari file sumber slide.

## Aturan kerapian (Niconsite Visual Precision)

- Tidak ada style inline di `index.html` maupun JS. Gaya hidup di `src/styles/`.
- Warna, garis, spasi, dan ukuran ikon memakai token. Nilai mentah hanya untuk ukuran ukur konten (`max-width` panel) dan teknik (`sr-only`, `skip-link`).
- Breakpoint tetap tiga: 640, 768, 1024 px (plus `max-height: 440px` untuk lanskap ponsel).
- Layar Pembuka rata tengah. Blok teks `.intro-copy` memakai `align-self: center` karena `max-width` tanpa margin otomatis di kolom flex membuat blok menempel ke kiri.

## Berkas gaya

| Berkas | Isi |
| --- | --- |
| `fonts.css` | `@font-face` Poppins 400, 600, 800 |
| `base.css` | token, reset, fokus, tipografi, struktur layar |
| `components.css` | pil, tab, tombol, tombol ikon, kartu area |
| `screens.css` | Pembuka, Pilih Area, HUD tur |
| `panels.css` | panel info, modal Bantuan dan Tentang, toast, keyframes |

## Hotspot di dalam scene

| Elemen | Bentuk | Aturan |
| --- | --- | --- |
| Panah pindah ruang | Tiga chevron simetris, jarak sama, putih berkontur gelap tipis, memudar ke belakang, rebah di lantai | Jarak 2,5 sampai 3,6 m, arah mengikuti `yaw`, label muncul saat disentuh atau ditatap |
| Pin informasi | Cincin putih, isi hitam, huruf "i" | Setinggi mata (pitch -5 sampai 12 derajat), selalu menghadap kamera, cincin denyut |
| Label | Pil gelap, teks Poppins 600, maksimal 3 baris | Tersembunyi sampai ada hover atau tatapan. Sejajar layar kamera (komponen `billboard`), selalu tegak dan terbaca walau pengguna menunduk ke lantai |
| Kursor tatap | Cincin tipis, isi 1,5 detik | Hanya di mode VR |

Fungsi dibedakan lewat bentuk (panah atau lingkaran "i"), bukan warna.

## UI di dalam mode VR

HTML tidak tampil di mode stereo, jadi UI VR digambar sebagai objek scene dengan token yang sama.

| Elemen | Bentuk | Aturan |
| --- | --- | --- |
| Panel info | Permukaan ink 92%, pil lantai, judul Poppins 800, isi Poppins 400 | Lebar 1,8 m, jarak 2 m, pitch -2 derajat (setinggi mata), dibuka ke arah pandang saat itu |
| Tombol Tutup | Pil putih besar di bawah panel | 0,94 x 0,22 m, mudah ditatap dengan menunduk sedikit |
| Menu area | Tab lantai pil, baris titik pil, pager | Tinggi tetap agar tombol tidak melompat saat ganti tab, 5 baris per halaman |
| Dok | Lingkaran ikon dengan pil label | Diameter 0,3 m, pitch -50 derajat, jarak 1 m, jarak antartombol 24 derajat |
| Notifikasi | Pil label gelap | Pitch -14 derajat, jarak 2,2 m, tampil 2,6 detik |

Konstanta ada di `src/scene/vr-layout.js`. Panel bersifat modal: hotspot disembunyikan dan dok disembunyikan selama panel terbuka.
Surface panel info 92% (token foto 88%) karena berisi paragraf yang dibaca lama.

## Cakupan per tahap

| Tahap | Cakupan | Status |
| --- | --- | --- |
| 1 | Token, Pembuka, Pilih Area, HUD, panel info HTML, Bantuan, Tentang, rute hash | Diimplementasikan, belum diverifikasi |
| 2 | Panah lantai, pin info setinggi mata, data arah (`yaw`, `dist`, `pitch`), mode `?debug` | Diimplementasikan, belum diverifikasi |
| 3 | Panel info, menu area, dok, dan notifikasi di dalam mode VR | Diimplementasikan, belum diverifikasi |
| 4 | Voice over dan kontrol suara | Diimplementasikan, belum diverifikasi. Berkas audio belum dibuat |
| 5 | Layar Selesai Tur, transisi, perapian | Direncanakan |

## Batas yang diketahui

- Teks di dalam scene VR digambar lewat kanvas 2D dengan Poppins, bukan atlas MSDF. Letter-spacing rapat khas judul DNA tidak diterapkan di scene karena dukungan `letterSpacing` kanvas belum merata.
- Posisi awal hotspot adalah estimasi. Kalibrasi di browser dengan `?debug` (docs/KALIBRASI.md).
- Ukuran dan sudut UI VR (panel 2 m, dok pitch -50) adalah perkiraan ergonomi dan perlu dicoba di perangkat Cardboard.
- Panel info VR menampung sekitar 270 karakter isi (9 baris). Lebih dari itu dipotong dengan elipsis, jadi teks info yang panjang perlu diringkas atau dipecah.

## Proteksi akses gambar

Mengacu pada Niconsite Image Access Protection Standard. Berlaku untuk foto yang tampil di HTML:

- Gambar memakai `background-image` pada elemen `.protected-image` dengan `role="img"` dan `aria-label`. Jangan menambah `<img>` untuk foto tur, kecuali gambar konten yang memang perlu diindeks mesin pencari.
- `setProtectedImage` (`src/ui/protected-image.js`) memasang gambar dari JS. Gambar yang bisa tidak ada (kartu area) dicek lewat elemen `Image` yang tidak dipasang ke DOM.
- Context menu diblokir hanya di `.protected-image` dan `#vr-scene`. Jangan memblokirnya secara global.
- Ini mengurangi kemudahan mengambil gambar, bukan mencegahnya. URL tetap terlihat di Network tab. Proteksi hotlink, private storage, dan signed URL dikerjakan di level hosting dan tidak berlaku untuk aset statis publik ini.
