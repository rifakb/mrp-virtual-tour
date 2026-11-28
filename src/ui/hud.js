const HINT_AUTO_HIDE_MS = 8000;

/** Petunjuk geser, tombol layar penuh. Menu dan Bantuan memakai data-action di main.js. */
export function initHud({ scene, toast }) {
  const hint = document.getElementById('tour-hint-pill');
  const fullscreenBtn = document.getElementById('tour-fullscreen-btn');
  const root = document.documentElement;
  let hintTimer = 0;
  let hintDone = false;

  function hideHint() {
    hintDone = true;
    clearTimeout(hintTimer);
    hint.classList.add('is-hidden');
  }

  // Petunjuk cukup sekali per sesi: setelah pengguna menggeser, mereka sudah paham.
  scene.addEventListener('pointerdown', hideHint, { once: true });

  // iOS Safari tidak punya Fullscreen API untuk halaman biasa, jadi tombol disembunyikan, bukan dibiarkan mati.
  if (!root.requestFullscreen) fullscreenBtn.hidden = true;

  fullscreenBtn.addEventListener('click', () => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
      return;
    }
    root.requestFullscreen().catch(() => toast.show('Layar penuh tidak dapat diaktifkan'));
  });

  document.addEventListener('fullscreenchange', () => {
    fullscreenBtn.setAttribute('aria-pressed', document.fullscreenElement ? 'true' : 'false');
  });

  return {
    showHint() {
      if (hintDone) return;
      hint.classList.remove('is-hidden');
      clearTimeout(hintTimer);
      hintTimer = setTimeout(hideHint, HINT_AUTO_HIDE_MS);
    },
  };
}
