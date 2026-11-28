import { infoClip, locationClip } from './voiceover-files.js';

const STORAGE_KEY = 'mrp-tour:voice';

/** localStorage bisa diblokir (mode privat), jadi pilihan suara hanya berlaku selama sesi bila gagal. */
function browserStorage() {
  return {
    get() {
      try {
        return globalThis.localStorage?.getItem(STORAGE_KEY) ?? null;
      } catch {
        return null;
      }
    },
    set(value) {
      try {
        globalThis.localStorage?.setItem(STORAGE_KEY, value);
      } catch {
        // Preferensi tidak tersimpan, tidak memengaruhi pemutaran.
      }
    },
  };
}

/**
 * Pemutar voice over. Satu elemen audio dipakai bergantian: narasi titik diputar otomatis saat tiba,
 * narasi pin info diputar saat pin dibuka. Memulai klip baru selalu menghentikan klip lama.
 *
 * - Pemutaran otomatis bisa ditolak peramban sebelum ada sentuhan pertama. Klipnya diingat dan
 *   dicoba lagi pada sentuhan berikutnya.
 * - File audio yang belum ada tidak menimbulkan galat. Pengguna hanya diberi tahu bila ia
 *   sendiri yang memintanya (mengetuk pin atau menyalakan suara).
 */
export function createVoiceover({
  baseUrl = '',
  createAudio = () => new Audio(),
  storage = browserStorage(),
  onEnabledChange,
  onUnavailable,
} = {}) {
  const audio = createAudio();
  audio.preload = 'auto';

  let enabled = storage.get() !== '0';
  let place = null; // klip narasi titik yang sedang dikunjungi
  let current = null; // klip yang terakhir diminta, bisa narasi titik atau pin info
  let token = 0;
  let blocked = false;
  const missing = new Set();

  function markMissing(clip) {
    if (missing.has(clip.file)) return;
    missing.add(clip.file);
    if (clip.explicit) onUnavailable?.();
  }

  function start(clip) {
    current = clip;
    token += 1;
    const mine = token;
    audio.pause();
    blocked = false;
    if (!enabled) return;
    if (missing.has(clip.file)) {
      if (clip.explicit) onUnavailable?.();
      return;
    }

    audio.src = `${baseUrl}${clip.file}`;
    const attempt = audio.play();
    attempt?.catch((error) => {
      if (mine !== token) return;
      if (error?.name === 'NotAllowedError') {
        blocked = true;
        return;
      }
      // AbortError berarti pemutaran diganti klip lain. Selain itu berarti file tidak bisa dimuat.
      if (error?.name !== 'AbortError') markMissing(clip);
    });
  }

  audio.addEventListener('error', () => {
    if (current) markMissing(current);
  });

  if (typeof document !== 'undefined') {
    // Sentuhan pertama membuka izin suara. Bila pemutaran otomatis tadi ditolak, ulangi sekarang.
    document.addEventListener('pointerdown', () => {
      if (blocked && enabled && current) start(current);
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) audio.pause();
    });
  }

  function setEnabled(value) {
    if (value === enabled) return;
    enabled = value;
    storage.set(value ? '1' : '0');
    // Pendengar dipanggil lebih dulu supaya pesan "belum tersedia" dari start() tidak tertimpa pesan status.
    onEnabledChange?.(enabled);
    if (enabled) {
      const clip = current ?? place;
      if (clip) start({ ...clip, explicit: true });
    } else {
      token += 1;
      audio.pause();
    }
  }

  return {
    isEnabled: () => enabled,
    toggle: () => setEnabled(!enabled),
    playLocation(locationId) {
      place = { file: locationClip(locationId), explicit: false };
      start(place);
    },
    playInfo(locationId, infoIndex) {
      start({ file: infoClip(locationId, infoIndex), explicit: true });
    },
    /** Hentikan suara, misalnya saat panel info ditutup. Narasi titik tetap bisa diulang lewat tombol suara. */
    stop() {
      token += 1;
      audio.pause();
      current = null;
    },
    /** Keluar dari tur: hentikan suara dan lupakan titik terakhir. */
    leave() {
      token += 1;
      audio.pause();
      current = null;
      place = null;
    },
  };
}
