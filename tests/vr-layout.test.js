import { describe, expect, it } from 'vitest';
import { EYE_HEIGHT } from '../src/scene/placement.js';
import {
  DOCK,
  METERS_PER_PX,
  PANEL,
  dockSlots,
  ellipsize,
  facingRotationY,
  infoPanelHeight,
  menuLayout,
  paginate,
  sphericalPosition,
  toLocal,
  wrapByWidth,
} from '../src/scene/vr-layout.js';

const close = (actual, expected) => expect(actual).toBeCloseTo(expected, 5);
// Ukuran palsu: tiap karakter selebar 10 satuan, cukup untuk menguji logika tanpa kanvas.
const measure = (text) => text.length * 10;

describe('sphericalPosition', () => {
  it('pitch 0 setinggi mata di depan', () => {
    const place = sphericalPosition({ yaw: 0, pitch: 0, dist: 2 });
    close(place.x, 0);
    close(place.y, EYE_HEIGHT);
    close(place.z, -2);
  });

  it('pitch negatif berada di bawah mata dan jaraknya tetap', () => {
    const place = sphericalPosition({ yaw: 90, pitch: -50, dist: 1 });
    expect(place.y).toBeLessThan(EYE_HEIGHT);
    close(Math.hypot(place.x, place.y - EYE_HEIGHT, place.z), 1);
    expect(place.x).toBeGreaterThan(0);
  });
});

describe('facingRotationY', () => {
  it('bidang di sisi kanan menghadap ke kiri, yaitu ke arah mata', () => {
    const rotation = (facingRotationY(90) * Math.PI) / 180;
    // Normal lokal +z setelah diputar sumbu y: (sin, cos).
    close(Math.sin(rotation), -1);
    close(Math.cos(rotation), 0);
  });
});

describe('posisi UI VR', () => {
  it('panel setinggi mata, dalam rentang 12 derajat dari horizon', () => {
    expect(Math.abs(PANEL.pitch)).toBeLessThanOrEqual(12);
  });

  it('dok di bawah pandangan lurus tetapi tidak sampai nadir', () => {
    expect(DOCK.pitch).toBeLessThan(-35);
    expect(DOCK.pitch).toBeGreaterThan(-70);
    expect(DOCK.followMaxPitch).toBeGreaterThan(DOCK.pitch);
  });
});

describe('dockSlots', () => {
  it('terpusat di nol', () => {
    expect(dockSlots(1, 24)).toEqual([0]);
    expect(dockSlots(2, 24)).toEqual([-12, 12]);
    expect(dockSlots(3, 20)).toEqual([-20, 0, 20]);
  });
});

describe('wrapByWidth', () => {
  it('tidak ada baris yang melebihi lebar maksimum', () => {
    const lines = wrapByWidth('Masjid Raden Patah UB berdiri sejak 1975 dan direnovasi besar', 150, measure);
    for (const line of lines) expect(measure(line)).toBeLessThanOrEqual(150);
  });

  it('semua kata tetap ada dan berurutan', () => {
    const text = 'satu dua tiga empat lima enam tujuh';
    expect(wrapByWidth(text, 120, measure).join(' ')).toBe(text);
  });

  it('kata yang lebih lebar dari baris dipotong, bukan dibuang', () => {
    const lines = wrapByWidth('abcdefghijklmnopqrstuvwxyz', 100, measure);
    expect(lines.join('')).toBe('abcdefghijklmnopqrstuvwxyz');
    for (const line of lines) expect(measure(line)).toBeLessThanOrEqual(100);
  });

  it('teks kosong menghasilkan nol baris', () => {
    expect(wrapByWidth('   ', 100, measure)).toEqual([]);
  });
});

describe('ellipsize', () => {
  it('teks yang muat tidak diubah', () => {
    expect(ellipsize('Menu', 100, measure)).toBe('Menu');
  });

  it('teks panjang dipotong dengan elipsis dan muat dalam lebar', () => {
    const result = ellipsize('Ruang Salat Utama (Putri) di Lantai 1 bagian dalam', 150, measure);
    expect(result.endsWith('\u2026')).toBe(true);
    expect(measure(result)).toBeLessThanOrEqual(150);
  });
});

describe('paginate', () => {
  const items = [1, 2, 3, 4, 5, 6, 7];

  it('membagi per ukuran halaman', () => {
    expect(paginate(items, 0, 5)).toEqual({ items: [1, 2, 3, 4, 5], page: 0, pages: 2 });
    expect(paginate(items, 1, 5)).toEqual({ items: [6, 7], page: 1, pages: 2 });
  });

  it('menjepit nomor halaman di luar rentang', () => {
    expect(paginate(items, 9, 5).page).toBe(1);
    expect(paginate(items, -3, 5).page).toBe(0);
  });

  it('daftar kosong tetap satu halaman', () => {
    expect(paginate([], 0, 5)).toEqual({ items: [], page: 0, pages: 1 });
  });
});

describe('menuLayout', () => {
  const layout = menuLayout({ rows: 5, paged: false });

  it('baris berurutan tanpa tumpang tindih dan masuk dalam panel', () => {
    layout.rowYs.forEach((y, index) => {
      if (index > 0) expect(y).toBeGreaterThanOrEqual(layout.rowYs[index - 1] + layout.rowH);
    });
    expect(layout.rowYs.at(-1) + layout.rowH).toBeLessThanOrEqual(layout.height - layout.pad);
  });

  it('tab berada di atas baris pertama', () => {
    expect(layout.tabsY + layout.tabH).toBeLessThanOrEqual(layout.rowYs[0]);
  });

  it('pager menambah tinggi dan berada di bawah baris terakhir', () => {
    const paged = menuLayout({ rows: 5, paged: true });
    expect(paged.height).toBeGreaterThan(layout.height);
    expect(paged.pagerY).toBeGreaterThanOrEqual(paged.rowYs.at(-1) + paged.rowH);
    expect(paged.pagerY + paged.pagerH).toBeLessThanOrEqual(paged.height - paged.pad);
  });

  it('panel menu tetap muat di sudut pandang vertikal 50 derajat pada jarak panel', () => {
    const heightMeters = layout.height * METERS_PER_PX;
    const halfAngle = (Math.atan(heightMeters / 2 / PANEL.dist) * 180) / Math.PI;
    expect(halfAngle).toBeLessThan(25);
  });
});

describe('toLocal', () => {
  it('kotak di tengah kanvas berada di titik asal', () => {
    const local = toLocal({ x: 450, y: 300, w: 100, h: 100 }, 1000, 700);
    close(local.x, 0);
    close(local.y, 0);
  });

  it('kotak di kiri atas bernilai x negatif dan y positif', () => {
    const local = toLocal({ x: 0, y: 0, w: 100, h: 100 }, 1000, 700);
    expect(local.x).toBeLessThan(0);
    expect(local.y).toBeGreaterThan(0);
  });
});

describe('infoPanelHeight', () => {
  const spec = { pad: 56, badgeH: 52, gap: 28, titleLine: 70, bodyLine: 68 };

  it('bertambah mengikuti jumlah baris', () => {
    const base = infoPanelHeight({ titleLines: 1, bodyLines: 4 }, spec);
    expect(infoPanelHeight({ titleLines: 2, bodyLines: 4 }, spec)).toBe(base + spec.titleLine);
    expect(infoPanelHeight({ titleLines: 1, bodyLines: 5 }, spec)).toBe(base + spec.bodyLine);
  });
});
