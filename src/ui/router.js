/**
 * Rute berbasis hash supaya tombol Back, refresh, dan tautan ke satu titik berfungsi
 * tanpa server khusus (hosting statis).
 *   #/           pembuka
 *   #/area       pilih area
 *   #/tur/<id>   panorama titik <id>
 */
export function parseRoute(hash) {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  if (parts[0] === 'area') return { name: 'areas' };
  if (parts[0] === 'tur' && parts[1]) return { name: 'tour', id: decodeURIComponent(parts[1]) };
  return { name: 'intro' };
}

export function createRouter(onRoute) {
  const apply = () => onRoute(parseRoute(window.location.hash));

  // Hash non-rute (mis. tautan lewati ke #main-root) bukan perpindahan layar.
  window.addEventListener('hashchange', () => {
    const hash = window.location.hash;
    if (hash === '' || hash.startsWith('#/')) apply();
  });

  return {
    start: apply,
    go(path) {
      if (window.location.hash === `#${path}`) apply();
      else window.location.hash = path;
    },
    /** Ganti rute tanpa menambah riwayat, untuk pengalihan dari rute tidak valid. */
    replace(path) {
      window.history.replaceState(null, '', `#${path}`);
      apply();
    },
  };
}
