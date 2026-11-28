/**
 * Matematika penempatan hotspot. Fungsi murni tanpa A-Frame supaya bisa dites.
 * Sumbu dunia A-Frame: -z adalah depan, +x kanan, +y atas. yaw 0 = depan, bertambah searah jarum jam.
 */
export const EYE_HEIGHT = 1.6;

// Panah diangkat sedikit dari lantai agar tidak terpotong tepi tekstur saat dilihat miring.
const FLOOR_LIFT = 0.02;

const toRad = (deg) => (deg * Math.PI) / 180;
const toDeg = (rad) => (rad * 180) / Math.PI;

/** Vektor arah mendatar (x, z) untuk sebuah yaw. */
export function headingOf(yaw) {
  const rad = toRad(yaw);
  return { x: Math.sin(rad), z: -Math.cos(rad) };
}

/** Posisi panah lantai. Tinggi lantai mengikuti tinggi kamera saat foto diambil. */
export function floorPlacement(nav, cameraHeight = EYE_HEIGHT) {
  const heading = headingOf(nav.yaw);
  return {
    x: heading.x * nav.dist,
    y: EYE_HEIGHT - cameraHeight + FLOOR_LIFT,
    z: heading.z * nav.dist,
  };
}

/** Posisi pin info. pitch 0 tepat di garis horizon, setinggi mata. */
export function eyePlacement(info) {
  const heading = headingOf(info.yaw);
  return {
    x: heading.x * info.dist,
    y: EYE_HEIGHT + Math.tan(toRad(info.pitch)) * info.dist,
    z: heading.z * info.dist,
  };
}

/** Arah pandang (vektor satuan atau bukan) menjadi yaw 0..360 dan pitch -90..90 dalam derajat. */
export function lookAngles({ x, y, z }) {
  const length = Math.hypot(x, y, z) || 1;
  return {
    yaw: (toDeg(Math.atan2(x, -z)) + 360) % 360,
    pitch: toDeg(Math.asin(Math.max(-1, Math.min(1, y / length)))),
  };
}

/**
 * Jarak mendatar ke sebuah titik di lantai yang terlihat pada pitch tertentu.
 * Null bila pandangan hampir mendatar atau ke atas, karena lantai tidak bisa dipastikan.
 */
export function floorDistance(pitch, cameraHeight = EYE_HEIGHT) {
  if (pitch > -1) return null;
  return cameraHeight / Math.tan(toRad(-pitch));
}
