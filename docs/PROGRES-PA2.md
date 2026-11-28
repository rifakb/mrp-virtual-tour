> Arsip laporan progres PA-2. Struktur dan cara menjalankan terbaru ada di README.md di root project.

# MRP Virtual Tour - Virtual Reality 360° Masjid Raden Patah UB

**Progres Project A (PA2) - Mata Kuliah Realitas Terkembang (Kelas A)**  
Departemen Teknik Informatika, Fakultas Ilmu Komputer, Universitas Brawijaya  
Tahun Akademik 2026

---

## 1. Deskripsi Singkat Proyek
**MRP Virtual Tour** adalah aplikasi *Virtual Reality* (VR) berbasis web (*WebVR*) menggunakan panorama $360^\circ$ yang memungkinkan pengguna menjelajahi area Masjid Raden Patah Universitas Brawijaya (MRP UB) secara virtual dan interaktif. Aplikasi ini dirancang untuk mendukung mode *VR Cardboard* pada smartphone Android (menggunakan kontrol *gaze/fuse cursor*) maupun mode layar sentuh/desktop tanpa headset.

### Anggota Tim & Peran
| No | Nama Lengkap | NIM | Peran |
| :--- | :--- | :--- | :--- |
| 1 | Farras Fadhila Akbar | 235150200111004 | Project Manager & Dokumentasi |
| 2 | Naufan Ahnaf | 235150200111016 | VR Developer |
| 3 | Muhammad Alden Prabaswara | 235150201111014 | UI/UX Designer |
| 4 | Muhammad Rifki Akbar | 235150201111046 | Content Researcher & Fotografer Panorama |

---

## 2. Status Progres Pengembangan (PA2 / Demo P2)

### A. Akuisisi Aset Panorama $360^\circ$ (Selesai 100%)
* Tim telah melakukan observasi langsung serta pengambilan foto panorama $360^\circ$ di lokasi Masjid Raden Patah UB dengan izin pengelola/takmir.
* Total aset terkumpul sebanyak **29 titik panorama** (`GS__2186.JPG` hingga `GS__2216.JPG`) yang mencakup seluruh bagian bangunan: **Area Eksterior, Lantai 1, Lantai 2, hingga Lantai Bawah Tanah (*Underground*)**.

### B. Implementasi Prototipe WebVR (9 Titik Utama Aktif)
Untuk memastikan stabilitas performa dan kecepatan pemuatan tekstur pada saat demonstrasi P2, prototipe aplikasi mengintegrasikan **9 titik panorama utama** yang saling terhubung lintas lantai:

| Kode Aset | Nama Area / Titik Tur | Lantai | Informasi & Navigasi |
| :--- | :--- | :--- | :--- |
| `GS__2188.JPG` | Halaman Depan | Eksterior | Sejarah pendirian (1975), renovasi Majapahit (2018), akses ke Teras Utama |
| `GS__2197.JPG` | Teras & Pintu Masuk Utama | Lantai 1 | Pintu utama, tata tertib masjid, akses ke Lobi Dalam & Area Wudhu |
| `GS__2186.JPG` | Lobi Dalam | Lantai 1 | Area orientasi masuk & penitipan barang |
| `GS__2187.JPG` | Ruang Salat Utama (Putri) | Lantai 1 | Tata ruang ibadah jamaah putri & selasar kaca |
| `GS__2212.JPG` | Ruang Salat Utama (Putra) | Lantai 1 | Mihrab, mimbar, dan konstruksi ruang ibadah tanpa tiang tengah |
| `GS__2201.JPG` | Area Wudhu & Akses Sayap | Lantai 1 | Fasilitas wudhu semi-terbuka & akses tangga antar-lantai |
| `GS__2189.JPG` | Ruang Salat Balkon Lantai 2 | Lantai 2 | Area saf salat tambahan di lantai 2 |
| `GS__2191.JPG` | Balkon Lantai 2 (Void) | Lantai 2 | Pandangan *void* ke ruang salat utama, plafon kayu, dan kaca patri |
| `GS__2216.JPG` | Aula Diskusi & Pengajian | Underground | Pusat kajian, diskusi keislaman, dan kegiatan mahasiswa |

### C. Fitur yang Telah Diimplementasikan
1. **Halaman Pembuka (*Landing Screen*)** dengan identitas proyek dan tombol mulai tur.
2. **Menu Utama (*Scene Selection*)** berbasis kartu *thumbnail* untuk 9 titik tur utama.
3. **Penampil Panorama $360^\circ$ Interaktif** menggunakan *A-Frame WebVR*.
4. **Hotspot Navigasi (Hijau)** untuk berpindah antar-titik ruangan dan antar-lantai.
5. **Hotspot Informasi (Biru)** yang menampilkan panel modal berisi penjelasan sejarah, arsitektur, dan fungsi ruang.
6. **HUD Penanda Lokasi Aktif** yang menampilkan informasi lantai dan nama ruangan saat ini, serta tombol kembali ke menu utama.
7. **Dukungan Dual-Mode (Cardboard VR & Non-VR)** melalui *gaze cursor* (*fuse timeout* 1,5 detik) serta kontrol sentuh/mouse.
8. **Halaman Bantuan & Tentang Aplikasi**.

---

## 3. Teknologi & Struktur Proyek

### Tech Stack
* **WebVR Engine:** A-Frame v1.6.0
* **Frontend & UI Overlay:** HTML5, CSS3, Vanilla JavaScript (ES6)
* **Aset Visual:** Foto *Equirectangular Panorama* $360^\circ$ (`.JPG`)

### Struktur Direktori
```text
mrp-virtual-tour/
├── index.html          # Struktur antarmuka (Landing, Menu, HUD, Modal) dan kanvas <a-scene>
├── style.css           # Tata letak responsif, styling menu grid, HUD, dan modal pop-up
├── app.js              # Konfigurasi data titik tur, koordinat hotspot, dan logika navigasi
├── README.md           # Dokumentasi proyek dan progres pengembangan
└── assets/             # Kumpulan aset foto panorama 360° (GS__xxxx.JPG)
    ├── GS__2186.JPG
    ├── GS__2187.JPG
    ├── GS__2188.JPG
    ├── GS__2189.JPG
    ├── GS__2191.JPG
    ├── GS__2197.JPG
    ├── GS__2201.JPG
    ├── GS__2212.JPG
    └── GS__2216.JPG
```

---

## 4. Cara Menjalankan Aplikasi

1. Pastikan seluruh file berada dalam satu folder proyek sesuai struktur direktori di atas.
2. Jalankan menggunakan server lokal (misalnya ekstensi **Live Server** di VS Code atau `npx serve`) agar pemuatan tekstur WebGL berjalan tanpa hambatan kebijakan CORS.
3. Untuk pengujian **VR Cardboard di Smartphone Android**:
   * *Deploy* folder proyek ke layanan hosting HTTPS statis (seperti **Netlify Drop**, **Vercel**, atau **GitHub Pages**).
   * Buka tautan HTTPS melalui browser Chrome di smartphone Android, pilih titik tur, lalu tekan ikon **kacamata VR** di pojok kanan bawah layar.

---

## 5. Rencana Pengembangan Selanjutnya (Menuju Laporan Akhir P3 / UAS)
* **Integrasi Penuh 29 Titik Panorama:** Menghubungkan sisa 20 titik koridor, selasar samping, dan area pendukung ke dalam jaringan navigasi tur.
* **Penambahan Gambar Detail pada Hotspot:** Menyertakan foto *close-up* ornamen arsitektur (seperti motif gunungan dan kaca patri) di dalam panel informasi.
* **Evaluasi Pengguna (H.A.R.U.S.):** Melakukan pengujian fungsional dan pengujian pengalaman pengguna (*usability*, keterbacaan teks, dan kenyamanan visual) kepada responden mahasiswa sebagai bahan analisis laporan akhir P3.