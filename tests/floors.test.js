import { describe, expect, it } from 'vitest';
import { FLOORS, floorIdOf, floorLabel } from '../src/data/floors.js';
import { MENU_ORDER, TOUR_DATA } from '../src/data/tour-data.js';

describe('pengelompokan lantai', () => {
  it('setiap titik di menu masuk tepat satu tab lantai', () => {
    for (const id of MENU_ORDER) {
      const { floor } = TOUR_DATA[id];
      const owners = FLOORS.filter((item) => item.match.includes(floor));
      expect(owners, `lantai "${floor}" pada "${id}" belum dipetakan`).toHaveLength(1);
    }
  });

  it('id tab unik', () => {
    expect(new Set(FLOORS.map((item) => item.id)).size).toBe(FLOORS.length);
  });

  it('floorLabel jatuh ke nilai asli untuk lantai yang belum dipetakan', () => {
    expect(floorLabel('Underground')).toBe('Bawah Tanah');
    expect(floorLabel('Lantai 9')).toBe('Lantai 9');
    expect(floorIdOf('Lantai 9')).toBeNull();
  });
});
