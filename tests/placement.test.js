import { describe, expect, it } from 'vitest';
import {
  EYE_HEIGHT,
  eyePlacement,
  floorDistance,
  floorPlacement,
  headingOf,
  lookAngles,
} from '../src/scene/placement.js';

const close = (actual, expected) => expect(actual).toBeCloseTo(expected, 5);

describe('headingOf', () => {
  it('yaw 0 menghadap depan (-z), 90 ke kanan (+x), 180 ke belakang', () => {
    const front = headingOf(0);
    close(front.x, 0);
    close(front.z, -1);
    const right = headingOf(90);
    close(right.x, 1);
    close(right.z, 0);
    close(headingOf(180).z, 1);
  });
});

describe('floorPlacement', () => {
  it('menempel di lantai bila kamera foto setinggi kamera scene', () => {
    const place = floorPlacement({ yaw: 0, dist: 3.5 });
    close(place.x, 0);
    close(place.z, -3.5);
    expect(place.y).toBeGreaterThanOrEqual(0);
    expect(place.y).toBeLessThan(0.05);
  });

  it('lantai naik bila kamera foto lebih rendah dari kamera scene', () => {
    const lower = floorPlacement({ yaw: 0, dist: 3 }, 1.2);
    expect(lower.y).toBeGreaterThan(floorPlacement({ yaw: 0, dist: 3 }).y);
  });
});

describe('eyePlacement', () => {
  it('pitch 0 tepat setinggi mata', () => {
    close(eyePlacement({ yaw: 0, pitch: 0, dist: 4 }).y, EYE_HEIGHT);
  });

  it('pitch positif lebih tinggi dari mata', () => {
    expect(eyePlacement({ yaw: 0, pitch: 8, dist: 4 }).y).toBeGreaterThan(EYE_HEIGHT);
  });
});

describe('lookAngles dan floorDistance', () => {
  it('arah ke depan sejajar horizon', () => {
    const angles = lookAngles({ x: 0, y: 0, z: -1 });
    close(angles.yaw, 0);
    close(angles.pitch, 0);
  });

  it('yaw selalu 0 sampai 360', () => {
    close(lookAngles({ x: -1, y: 0, z: 0 }).yaw, 270);
  });

  it('jarak lantai kembali ke jarak awal panah (bolak-balik)', () => {
    const place = floorPlacement({ yaw: 40, dist: 3.5 });
    const angles = lookAngles({ x: place.x, y: place.y - EYE_HEIGHT, z: place.z });
    // Panah diangkat 2 cm dari lantai, jadi hasilnya meleset sedikit dari 3,5 m.
    expect(Math.abs(floorDistance(angles.pitch) - 3.5)).toBeLessThan(0.1);
    close(angles.yaw, 40);
  });

  it('pandangan mendatar atau ke atas tidak punya jarak lantai', () => {
    expect(floorDistance(0)).toBeNull();
    expect(floorDistance(20)).toBeNull();
  });
});
