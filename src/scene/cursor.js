/**
 * Dua kursor, satu aktif sesuai mode. Di layar biasa pengguna memakai mouse atau sentuhan,
 * di mode VR Cardboard kursor tatap (fuse 1,5 detik) di tengah pandangan.
 * Kursor yang tidak aktif dimatikan raycaster-nya supaya tidak memicu klik tak sengaja.
 */
export function initCursorModes({ scene, gaze, pointer }) {
  function setMode(inVr) {
    gaze.setAttribute('raycaster', 'enabled', inVr);
    gaze.setAttribute('visible', inVr);
    pointer.setAttribute('raycaster', 'enabled', !inVr);
  }

  scene.addEventListener('enter-vr', () => setMode(true));
  scene.addEventListener('exit-vr', () => setMode(false));

  if (scene.hasLoaded) setMode(false);
  else scene.addEventListener('loaded', () => setMode(false), { once: true });
}
