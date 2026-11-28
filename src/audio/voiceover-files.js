/**
 * Penamaan file voice over. Fungsi murni supaya mudah dites dan konsisten dengan docs/NASKAH-VOICE-OVER.md.
 * Narasi titik: `<id>.mp3`. Narasi pin info: `<id>-info-<nomor>.mp3`, nomor dihitung dari 1.
 */
export const locationClip = (locationId) => `${locationId}.mp3`;

export const infoClip = (locationId, infoIndex) => `${locationId}-info-${infoIndex + 1}.mp3`;

/** Semua file yang diharapkan ada di public/audio untuk sebuah kumpulan titik. */
export function expectedClips(locations) {
  return Object.values(locations).flatMap((location) => [
    locationClip(location.id),
    ...location.infoHotspots.map((_info, index) => infoClip(location.id, index)),
  ]);
}
