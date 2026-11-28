/**
 * Hero pembuka tampil instan dari thumbnail, lalu diganti foto penuh setelah selesai dimuat.
 * Foto penuh sama dengan panorama titik pertama, jadi dipakai ulang dari cache saat tur dimulai.
 */
export function initIntroHero(img, thumbSrc, fullSrc) {
  img.src = thumbSrc;

  const full = new Image();
  full.onload = () => {
    img.src = fullSrc;
  };
  window.addEventListener('load', () => {
    full.src = fullSrc;
  });
}
