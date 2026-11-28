<p align="center">
  <img src="src/assets/logos/mrp-logo.webp" alt="Logo MRP Virtual Tour" width="220" />
</p>

# MRP Virtual Tour

Tur virtual panorama 360° **Masjid Raden Patah Universitas Brawijaya (MRP UB)**, Kota Malang. Berjalan di peramban (WebVR berbasis A-Frame), bisa dipakai lewat layar sentuh, mouse, atau kacamata VR Cardboard.

Project A (Aplikasi VR), mata kuliah **Realitas Terkembang** kelas A, Teknik Informatika, Universitas Brawijaya, 2026.

## Daftar isi

1. [Informasi proyek](#informasi-proyek)
2. [Tentang objek: Masjid Raden Patah UB](#tentang-objek-masjid-raden-patah-ub)
3. [Tujuan, manfaat, dan pengguna](#tujuan-manfaat-dan-pengguna)
4. [Fitur website](#fitur-website)
5. [Titik tur](#titik-tur)
6. [Alur penggunaan](#alur-penggunaan)
7. [Kebutuhan fungsional dan statusnya](#kebutuhan-fungsional-dan-statusnya)
8. [Teknologi](#teknologi)
9. [Menjalankan project](#menjalankan-project)
10. [Struktur folder](#struktur-folder)
11. [Mengelola konten](#mengelola-konten)
12. [Keamanan gambar, aksesibilitas, dan performa](#keamanan-gambar-aksesibilitas-dan-performa)
13. [Status saat ini dan batasan](#status-saat-ini-dan-batasan)
14. [Tim dan pembagian tugas](#tim-dan-pembagian-tugas)
15. [Ketentuan pengambilan panorama](#ketentuan-pengambilan-panorama)
16. [Dokumentasi dan referensi](#dokumentasi-dan-referensi)

## Informasi proyek

| Item | Isi |
| --- | --- |
| Nama proyek | MRP Virtual Tour |
| Jenis | Project A: Aplikasi Virtual Reality (VR) Virtual Tour |
| Judul usulan | Virtual Tour 360° Masjid Raden Patah Universitas Brawijaya Berbasis Virtual Reality |
| Objek | Masjid Raden Patah Universitas Brawijaya (MRP UB), Kota Malang |
| Mata kuliah | Realitas Terkembang, kelas A |
| Dosen pengampu | Dr.Eng. Ir. Herman Tolle, S.T., M.T. |
| Platform target | Smartphone Android dengan VR Cardboard. Alternatifnya layar sentuh atau desktop tanpa headset |
| Bentuk aplikasi | Website statis (tanpa server dan basis data) |

## Tentang objek: Masjid Raden Patah UB

MRP UB dipilih karena bernilai wisata religi-edukatif sekaligus menjadi ikon arsitektur kampus. Masjid ini berfungsi sebagai masjid induk kampus, pusat ibadah, dakwah, kajian, dan kegiatan keislaman.

| Item | Informasi |
| --- | --- |
| Nama resmi | Masjid Raden Patah Universitas Brawijaya (MRP UB) |
| Lokasi | Lingkungan kampus Universitas Brawijaya, Kota Malang |
| Berdiri awal | 1975, kapasitas awal sekitar 200 jamaah |
| Renovasi besar | Dimulai 2010, berlangsung sekitar 8 tahun |
| Peresmian ulang | 6 April 2018 |
| Arsitek | Ir. Ali Sukirno, dosen senior Teknik Arsitektur FT UB |
| Gaya arsitektur | Perpaduan arsitektur tradisional Jawa/Majapahit dan modern |
| Jumlah lantai | 3 lantai (menurut dokumen rancangan PA-1) |

Alasan MRP UB cocok untuk tur panorama 360°:

- Arsitektur dan ornamennya khas, misalnya atap limas bertingkat, kubah, menara, dan motif gunungan.
- Ruang salat utama yang luas dan megah cocok menjadi titik utama tur.
- Ada area pendukung seperti lobi, area wudhu, perpustakaan, dan aula yang bisa menjadi titik tambahan.
- Masjid aktif untuk salat berjemaah, kajian, dan program keislaman, sehingga konten edukatifnya mudah dikembangkan.
- Lokasinya di dalam kampus UB, sehingga mudah dijangkau tim untuk observasi dan dokumentasi dengan izin pengelola.

## Tujuan, manfaat, dan pengguna

**Tujuan**

- Menyediakan tur virtual 360° MRP UB berbasis VR.
- Memperkenalkan sejarah, arsitektur, dan fungsi MRP UB secara interaktif.
- Memudahkan orang menjelajahi masjid tanpa datang langsung.
- Menjadi media promosi wisata edukatif kampus.

**Manfaat**

| Pihak | Manfaat |
| --- | --- |
| Pengguna dan wisatawan | Mengeksplorasi masjid secara imersif tanpa harus datang |
| Takmir dan pengelola MRP UB | Media promosi digital yang modern |
| Mahasiswa dan masyarakat | Belajar nilai sejarah dan arsitektur masjid |
| Tim pengembang | Pengalaman membangun aplikasi VR berbasis panorama 360° |

**Persona pengguna.** Rania Putri, 19 tahun, mahasiswa baru UB dari Surabaya yang belum pernah ke kampus. Ia memakai Android dengan VR Cardboard. Ia ingin melihat kondisi MRP UB sebelum berkunjung, mendapat informasi singkat tentang sejarah, arsitektur, dan fungsi tiap area, serta butuh navigasi yang mudah. Kendalanya: belum hafal tata ruang, tidak punya waktu atau biaya untuk datang, dan sulit memahami hanya dari foto atau teks biasa.

## Fitur website

**Layar dan navigasi**

- **Pembuka.** Lambang MRP Virtual Tour di atas pil, judul, ajakan mulai, foto hero, tombol *Mulai Tur* dan *Pilih Area*, lalu logo Universitas Brawijaya dan FILKOM UB di bagian bawah. Logo UB dan FILKOM juga tampil di dialog *Tentang*.
- **Pilih Area.** Kartu thumbnail per titik, dikelompokkan lewat tab lantai (Eksterior, Lantai 1, Lantai 2, Bawah Tanah). Titik yang fotonya belum ada ditandai "Segera hadir".
- **Panorama 360°.** Putar pandangan dengan seret layar, mouse, sensor gerak, atau gerak kepala di Cardboard. Foto dimuat per titik, bukan semuanya di awal.
- **Hotspot navigasi.** Panah di lantai untuk berpindah ke ruang atau lantai lain.
- **Hotspot informasi.** Pin "i" yang membuka panel berisi sejarah, arsitektur, atau fungsi area. Panel berupa bottom sheet di HP dan kartu samping di desktop.
- **HUD.** Menampilkan lantai dan nama ruang saat ini, plus tombol menu area, narasi suara, bantuan, dan layar penuh.
- **Bantuan dan Tentang.** Bantuan berupa panduan 3 langkah dan muncul otomatis pada kunjungan pertama.
- **Rute berbasis hash.** `#/` pembuka, `#/area` pilih area, `#/tur/<id>` satu titik. Refresh, tombol Back, dan tautan ke satu titik berfungsi di hosting statis.

**Mode VR (Cardboard)**

- Kursor tatap (gaze) dengan waktu tatap 1,5 detik, aktif di mode VR. Di layar biasa dipakai mouse dan sentuhan.
- Panel info, menu area, dok tombol, dan notifikasi dibuat di dalam scene karena elemen HTML tidak terlihat di mode stereo.
- Tombol Kembali di dok VR memakai jejak titik yang dikunjungi, bukan riwayat browser.

**Narasi suara (voice over)**

- Narasi titik diputar otomatis saat tiba, narasi pin diputar saat pin dibuka dan berhenti saat panel ditutup. Memulai klip baru menghentikan klip lama.
- Tombol suara di HUD dan dok VR. Pilihan hidup atau mati diingat di perangkat.
- Berkas audio yang belum ada tidak menimbulkan galat. Naskah dan panduan pembuatannya ada di `docs/NASKAH-VOICE-OVER.md`.

**Alat pengembang**

- Mode kalibrasi `?debug` untuk mengukur posisi hotspot langsung dari panorama (lihat `docs/KALIBRASI.md`).

## Titik tur

Sembilan titik aktif di menu. Urutan mengikuti `MENU_ORDER` di `src/data/tour-data.js`.

| No | Id | Titik | Lantai | Informasi hotspot |
| --- | --- | --- | --- | --- |
| 1 | `halaman-depan` | Halaman Depan | Eksterior | Arsitektur Majapahit dan menara MRP, sejarah dan renovasi |
| 2 | `teras-utama` | Teras dan Pintu Masuk Utama | Lantai 1 | Pintu utama dan tata tertib |
| 3 | `lobi-dalam` | Lobi Dalam | Lantai 1 | Area orientasi dan penitipan |
| 4 | `salat-selatan` | Ruang Salat Utama (Putri) | Lantai 1 | Area jamaah putri dan selasar kaca |
| 5 | `salat-utara` | Ruang Salat Utama (Putra) | Lantai 1 | Mihrab dan ruang tanpa tiang tengah |
| 6 | `area-wudhu` | Area Wudhu dan Akses Sayap | Lantai 1 | Fasilitas wudhu dan akses tangga |
| 7 | `balkon-saf` | Ruang Salat Balkon Lantai 2 | Lantai 2 | Kapasitas saf lantai 2 |
| 8 | `balkon-void` | Balkon Lantai 2 (Void) | Lantai 2 | Plafon kayu dan kaca patri kaligrafi |
| 9 | `aula-diskusi` | Aula Diskusi dan Pengajian | Bawah Tanah | Pusat kajian, diskusi, dan kegiatan mahasiswa |

Catatan: id `salat-selatan` dan `salat-utara` adalah pengenal teknis (nama file audio dan panorama). Teks yang tampil ke pengguna tidak menyebut arah mata angin.

## Alur penggunaan

```mermaid
flowchart TD
    A[Buka aplikasi] --> B[Halaman pembuka]
    B --> C[Pilih Area]
    C --> D[Pilih titik tur]
    C --> H[Bantuan atau Tentang]
    H --> C
    D --> E[Panorama 360]
    E --> F[Buka hotspot informasi]
    F --> G[Tutup, kembali ke panorama]
    G --> E
    E --> I[Pilih panah navigasi]
    I --> E
    E --> J[Kembali ke menu area]
    J --> C
```

Urutan pengalaman pengguna (reality sequence): pengguna butuh informasi tentang MRP UB, membuka aplikasi di Android (dengan atau tanpa Cardboard), menekan mulai, memilih titik, melihat sekeliling, membuka hotspot untuk membaca sejarah atau arsitektur, berpindah ke titik berikutnya, lalu kembali ke menu. Hasilnya, pengguna memahami MRP UB dan bisa memutuskan untuk berkunjung langsung.

## Kebutuhan fungsional dan statusnya

Kode dan prioritas (MoSCoW) mengikuti dokumen rancangan PA-1. Status di kolom terakhir adalah keadaan implementasi, bukan hasil uji. Catatan verifikasi per fitur ada di `docs/FEATURE-CHECKLIST.md` (yang memakai penomoran sendiri).

| Kode | Kebutuhan | Prioritas | Status implementasi |
| --- | --- | --- | --- |
| F-01 | Halaman pembuka berisi judul, logo, dan tombol mulai | Must | Ada, dengan lambang MRP Virtual Tour serta logo UB dan FILKOM UB |
| F-02 | Menu pilihan area | Must | Ada (Pilih Area dengan tab lantai) |
| F-03 | Memilih salah satu titik tur | Must | Ada |
| F-04 | Panorama 360° dari titik terpilih, minimal 6 titik | Must | Ada, 9 titik terdaftar. Foto Lobi Dalam belum ada di repo |
| F-05 | Melihat sekeliling dengan memutar tampilan | Must | Ada |
| F-06 | Navigasi antar-titik | Must | Ada (panah lantai) |
| F-07 | Hotspot informasi | Must | Ada |
| F-08 | Informasi berupa teks dan gambar | Must | Teks ada. Panel mendukung gambar, tetapi belum ada gambar yang diisi |
| F-09 | Nama area saat ini | Must | Ada (HUD) |
| F-10 | Kembali ke menu utama | Must | Ada |
| F-11 | Halaman bantuan dan tentang | Should | Ada |
| F-12 | Audio narasi | Could | Kode siap. Berkas MP3 belum dibuat |
| F-13 | Video pendek | Could | Belum |
| F-14 | Riwayat titik yang dikunjungi | Could | Sebagian: jejak titik untuk tombol Kembali, hanya selama sesi dan tidak disimpan |

## Teknologi

| Bagian | Pilihan |
| --- | --- |
| Rendering 360° dan VR | A-Frame 1.6.0 (berbasis Three.js) |
| Bahasa | JavaScript modul ES, tanpa framework |
| Build dan dev server | Vite 7 |
| Tes | Vitest 3 |
| Font | Poppins self-host (lisensi OFL), tanpa CDN |
| Aset panorama | WEBP 4096x2048, thumbnail 480x240 |
| Hosting | Statis. `base: './'` sehingga jalan di subfolder (mis. GitHub Pages) |

Arah desain: UI monokrom, foto tetap berwarna penuh, label di atas foto memakai pil solid. Detail token dan aturan ada di `docs/DESIGN.md`.

## Menjalankan project

Prasyarat: Node.js 20.19 atau lebih baru.

Jalankan dari folder root project.

| Perintah | Fungsi |
| --- | --- |
| `npm install` | Memasang dependensi (sekali) |
| `npm run dev` | Server pengembangan dengan reload otomatis |
| `npm test` | Tes data tur, rute, pemutar suara, tata letak VR, dan proteksi gambar |
| `npm run build` | Build produksi ke `dist/` |
| `npm run preview` | Melihat hasil build secara lokal |
| `npm run verify` | Tes lalu build, dengan ringkasan PASS/FAIL |

Catatan penting:

- Sensor gerak dan mode VR di HP butuh **HTTPS**. Untuk uji di HP, pakai hasil deploy, bukan alamat IP lokal.
- Untuk Cardboard, buka tur di Chrome Android, masuk titik tur, lalu pakai tombol kacamata VR di pojok kanan bawah.
- `npm run build` membuat folder `dist/`.

## Struktur folder

```text
index.html              kerangka halaman dan scene A-Frame
public/panorama/        foto panorama WEBP 4096x2048 + thumb/ (480x240)
public/audio/           berkas narasi MP3 (lihat docs/NASKAH-VOICE-OVER.md)
src/main.js             titik masuk, rute, dan penyambungan modul
src/data/tour-data.js   data titik, hotspot, urutan menu
src/data/floors.js      pengelompokan lantai untuk tab dan HUD
src/scene/              panorama, hotspot, tekstur kanvas, kursor, penempatan, UI VR (vr-*.js)
src/audio/              pemutar narasi dan pemetaan nama berkas
src/ui/                 menu, layar, HUD, modal, rute, toast, jejak titik, proteksi gambar
src/styles/             token dan komponen (lihat docs/DESIGN.md)
src/assets/fonts/       Poppins self-host
src/assets/logos/       logo MRP, logo UB dan FILKOM (WEBP), favicon dan apple-touch-icon
tests/                  tes data tur, rute, suara, tata letak VR, penempatan, proteksi gambar
scripts/verify.mjs      skrip verifikasi lokal
docs/                   catatan proyek (lihat docs/README.md)
```

## Mengelola konten

**Menambah titik baru**

1. Taruh foto 4096x2048 di `public/panorama/` dan versi 480x240 di `public/panorama/thumb/` dengan nama file sama.
2. Tambah entri di `src/data/tour-data.js` dan masukkan id-nya ke `MENU_ORDER`.
3. Bila lantainya baru, tambahkan di `src/data/floors.js`.
4. Jalankan `npm test`. Tes memeriksa id unik, target navigasi, keterjangkauan, dan file aset.
5. Catat pemetaan nama file di `docs/ASET.md`.

**Memposisikan hotspot.** Buka `http://localhost:5173/?debug`, masuk ke titik, arahkan titik silang ke lokasi hotspot, lalu salin nilai `yaw`, `pitch`, dan `dist`. Langkah lengkap ada di `docs/KALIBRASI.md`.

**Membuat narasi suara.** Salin teks tiap judul di `docs/NASKAH-VOICE-OVER.md` ke ElevenLabs dengan satu suara yang sama, ekspor MP3 dengan nama persis seperti judulnya, lalu taruh di `public/audio/`. Total 18 file (9 narasi titik dan 9 narasi pin). Aplikasi memutarnya otomatis tanpa perubahan kode. Bila teks di `tour-data.js` berubah, perbarui naskah dan buat ulang audio yang terdampak.

**Menambah gambar pada panel info.** Isi `image` pada `infoHotspots` di `tour-data.js`. Gambar tampil lewat komponen terlindungi (lihat bagian berikut), jadi tidak perlu elemen `<img>`.

## Keamanan gambar, aksesibilitas, dan performa

**Proteksi akses gambar** (Niconsite Image Access Protection Standard)

- Foto dan logo di HTML (hero, lambang MRP, logo UB dan FILKOM, thumbnail kartu, gambar panel info) tampil sebagai `background-image` pada elemen `.protected-image` ber-`role="img"` dan `aria-label`, bukan `<img>`. Tidak ada "Open image in new tab" dan tidak bisa di-drag.
- Seleksi dan drag dimatikan pada elemen itu. Menu klik kanan hanya diblokir di elemen tersebut dan scene panorama, tidak di seluruh halaman.
- Ini **mengurangi kemudahan** mengambil gambar, bukan mencegahnya. URL tetap terlihat di tab Network.
- Private storage, signed URL, hotlink protection, dan monitoring adalah urusan hosting dan operasi, tidak berlaku untuk aset statis publik ini.

**Aksesibilitas**

- HTML semantik, tautan lewati ke konten, fokus papan ketik selalu terlihat, dan panah kiri/kanan berpindah antar tab lantai.
- Area sentuh utama minimal 44 px. `prefers-reduced-motion` dihormati.
- Fungsi dibedakan lewat bentuk dan label, tidak hanya warna.

**Performa dan kestabilan tampilan**

- CSS dimuat lewat tag `<link>` di `<head>` sehingga halaman tampil setelah gayanya siap, tidak ada kilasan HTML polos.
- Font Poppins 600 dan 800 di-preload. Foto hero mulai diunduh bersama stylesheet, lalu diganti foto penuh setelah selesai didecode.
- Layar awal ditentukan dari hash sebelum JS siap, jadi refresh di `#/area` atau `#/tur/...` tidak menampilkan layar pembuka lebih dulu.
- Panorama dimuat per titik, thumbnail kecil dipakai untuk menu.

## Status saat ini dan batasan

Implementasi dan verifikasi dicatat terpisah di `docs/FEATURE-CHECKLIST.md`. Intinya:

- Seluruh kode fitur utama sudah ada, tetapi sebagian besar **belum diuji ulang** secara menyeluruh. Mode VR belum pernah diuji di perangkat Cardboard atau emulator WebXR.
- Foto **Lobi Dalam** (`l1-02-lobi-dalam.webp`) belum ada di repo. Titik ini tampil "Segera hadir" dan tes aset akan gagal sampai fotonya ditambahkan.
- Posisi hotspot masih estimasi dari thumbnail dan perlu dikalibrasi di browser.
- Berkas **audio narasi belum dibuat**. Tombol suara tetap aman dipakai.
- Nama lantai titik `balkon-saf` belum dicek di lapangan. Konfirmasi ke pengelola masjid sebelum konten dipublikasikan.
- Dari 29 foto panorama, 9 sudah dipetakan ke menu. 20 foto lain belum dipetakan (daftar di `docs/ASET.md`).

**Perbedaan dari rancangan awal PA-1**

| Rancangan PA-1 | Website saat ini |
| --- | --- |
| 6 titik demo, 2 titik opsional | 9 titik aktif |
| Titik "Balkon lantai 3" | Balkon dibagi menjadi dua titik di Lantai 2 |
| Titik "Perpustakaan / aula" | Aula Diskusi dan Pengajian di lantai bawah tanah |
| Eksterior dengan menara sebagai titik tersendiri | Menara dibahas di hotspot Halaman Depan |
| Titik opsional "Eksterior belakang" | Belum ada |
| Menu dengan tombol Mulai, Bantuan, Tentang | Pilih Area dengan tab lantai, Bantuan, dan Tentang |

Perbedaan ini mengikuti hasil pengambilan foto di lokasi dan struktur bangunan yang sebenarnya.

## Tim dan pembagian tugas

| Anggota | NIM | Peran |
| --- | --- | --- |
| Farras Fadhila Akbar | 235150200111004 | Project Manager dan Dokumentasi |
| Naufan Ahnaf | 235150200111016 | VR Developer |
| Muhammad Alden Prabaswara | 235150201111014 | UI/UX Designer |
| Muhammad Rifki Akbar | 235150201111046 | Content Researcher dan Fotografer Panorama |

Ringkasan tugas:

- **Farras:** jadwal dan koordinasi, dokumen PA-1 dan laporan akhir, dokumentasi kerja tim, memimpin pengujian.
- **Naufan:** scene VR, navigasi, hotspot interaktif, integrasi aset dan konten, build dan deployment.
- **Alden:** storyboard, wireframe, antarmuka, serta edit dan optimasi panorama dan aset visual.
- **Rifki:** riset sejarah dan arsitektur, teks hotspot, izin takmir, dan pengambilan foto panorama di lokasi.

Seluruh anggota juga terlibat dalam pengujian dan penyusunan materi presentasi.

**Jadwal rencana kerja (PA-1)**

| Kegiatan | PIC | Target |
| --- | --- | --- |
| Riset awal dan izin takmir | Rifki | 16 sampai 17 November 2026 |
| Penyusunan PRD dan rancangan | Farras | 15 November 2026 |
| Storyboard dan wireframe | Alden | 15 sampai 17 November 2026 |
| Pengambilan foto panorama 360° | Rifki, Alden | 18 sampai 19 November 2026 |
| Editing dan optimasi panorama | Alden | 19 sampai 21 November 2026 |
| Scene VR dan interaksi | Naufan | 20 sampai 24 November 2026 |
| Pengujian dan perbaikan | Farras, Naufan | 24 sampai 26 November 2026 |
| Presentasi dan demo | Seluruh anggota | 27 November 2026 |
| Laporan akhir dan deployment | Farras, Naufan | Sesuai jadwal UAS |

## Ketentuan pengambilan panorama

- Minta izin resmi takmir atau pengelola MRP UB sebelum memotret, terutama di area ibadah.
- Jangan memotret saat jamaah salat atau ada kegiatan. Pilih waktu yang sepi.
- Jangan menampilkan wajah jamaah. Fokus pada arsitektur dan ruang.
- Gunakan pencahayaan merata dan hindari bayangan kamera yang terlihat di panorama.

## Dokumentasi dan referensi

Indeks dokumen proyek ada di [`docs/README.md`](docs/README.md): checklist fitur, kalibrasi hotspot, DNA desain, changelog, naskah voice over, pemetaan aset, dan arsip progres PA-2. PRD dan laporan resmi berada di dokumen kelompok di luar repo ini.

Referensi riset awal:

- Times Indonesia, pemberitaan peresmian Masjid Raden Patah UB.
- Times Indonesia, artikel tentang kisah di balik nama Masjid Raden Patah UB.
- Pemerintah Kota Malang, "Masjid Raden Patah UB Hadirkan Berbagai Program Selama Ramadan", 16 Maret 2024.
- "Optimalisasi Masjid Raden Patah Universitas Brawijaya dalam Pembangunan Peradaban Islam" (academia.edu).

Lisensi font Poppins: `src/assets/fonts/LICENSE-Poppins-OFL.txt`.
