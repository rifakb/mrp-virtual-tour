/**
 * Pengelompokan lantai untuk tab Pilih Area dan label HUD.
 * `match` memuat nilai `floor` di tour-data.js, jadi data titik tidak perlu diubah.
 */
export const FLOORS = [
  { id: 'eksterior', label: 'Eksterior', match: ['Area Eksterior'] },
  { id: 'lantai-1', label: 'Lantai 1', match: ['Lantai 1'] },
  { id: 'lantai-2', label: 'Lantai 2', match: ['Lantai 2'] },
  { id: 'bawah-tanah', label: 'Bawah Tanah', match: ['Underground'] },
];

const findFloor = (floor) => FLOORS.find((item) => item.match.includes(floor));

/** Id tab untuk nilai `floor` sebuah titik, atau null bila belum terpetakan. */
export const floorIdOf = (floor) => findFloor(floor)?.id ?? null;

/** Label pendek untuk pil dan HUD. Jatuh ke nilai asli agar tidak pernah kosong. */
export const floorLabel = (floor) => findFloor(floor)?.label ?? floor;
