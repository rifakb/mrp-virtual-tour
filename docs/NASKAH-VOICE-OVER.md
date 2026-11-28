# Naskah Voice Over

Satu-satunya sumber naskah narasi. Setiap judul `###` adalah nama file audio yang harus dibuat, dan paragraf di bawahnya adalah teks yang dibacakan.

## Cara memakai di ElevenLabs

1. Salin paragraf di bawah setiap judul ke ElevenLabs. Jangan salin judulnya.
2. Pakai satu suara yang sama untuk semua file supaya konsisten. Pilih model yang mendukung bahasa Indonesia (mis. Multilingual v2), lalu dengarkan satu file dulu sebelum membuat semuanya.
3. Ekspor sebagai MP3 dan beri nama persis seperti judulnya, mis. `halaman-depan.mp3`.
4. Taruh semua file di `public/audio/`. Aplikasi memutarnya otomatis, tidak perlu mengubah kode.

Naskah sengaja ditulis tanpa angka, singkatan, dan simbol (tahun dieja, "Insinyur" bukan "Ir.") supaya terbaca benar oleh suara sintetis. Jangan ubah ke angka. Tanda jeda khusus tidak dipakai karena tidak semua model mendukungnya.

## Penamaan

| Jenis | Pola nama file | Kapan diputar |
| --- | --- | --- |
| Narasi titik | `<id>.mp3` | Otomatis saat tiba di titik itu |
| Narasi pin info | `<id>-info-<nomor>.mp3` | Saat pengguna membuka pin "i" di titik itu |

Nomor pin dihitung dari 1 sesuai urutan `infoHotspots` di `src/data/tour-data.js`. Total ada 18 file (9 titik, 9 pin).

## Catatan akurasi

- Semua fakta (tahun berdiri, tahun renovasi, nama perancang, fungsi ruang) diambil dari teks di `src/data/tour-data.js`. Tidak ada fakta tambahan.
- `docs/ASET.md` mencatat bahwa nama lantai balkon (`balkon-saf`) belum dicek di lapangan. Konfirmasi ke pengelola masjid sebelum audio dipublikasikan.
- Bila teks di `tour-data.js` berubah, perbarui naskah ini dan buat ulang file audio yang terdampak.

## Narasi titik

### halaman-depan.mp3

Selamat datang di Masjid Raden Patah Universitas Brawijaya. Anda berada di halaman depan, titik pertama dalam tur ini. Putar pandangan untuk melihat bangunan masjid dari luar. Pilih panah di lantai untuk masuk ke teras utama, atau pilih tanda informasi untuk mendengar sejarah dan arsitekturnya.

### teras-utama.mp3

Anda berada di teras dan pintu masuk utama masjid, di Lantai satu. Dari sini ada tiga pilihan: masuk ke lobi dalam, menuju area wudhu pria, atau kembali ke halaman depan. Pilih tanda informasi untuk mengetahui apa saja yang ada di sekitar pintu utama.

### lobi-dalam.mp3

Anda berada di lobi dalam, tepat di balik pintu kaca utama. Ruang ini menghubungkan akses masuk jamaah putra dan putri, sekaligus menjadi titik informasi masjid. Dari sini, lanjutkan ke ruang salat putri, atau kembali ke teras utama.

### salat-selatan.mp3

Anda memasuki ruang salat utama di Lantai satu, yang dikhususkan bagi jamaah putri. Pintu kaca yang lebar membuat cahaya alami masuk ke dalam ruangan. Lanjutkan ke ruang salat putra, atau kembali ke lobi dalam.

### salat-utara.mp3

Anda berada di ruang salat utama di Lantai satu, yang diperuntukkan bagi jamaah putra. Di sinilah area utama saf jamaah, menghadap ke mihrab. Dari sini Anda bisa kembali ke ruang salat putri, menuju area wudhu pria, atau naik ke balkon Lantai dua.

### area-wudhu.mp3

Anda berada di area wudhu pria dan akses sayap bangunan, di Lantai satu. Dari sini, Anda bisa kembali ke teras utama, atau turun ke aula underground. Pilih tanda informasi untuk mengetahui fasilitas di area ini.

### balkon-saf.mp3

Anda berada di ruang salat balkon Lantai dua. Dari sini, Anda bisa maju ke tepi void balkon, atau turun kembali ke Lantai satu.

### balkon-void.mp3

Anda berada di tepi void balkon Lantai dua. Dari titik ini, ruang salat utama di bawah terlihat dari atas. Anda bisa mundur ke area saf Lantai dua, atau menuju aula underground.

### aula-diskusi.mp3

Anda berada di aula diskusi dan pengajian, di lantai bawah tanah masjid. Dari sini, Anda bisa kembali ke halaman depan, atau naik ke area wudhu di Lantai satu.

## Narasi pin info

### halaman-depan-info-1.mp3

Arsitektur Majapahit dan menara masjid. Masjid Raden Patah Universitas Brawijaya berdiri sejak tahun seribu sembilan ratus tujuh puluh lima. Pada tahun dua ribu sepuluh sampai dua ribu delapan belas, masjid ini direnovasi besar oleh Insinyur Ali Sukirno dari Fakultas Teknik Universitas Brawijaya. Renovasi itu memadukan gaya tradisional Majapahit dengan gaya modern.

### teras-utama-info-1.mp3

Pintu utama dan tata tertib. Ini adalah akses masuk utama menuju lobi masjid. Di sekitarnya terdapat papan penunjuk arah menuju fasilitas wudhu dan kantor sekretariat, serta tata tertib bagi jamaah.

### lobi-dalam-info-1.mp3

Area orientasi dan penitipan. Area ini adalah ruang transisi di balik pintu kaca utama. Fungsinya menghubungkan akses masuk jamaah putra dan putri, sekaligus menjadi titik informasi masjid.

### salat-selatan-info-1.mp3

Area jamaah putri dan selasar kaca. Ruang salat Lantai satu di area ini dikhususkan bagi jamaah putri, dengan pembatas area ibadah. Pintu kaca yang lebar memungkinkan cahaya alami masuk ke dalam ruangan.

### salat-utara-info-1.mp3

Mihrab dan ruang tanpa tiang tengah. Ini adalah area utama saf jamaah yang menghadap mihrab. Mihrabnya bermotif gunungan dan kaligrafi. Ruangan ini dibangun dengan konstruksi bentang lebar, sehingga tidak ada tiang yang menghalangi di bagian tengah.

### area-wudhu-info-1.mp3

Fasilitas wudhu dan akses tangga. Area wudhu ini semi terbuka dan berada di sayap bangunan, dengan jalur yang bersih. Di sini juga terdapat tangga yang menghubungkan antar lantai.

### balkon-saf-info-1.mp3

Kapasitas saf Lantai dua. Lantai dua menyediakan ruang salat tambahan yang luas bagi jamaah pada waktu salat Jumat dan kegiatan hari besar Islam.

### balkon-void-info-1.mp3

Plafon kayu dan kaca patri kaligrafi. Dari tepi void Lantai dua, ruang salat utama di bawah tampak menyeluruh. Perhatikan deretan kaca patri kaligrafi, lampu gantung melingkar, dan plafon lengkung dari kayu.

### aula-diskusi-info-1.mp3

Pusat kajian, diskusi, dan kegiatan mahasiswa. Lantai bawah tanah ini difungsikan sebagai aula serbaguna untuk kajian rutin, diskusi keislaman, dan kegiatan mahasiswa Universitas Brawijaya.
