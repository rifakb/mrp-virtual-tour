# Feature Checklist

Implementasi: PLANNED, IN PROGRESS, IMPLEMENTED, BLOCKED.
Verifikasi: NOT RUN, PARTIAL, PASS, FAIL, STALE.

| ID | Fitur | Implementasi | Verifikasi | Catatan |
| --- | --- | --- | --- | --- |
| F-01 | Halaman pembuka | IMPLEMENTED | NOT RUN | Dirombak mengikuti DNA desain (docs/DESIGN.md) |
| F-02 | Menu utama 9 titik | IMPLEMENTED | NOT RUN | Kini Pilih Area dengan tab lantai, kartu thumbnail 480x240 |
| F-03 | Pilih titik dari menu | IMPLEMENTED | NOT RUN | Membuka rute `#/tur/<id>` |
| F-04 | Panorama 360 | IMPLEMENTED | STALE | Tekstur dimuat per titik, tidak lagi dimuat semua di awal |
| F-05 | Hotspot navigasi | IMPLEMENTED | STALE | Koordinat belum dikoreksi dengan foto final |
| F-06 | Gaze cursor / Cardboard | IMPLEMENTED | NOT RUN | `fuse` masih aktif di desktop (rencana tahap 2) |
| F-07 | Hotspot info | IMPLEMENTED | STALE | |
| F-08 | Modal info | IMPLEMENTED | NOT RUN | Bottom sheet (HP) atau kartu samping (desktop). Di mode VR memakai panel di dalam scene (F-19) |
| F-09 | HUD lokasi | IMPLEMENTED | NOT RUN | HUD HTML. Di mode VR diganti dok dan notifikasi nama ruang di dalam scene (F-19, F-26) |
| F-10 | Kembali ke menu | IMPLEMENTED | NOT RUN | Ikon Menu area di HUD, plus tombol Back browser |
| F-11 | Bantuan dan Tentang | IMPLEMENTED | NOT RUN | Bantuan jadi onboarding 3 langkah, otomatis muncul pada kunjungan pertama |
| F-12 | Tes data tur | IMPLEMENTED | NOT RUN | Akan gagal selama `l1-02-lobi-dalam.webp` belum ada |
| F-13 | Titik tambahan (20 foto) | PLANNED | NOT RUN | Tahap 3 |
| F-14 | Rute hash dan tombol Back | IMPLEMENTED | NOT RUN | `#/`, `#/area`, `#/tur/<id>`, tautan titik bisa dibagikan |
| F-15 | Tab lantai di Pilih Area | IMPLEMENTED | NOT RUN | Tab mengikuti lantai titik yang sedang dibuka |
| F-16 | Token desain dan font Poppins self-host | IMPLEMENTED | NOT RUN | Lihat docs/DESIGN.md |
| F-17 | Kartu "Segera hadir" untuk foto yang belum ada | IMPLEMENTED | NOT RUN | Saat ini berlaku untuk Lobi Dalam |
| F-18 | Panah lantai dan pin info setinggi mata | IMPLEMENTED | NOT RUN | Posisi awal estimasi, perlu kalibrasi di browser (docs/KALIBRASI.md) |
| F-19 | Panel info dan dok di dalam mode VR | IMPLEMENTED | NOT RUN | Kode belum pernah dijalankan. Perlu uji di Cardboard atau emulator WebXR |
| F-20 | Voice over | IMPLEMENTED | NOT RUN | Kode siap. Berkas MP3 di `public/audio/` belum dibuat (naskah: docs/NASKAH-VOICE-OVER.md). Perlu uji di Cardboard |
| F-21 | Layar Selesai Tur | PLANNED | NOT RUN | Tahap 5 rombak UI |
| F-22 | Mode kalibrasi ?debug | IMPLEMENTED | NOT RUN | Titik silang, yaw, pitch, jarak lantai, salin |
| F-23 | Kursor mouse dan sentuhan di layar biasa, kursor tatap di VR | IMPLEMENTED | NOT RUN | Perlu uji di perangkat Cardboard |
| F-24 | Menu area di dalam VR | IMPLEMENTED | NOT RUN | Tab lantai, daftar titik, pager bila lebih dari 5 titik per lantai |
| F-25 | Tombol Kembali di dok VR | IMPLEMENTED | NOT RUN | Memakai jejak titik (`src/ui/trail.js`), bukan riwayat browser |
| F-26 | Notifikasi di dalam VR | IMPLEMENTED | NOT RUN | Menggantikan toast HTML, juga menyebut nama ruang saat tiba |
| F-27 | Perapian visual dan token (standar Niconsite) | IMPLEMENTED | NOT RUN | Beranda rata tengah, style inline dihapus, token garis dan warna. Perlu cek visual di browser |
| F-28 | Label hotspot sejajar layar dan panah lantai dirapikan | IMPLEMENTED | NOT RUN | Perlu cek di browser (menunduk ke lantai, sentuh panah) dan di Cardboard |
