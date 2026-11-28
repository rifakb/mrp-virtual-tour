const VISIBLE_MS = 2400;

const INFO_ICON =
  '<svg class="svg-icon svg-icon--sm" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>';

export function initToast() {
  const el = document.getElementById('toast');
  let timer = 0;

  return {
    show(message) {
      clearTimeout(timer);
      // Pesan berasal dari kode aplikasi, bukan input pengguna, jadi aman disusun bersama ikon statis.
      el.innerHTML = INFO_ICON;
      el.append(message);
      el.classList.add('is-visible');
      timer = setTimeout(() => el.classList.remove('is-visible'), VISIBLE_MS);
    },
  };
}
