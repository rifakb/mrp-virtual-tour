/**
 * Tata letak elemen UI di dalam scene VR. Fungsi murni tanpa A-Frame supaya bisa dites.
 * Konvensi sama dengan placement.js: -z depan, +x kanan, yaw 0 = depan dan bertambah searah jarum jam.
 */
import { EYE_HEIGHT, headingOf } from './placement.js';

const toRad = (deg) => (deg * Math.PI) / 180;

/** Ukuran dunia satu piksel kanvas pada panel (meter). Menjaga skala teks konsisten di semua panel. */
export const METERS_PER_PX = 0.0018;

/** Panel melayang setinggi mata, kira-kira dua meter di depan arah pandang saat dibuka. */
export const PANEL = { dist: 2, pitch: -2, closeGap: 0.12 };

/**
 * Dok kecil di dekat kaki. Pitch -50 derajat masih nyaman dilihat dengan menunduk di Cardboard,
 * dan berada di luar pandangan lurus ke depan sehingga tidak menghalangi pemandangan.
 */
export const DOCK = { pitch: -50, dist: 1, spacingDeg: 24, followMaxPitch: -25 };

/** Notifikasi singkat sedikit di bawah garis horizon supaya tidak menutupi objek di depan. */
export const NOTICE = { pitch: -14, dist: 2.2, ms: 2600 };

/** Posisi dunia untuk arah (yaw, pitch) pada jarak `dist` dari mata. */
export function sphericalPosition({ yaw, pitch, dist }) {
  const heading = headingOf(yaw);
  const flat = Math.cos(toRad(pitch)) * dist;
  return {
    x: heading.x * flat,
    y: EYE_HEIGHT + Math.sin(toRad(pitch)) * dist,
    z: heading.z * flat,
  };
}

/** Rotasi sumbu y (derajat) agar sisi depan bidang menghadap mata dari posisi pada `yaw`. */
export const facingRotationY = (yaw) => -yaw;

/** Selisih yaw (derajat) tiap slot dok, terpusat di nol. */
export function dockSlots(count, spacingDeg) {
  return Array.from({ length: count }, (_, index) => (index - (count - 1) / 2) * spacingDeg);
}

/**
 * Pecah teks menjadi baris yang tidak melebihi `maxWidth`. `measure` diinjeksi agar fungsi ini
 * tidak bergantung pada kanvas. Kata yang lebih lebar dari satu baris (mis. URL) dipotong per karakter.
 */
export function wrapByWidth(text, maxWidth, measure) {
  const lines = [];
  let line = '';
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const candidate = line ? `${line} ${word}` : word;
    if (measure(candidate) <= maxWidth) {
      line = candidate;
      continue;
    }
    if (line) lines.push(line);
    line = '';
    for (const char of word) {
      if (line && measure(line + char) > maxWidth) {
        lines.push(line);
        line = '';
      }
      line += char;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/** Potong dengan elipsis bila teks melebihi lebar. Teks yang muat dikembalikan apa adanya. */
export function ellipsize(text, maxWidth, measure) {
  if (measure(text) <= maxWidth) return text;
  let cut = text.length;
  while (cut > 1 && measure(`${text.slice(0, cut).trimEnd()}\u2026`) > maxWidth) cut -= 1;
  return `${text.slice(0, cut).trimEnd()}\u2026`;
}

/** Ambil satu halaman dari daftar. Nomor halaman dijepit ke rentang yang valid. */
export function paginate(items, page, size) {
  const pages = Math.max(1, Math.ceil(items.length / size));
  const current = Math.min(Math.max(0, page), pages - 1);
  return { items: items.slice(current * size, (current + 1) * size), page: current, pages };
}

/** Tinggi panel info (piksel kanvas) dari jumlah baris judul dan isi. */
export function infoPanelHeight({ titleLines, bodyLines }, spec) {
  const { pad, badgeH, gap, titleLine, bodyLine } = spec;
  return pad + badgeH + gap + titleLines * titleLine + gap + bodyLines * bodyLine + pad;
}

/**
 * Tata letak panel menu (piksel kanvas). Tinggi tetap supaya tombol tidak melompat
 * saat pengguna berpindah tab lantai. Baris pager hanya disediakan bila ada lantai yang butuh halaman.
 */
export function menuLayout({ rows, paged, width = 1000 }) {
  const pad = 48;
  const headH = 48;
  const tabH = 76;
  const rowH = 84;
  const rowGap = 10;
  const pagerH = 76;

  const tabsY = pad + headH + 12;
  const rowsY = tabsY + tabH + 20;
  const rowYs = Array.from({ length: rows }, (_, index) => rowsY + index * (rowH + rowGap));
  const rowsBottom = rowsY + rows * rowH + (rows - 1) * rowGap;
  const pagerY = rowsBottom + 12;
  const bottom = paged ? pagerY + pagerH : rowsBottom;

  return { width, height: bottom + pad, pad, headY: pad, headH, tabsY, tabH, rowYs, rowH, pagerY, pagerH };
}

/** Pusat kotak piksel (x, y, w, h) pada kanvas W x H menjadi koordinat lokal panel dalam meter. */
export function toLocal({ x, y, w, h }, canvasW, canvasH) {
  return {
    x: (x + w / 2 - canvasW / 2) * METERS_PER_PX,
    y: (canvasH / 2 - (y + h / 2)) * METERS_PER_PX,
  };
}
