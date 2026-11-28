# Kalibrasi Hotspot

Posisi hotspot memakai arah, bukan koordinat, jadi bisa diukur langsung dari panorama.

| Nilai | Arti |
| --- | --- |
| `yaw` | Arah dalam derajat. 0 = depan, 90 = kanan, 180 = belakang, 270 = kiri |
| `dist` | Jarak mendatar dari kamera dalam meter. Panah lantai 2,5 sampai 3,6 m, pin info sekitar 4,5 m |
| `pitch` | Khusus pin info. Derajat di atas garis horizon, 0 = setinggi mata |
| `cameraHeight` | Opsional per titik. Tinggi kamera saat foto diambil (default 1,6 m) |

## Mengukur dengan mode ?debug

1. Jalankan `npm run dev`, buka `http://localhost:5173/?debug` lalu masuk ke titik yang ingin dikalibrasi.
2. Titik silang di tengah layar adalah arah pandang. Panel Kalibrasi menampilkan `yaw`, `pitch`, dan `lantai` (jarak ke titik di lantai) secara langsung.
3. Panah: geser panorama sampai titik silang tepat di lantai tempat panah ingin diletakkan (di depan pintu atau jalur tujuan). Tekan **Salin panah**, tempel hasilnya (`yaw: 123, dist: 3.4`) menggantikan `yaw` dan `dist` hotspot itu di `src/data/tour-data.js`.
4. Pin: arahkan titik silang ke objek yang dijelaskan, tekan **Salin pin**, tempel `yaw` dan `pitch` (jaga `pitch` antara -5 dan 12 supaya tetap setinggi mata). Nilai `dist` boleh dibiarkan 4,5.
5. Muat ulang dan cek. Jika panah tampak melayang di atas lantai atau tenggelam, atur `cameraHeight` titik itu (naikkan bila panah tampak terlalu jauh di bawah lantai).

Bila tombol Salin tidak menyalin (clipboard hanya jalan di HTTPS atau localhost), teks tampil di panel dan bisa disalin manual.

## Batas

- Nilai awal hasil konversi dari koordinat lama lalu dicek visual pada thumbnail, bukan diukur di lokasi. Anggap sebagai tebakan terbaik sampai Anda cek di browser.
- Titik Lobi Dalam belum bisa dicek karena fotonya belum ada.
