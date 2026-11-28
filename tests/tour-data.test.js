import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { MENU_ORDER, TOUR_DATA } from '../src/data/tour-data.js';

const PANORAMA_DIR = resolve(import.meta.dirname, '../public/panorama');
const POSITION_PATTERN = /^-?\d+(\.\d+)? -?\d+(\.\d+)? -?\d+(\.\d+)?$/;
const EM_DASH = '\u2014';

const locations = Object.entries(TOUR_DATA);

describe('struktur data tur', () => {
  it.each(locations)('id "%s" sama dengan properti id', (key, location) => {
    expect(location.id).toBe(key);
  });

  it('MENU_ORDER hanya berisi titik yang ada dan tanpa duplikat', () => {
    expect(new Set(MENU_ORDER).size).toBe(MENU_ORDER.length);
    for (const id of MENU_ORDER) {
      expect(TOUR_DATA, `id "${id}" di MENU_ORDER tidak ada di TOUR_DATA`).toHaveProperty(id);
    }
  });

  it('setiap titik tampil di menu', () => {
    expect([...MENU_ORDER].sort()).toEqual(Object.keys(TOUR_DATA).sort());
  });
});

describe('navigasi dan hotspot', () => {
  it.each(locations)('%s: target navigasi menunjuk titik yang ada', (_key, location) => {
    for (const nav of location.navHotspots) {
      expect(TOUR_DATA, `target "${nav.target}" tidak ada`).toHaveProperty(nav.target);
    }
  });

  it.each(locations)('%s: panah pindah ruang punya yaw dan jarak lantai yang wajar', (_key, location) => {
    for (const nav of location.navHotspots) {
      expect(nav.yaw, `yaw "${nav.target}"`).toBeGreaterThanOrEqual(0);
      expect(nav.yaw, `yaw "${nav.target}"`).toBeLessThan(360);
      // Di bawah 2 m panah terlalu dekat kaki, di atas 5 m terlalu kecil untuk ditekan.
      expect(nav.dist, `dist "${nav.target}"`).toBeGreaterThanOrEqual(2);
      expect(nav.dist, `dist "${nav.target}"`).toBeLessThanOrEqual(5);
    }
  });

  it.each(locations)('%s: pin info setinggi mata', (_key, location) => {
    for (const info of location.infoHotspots) {
      expect(info.yaw).toBeGreaterThanOrEqual(0);
      expect(info.yaw).toBeLessThan(360);
      expect(info.pitch, `pitch "${info.title}"`).toBeGreaterThanOrEqual(-5);
      expect(info.pitch, `pitch "${info.title}"`).toBeLessThanOrEqual(12);
      expect(info.dist).toBeGreaterThanOrEqual(3);
      expect(info.dist).toBeLessThanOrEqual(6);
    }
  });

  it.each(locations)('%s: format rotasi sky dan tinggi kamera valid', (_key, location) => {
    expect(location.skyRotation).toMatch(POSITION_PATTERN);
    if (location.cameraHeight !== undefined) {
      expect(location.cameraHeight).toBeGreaterThanOrEqual(1);
      expect(location.cameraHeight).toBeLessThanOrEqual(2.2);
    }
  });

  it('semua titik dapat dicapai dari halaman depan', () => {
    const visited = new Set();
    const queue = ['halaman-depan'];
    while (queue.length > 0) {
      const id = queue.shift();
      if (visited.has(id)) continue;
      visited.add(id);
      for (const nav of TOUR_DATA[id].navHotspots) queue.push(nav.target);
    }
    expect([...visited].sort()).toEqual(Object.keys(TOUR_DATA).sort());
  });
});

describe('aset panorama', () => {
  it.each(locations)('%s: file panorama dan thumbnail tersedia', (_key, location) => {
    const main = resolve(PANORAMA_DIR, location.panorama);
    const thumb = resolve(PANORAMA_DIR, 'thumb', location.panorama);
    expect(existsSync(main), `file hilang: public/panorama/${location.panorama}`).toBe(true);
    expect(existsSync(thumb), `thumbnail hilang: public/panorama/thumb/${location.panorama}`).toBe(true);
  });
});

describe('konten teks', () => {
  it('tidak memakai karakter em dash', () => {
    expect(JSON.stringify(TOUR_DATA)).not.toContain(EM_DASH);
  });
});
