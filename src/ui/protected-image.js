/**
 * Proteksi akses gambar sesuai Niconsite Image Access Protection Standard.
 * Gambar tampil sebagai background-image pada elemen `.protected-image` (bukan <img>), jadi menu
 * klik kanan tidak menawarkan "Open image in new tab" dan gambar tidak bisa di-drag.
 * Ini mengurangi kemudahan mengambil gambar, bukan mencegahnya: URL tetap terlihat di Network tab.
 */

/** Bungkus URL untuk `background-image`, tanda kutip di dalam URL di-escape agar nilai CSS tidak pecah. */
export function cssUrl(url) {
  return `url("${url.replace(/["\\\n]/g, encodeURIComponent)}")`;
}

export function setProtectedImage(node, url) {
  node.style.backgroundImage = cssUrl(url);
}

// Dibatasi ke wadah gambar dan kanvas panorama. Context menu di bagian lain halaman tetap normal.
const PROTECTED_SELECTOR = '.protected-image, #vr-scene';

export function isProtectedTarget(target) {
  return typeof target?.closest === 'function' && target.closest(PROTECTED_SELECTOR) !== null;
}

export function initImageProtection(root = document) {
  root.addEventListener('contextmenu', (event) => {
    if (isProtectedTarget(event.target)) event.preventDefault();
  });
}
