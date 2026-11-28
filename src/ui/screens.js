import { floorLabel } from '../data/floors.js';

const byId = (id) => document.getElementById(id);

/** Mengatur layar penuh (pembuka, pilih area) dan HUD saat mode panorama. */
export function initScreens() {
  const intro = byId('screen-intro');
  const areas = byId('screen-areas');
  const hud = byId('tour-hud');
  const floorBadge = byId('tour-floor-badge');
  const roomName = byId('tour-room-name');

  function show(name) {
    // Atribut ini dipasang skrip di <head> hanya untuk menutup jeda sebelum JS siap.
    document.documentElement.removeAttribute('data-boot');
    intro.classList.toggle('is-active', name === 'intro');
    areas.classList.toggle('is-active', name === 'areas');
    hud.classList.toggle('hidden', name !== 'tour');
    document.body.classList.toggle('is-touring', name === 'tour');
  }

  // Fokus ke judul layar baru supaya pembaca layar dan papan ketik tidak tertinggal di layar lama.
  function focusHeading(screen) {
    const heading = screen.querySelector('h1');
    heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
    screen.scrollTop = 0;
  }

  return {
    showIntro() {
      show('intro');
      focusHeading(intro);
    },
    showAreas() {
      show('areas');
      focusHeading(areas);
    },
    showTour(location) {
      show('tour');
      floorBadge.textContent = floorLabel(location.floor);
      roomName.textContent = location.title;
    },
  };
}
