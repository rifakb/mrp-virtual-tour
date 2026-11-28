# MRP Virtual Tour

Virtual tour panorama 360 Masjid Raden Patah Universitas Brawijaya (WebVR, A-Frame).
Project A, mata kuliah Realitas Terkembang, Teknik Informatika UB.

## Prasyarat

- Node.js 20.19 atau lebih baru.

## Perintah

Jalankan dari folder root project ini.

| Perintah | Fungsi |
| --- | --- |
| `npm install` | Memasang dependensi (sekali, akan membuat `package-lock.json`; commit file itu) |
| `npm run dev` | Server pengembangan dengan reload otomatis |
| `npm test` | Tes data tur (id, rute, file aset) |
| `npm run build` | Build produksi ke `dist/` |
| `npm run preview` | Melihat hasil build secara lokal |
| `npm run verify` | Tes lalu build, dengan ringkasan PASS/FAIL |

Catatan: kamera dan sensor gerak di HP butuh HTTPS. Untuk uji di HP, gunakan hasil deploy, bukan alamat IP lokal.

## Struktur

```text
index.html              kerangka halaman dan scene A-Frame
public/panorama/        foto panorama WEBP 4096x2048 + thumb/ (480x240)
src/main.js             titik masuk, rute, dan penyambungan modul
src/data/tour-data.js   data titik, hotspot, urutan menu
src/data/floors.js      pengelompokan lantai untuk tab dan HUD
src/scene/               panorama, hotspot, tekstur kanvas, kursor, penempatan, UI VR (vr-*.js)
src/ui/                 menu, layar, HUD, modal, rute, toast, jejak titik
src/styles/             token dan komponen (lihat docs/DESIGN.md)
src/assets/fonts/       Poppins self-host (lisensi OFL)
tests/                  tes data tur
scripts/verify.mjs      skrip verifikasi lokal
docs/                   catatan proyek (lihat docs/README.md)
```

## Menambah titik baru

1. Taruh foto 4096x2048 di `public/panorama/` dan versi 480x240 di `public/panorama/thumb/` dengan nama file sama.
2. Tambah entri di `src/data/tour-data.js` dan masukkan id-nya ke `MENU_ORDER`.
3. Jalankan `npm test`. Tes memeriksa id unik, target navigasi, keterjangkauan, dan file aset.
4. Catat pemetaan nama file di `docs/ASET.md`.
