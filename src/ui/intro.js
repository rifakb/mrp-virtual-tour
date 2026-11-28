import { cssUrl, setProtectedImage } from './protected-image.js';

/**
 * Hero pembuka tampil dari thumbnail, lalu diganti foto penuh setelah selesai dimuat dan didecode.
 * Thumbnail juga dipasang lewat CSS (`.intro-hero`) supaya mulai diunduh bersama stylesheet, bukan
 * menunggu JS. Foto penuh sama dengan panorama titik pertama, jadi dipakai ulang dari cache saat tur dimulai.
 */
export function initIntroHero(hero, thumbSrc, fullSrc) {
  setProtectedImage(hero, thumbSrc);

  const full = new Image();
  const swap = () => {
    hero.style.backgroundImage = cssUrl(fullSrc);
  };
  // Decode dulu agar pergantian thumbnail ke foto penuh tidak berkedip kosong.
  full.onload = () => {
    if (typeof full.decode === 'function') full.decode().then(swap, swap);
    else swap();
  };
  window.addEventListener('load', () => {
    full.src = fullSrc;
  });
}
