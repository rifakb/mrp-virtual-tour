/**
 * Data titik tur MRP UB.
 *
 * - `id` harus sama dengan kunci objek dan unik.
 * - `panorama` adalah nama file di public/panorama (rasio 2:1, WEBP).
 * - Posisi hotspot berbasis arah, bukan koordinat: `yaw` dalam derajat (0 = depan, bertambah searah jarum jam),
 *   `dist` jarak mendatar dalam meter dari kamera. Pin info menambah `pitch` (derajat di atas garis horizon).
 * - Panah pindah ruang menempel di lantai. `cameraHeight` (opsional, default 1.6) adalah tinggi kamera saat foto
 *   diambil, dipakai agar panah benar-benar tampak berada di lantai foto.
 * - Cara mengukur yaw, pitch, dan dist langsung dari panorama ada di docs/KALIBRASI.md (mode ?debug).
 * - Pemetaan nama file baru ke kode foto kamera (GS__xxxx) ada di docs/ASET.md.
 *
 * @typedef {{ target: string, label: string, yaw: number, dist: number }} NavHotspot
 * @typedef {{ title: string, desc: string, image: string, yaw: number, pitch: number, dist: number }} InfoHotspot
 * @typedef {{
 *   id: string,
 *   title: string,
 *   floor: string,
 *   panorama: string,
 *   skyRotation: string,
 *   cameraHeight?: number,
 *   navHotspots: NavHotspot[],
 *   infoHotspots: InfoHotspot[],
 * }} TourLocation
 */

/** Urutan kartu di Menu Utama (Halaman Depan di urutan pertama). */
export const MENU_ORDER = [
  'halaman-depan',
  'teras-utama',
  'lobi-dalam',
  'salat-selatan',
  'salat-utara',
  'area-wudhu',
  'balkon-saf',
  'balkon-void',
  'aula-diskusi',
];

/** @type {Record<string, TourLocation>} */
export const TOUR_DATA = {
  'halaman-depan': {
    id: 'halaman-depan',
    title: 'Halaman Depan',
    floor: 'Area Eksterior',
    panorama: 'ext-01-halaman-depan.webp',
    skyRotation: '0 -90 0',
    navHotspots: [
      { target: 'teras-utama', label: 'Masuk ke Teras Utama', yaw: 0, dist: 3.5 },
    ],
    infoHotspots: [
      {
        title: 'Arsitektur Majapahit & Menara MRP',
        desc: 'Masjid Raden Patah UB berdiri sejak 1975 dan direnovasi besar pada 2010–2018 oleh Ir. Ali Sukirno (FT UB) dengan memadukan gaya tradisional Majapahit dan modern.',
        image: '',
        yaw: 97,
        pitch: 5,
        dist: 4.5,
      },
    ],
  },
  'teras-utama': {
    id: 'teras-utama',
    title: 'Teras & Pintu Masuk Utama',
    floor: 'Lantai 1',
    panorama: 'l1-01-teras-pintu-utama.webp',
    skyRotation: '0 -90 0',
    navHotspots: [
      { target: 'lobi-dalam', label: 'Masuk ke Lobi Dalam', yaw: 0, dist: 3.5 },
      { target: 'area-wudhu', label: 'Ke Area Wudhu Pria', yaw: 72, dist: 3.3 },
      { target: 'halaman-depan', label: 'Keluar ke Halaman Depan', yaw: 180, dist: 3.5 },
    ],
    infoHotspots: [
      {
        title: 'Pintu Utama & Tata Tertib',
        desc: 'Akses masuk utama menuju lobi masjid yang dilengkapi papan penunjuk arah fasilitas wudhu, kantor sekretariat, dan tata tertib jamaah.',
        image: '',
        yaw: 334,
        pitch: 2,
        dist: 4.5,
      },
    ],
  },
  'lobi-dalam': {
    id: 'lobi-dalam',
    title: 'Lobi Dalam',
    floor: 'Lantai 1',
    panorama: 'l1-02-lobi-dalam.webp',
    skyRotation: '0 90 0',
    navHotspots: [
      { target: 'salat-selatan', label: 'Ke Ruang Salat Putri', yaw: 0, dist: 3.5 },
      { target: 'teras-utama', label: 'Keluar ke Teras Utama', yaw: 180, dist: 3.5 },
    ],
    infoHotspots: [
      {
        title: 'Area Orientasi & Penitipan',
        desc: 'Area transisi di balik pintu kaca utama yang menghubungkan akses masuk jamaah putra dan putri serta titik informasi masjid.',
        image: '',
        yaw: 38,
        pitch: 2,
        dist: 4.5,
      },
    ],
  },
  'salat-selatan': {
    id: 'salat-selatan',
    title: 'Ruang Salat Utama (Putri)',
    floor: 'Lantai 1',
    panorama: 'l1-03-salat-selatan-putri.webp',
    skyRotation: '0 -90 0',
    navHotspots: [
      { target: 'salat-utara', label: 'Ke Ruang Salat Utama (Putra)', yaw: 0, dist: 3.5 },
      { target: 'lobi-dalam', label: 'Kembali ke Lobi Dalam', yaw: 180, dist: 3.5 },
    ],
    infoHotspots: [
      {
        title: 'Area Jamaah Putri & Selasar Kaca',
        desc: 'Ruang salat Lantai 1 di area ini dikhususkan bagi jamaah putri dengan pembatas area ibadah dan pintu kaca lebar untuk pencahayaan alami.',
        image: '',
        yaw: 310,
        pitch: 3,
        dist: 4.5,
      },
    ],
  },
  'salat-utara': {
    id: 'salat-utara',
    title: 'Ruang Salat Utama (Putra)',
    floor: 'Lantai 1',
    panorama: 'l1-04-salat-utara-putra.webp',
    skyRotation: '0 -90 0',
    navHotspots: [
      { target: 'salat-selatan', label: 'Ke Ruang Salat Putri', yaw: 180, dist: 3.5 },
      { target: 'area-wudhu', label: 'Ke Area Wudhu Pria', yaw: 90, dist: 3.1 },
      { target: 'balkon-saf', label: 'Naik ke Balkon Lantai 2', yaw: 270, dist: 3.1 },
    ],
    infoHotspots: [
      {
        title: 'Mihrab & Ruang Tanpa Tiang Tengah',
        desc: 'Area utama saf jamaah menghadap mihrab bermotif gunungan dan kaligrafi dengan konstruksi bentang lebar tanpa tiang penghalang di tengah.',
        image: '',
        yaw: 3,
        pitch: 5,
        dist: 4.5,
      },
    ],
  },
  'area-wudhu': {
    id: 'area-wudhu',
    title: 'Area Wudhu & Akses Sayap',
    floor: 'Lantai 1',
    panorama: 'l1-05-area-wudhu.webp',
    skyRotation: '0 -90 0',
    navHotspots: [
      { target: 'teras-utama', label: 'Kembali ke Teras Utama', yaw: 308, dist: 3.4 },
      { target: 'aula-diskusi', label: 'Turun ke Aula Underground', yaw: 0, dist: 3.5 },
    ],
    infoHotspots: [
      {
        title: 'Fasilitas Wudhu & Akses Tangga',
        desc: 'Area wudhu semi-terbuka di sayap bangunan dengan jalur bersih serta tangga penghubung antar-lantai.',
        image: '',
        yaw: 35,
        pitch: 2,
        dist: 4.5,
      },
    ],
  },
  'balkon-saf': {
    id: 'balkon-saf',
    title: 'Ruang Salat Balkon Lantai 2',
    floor: 'Lantai 2',
    panorama: 'l2-01-balkon-saf.webp',
    skyRotation: '0 -90 0',
    navHotspots: [
      { target: 'balkon-void', label: 'Maju ke Tepi Void Balkon', yaw: 0, dist: 3.1 },
      { target: 'salat-utara', label: 'Turun ke Lantai 1', yaw: 180, dist: 3.5 },
    ],
    infoHotspots: [
      {
        title: 'Kapasitas Saf Lantai 2',
        desc: 'Lantai 2 menyediakan ruang salat tambahan yang luas bagi jamaah pada waktu salat Jumat dan kegiatan hari besar Islam.',
        image: '',
        yaw: 315,
        pitch: 2,
        dist: 4.5,
      },
    ],
  },
  'balkon-void': {
    id: 'balkon-void',
    title: 'Balkon Lantai 2 (Void)',
    floor: 'Lantai 2',
    panorama: 'l2-02-balkon-void.webp',
    skyRotation: '0 -90 0',
    navHotspots: [
      { target: 'balkon-saf', label: 'Mundur ke Area Saf Lt. 2', yaw: 180, dist: 3.5 },
      { target: 'aula-diskusi', label: 'Ke Aula Underground', yaw: 103, dist: 3.2 },
    ],
    infoHotspots: [
      {
        title: 'Plafon Kayu & Kaca Patri Kaligrafi',
        desc: 'Dari tepi void Lantai 2 tampak menyeluruh ruang salat utama di bawah, deretan kaca patri kaligrafi, lampu gantung melingkar, dan plafon lengkung kayu.',
        image: '',
        yaw: 0,
        pitch: 8,
        dist: 4.5,
      },
    ],
  },
  'aula-diskusi': {
    id: 'aula-diskusi',
    title: 'Aula Diskusi & Pengajian',
    floor: 'Underground',
    panorama: 'ug-01-aula-diskusi.webp',
    skyRotation: '0 -90 0',
    navHotspots: [
      { target: 'halaman-depan', label: 'Kembali ke Halaman Depan', yaw: 0, dist: 3.5 },
      { target: 'area-wudhu', label: 'Naik ke Area Wudhu Lt. 1', yaw: 65, dist: 3.3 },
    ],
    infoHotspots: [
      {
        title: 'Pusat Kajian, Diskusi & Kegiatan Mahasiswa',
        desc: 'Lantai bawah tanah (underground) difungsikan sebagai aula serbaguna untuk kajian rutin, diskusi keislaman, dan kegiatan mahasiswa UB.',
        image: '',
        yaw: 329,
        pitch: 2,
        dist: 4.5,
      },
    ],
  },
};
