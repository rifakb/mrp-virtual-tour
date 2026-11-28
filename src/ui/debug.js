import { floorDistance, lookAngles } from '../scene/placement.js';

const REFRESH_MS = 100;

export const isDebugMode = () => new URLSearchParams(window.location.search).has('debug');

const round = (value, digits = 0) => {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
};

function button(label, onClick) {
  const node = document.createElement('button');
  node.type = 'button';
  node.className = 'btn btn--secondary debug-panel__btn';
  node.textContent = label;
  node.addEventListener('click', onClick);
  return node;
}

/**
 * Alat kalibrasi (buka dengan ?debug di URL). Titik silang di tengah layar menunjukkan arah pandang.
 * Arahkan ke tujuan, lalu salin nilai yaw, pitch, dan dist untuk ditempel ke tour-data.js.
 */
export function initDebug({ hud, scene, toast, getLocation }) {
  const { THREE } = window.AFRAME;

  const crosshair = document.createElement('div');
  crosshair.className = 'debug-crosshair';
  crosshair.setAttribute('aria-hidden', 'true');

  const panel = document.createElement('div');
  panel.className = 'debug-panel';
  panel.setAttribute('role', 'region');
  panel.setAttribute('aria-label', 'Alat kalibrasi hotspot');

  const title = document.createElement('span');
  title.className = 'pill pill--active';
  title.textContent = 'KALIBRASI';
  const readout = document.createElement('p');
  readout.className = 'debug-panel__readout';
  const last = document.createElement('code');
  last.className = 'debug-panel__last';

  let angles = { yaw: 0, pitch: 0 };

  function copy(text) {
    last.textContent = text;
    // Clipboard hanya tersedia di HTTPS atau localhost, selebihnya teks tetap bisa disalin manual dari panel.
    navigator.clipboard?.writeText(text).then(
      () => toast.show('Disalin ke clipboard'),
      () => toast.show('Salin manual dari panel'),
    );
  }

  const copyArrow = () => {
    const dist = floorDistance(angles.pitch, getLocation()?.cameraHeight);
    if (dist === null) {
      toast.show('Arahkan titik silang ke lantai');
      return;
    }
    copy(`yaw: ${round(angles.yaw)}, dist: ${round(dist, 1)}`);
  };

  const copyPin = () => copy(`yaw: ${round(angles.yaw)},\npitch: ${round(angles.pitch)},\ndist: 4.5,`);

  const actions = document.createElement('div');
  actions.className = 'debug-panel__actions';
  actions.append(button('Salin panah', copyArrow), button('Salin pin', copyPin));
  panel.append(title, readout, actions, last);
  hud.append(crosshair, panel);

  const direction = new THREE.Vector3();
  let lastRefresh = 0;
  function refresh(now) {
    requestAnimationFrame(refresh);
    if (now - lastRefresh < REFRESH_MS || !scene.camera || hud.classList.contains('hidden')) return;
    lastRefresh = now;
    scene.camera.getWorldDirection(direction);
    angles = lookAngles(direction);
    const dist = floorDistance(angles.pitch, getLocation()?.cameraHeight);
    const floorText = dist === null ? 'bukan lantai' : `${round(dist, 1)} m`;
    readout.textContent = `${getLocation()?.id ?? '-'}  yaw ${round(angles.yaw, 1)}  pitch ${round(angles.pitch, 1)}  lantai ${floorText}`;
  }
  requestAnimationFrame(refresh);
}
