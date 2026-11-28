/** Tombol suara di HUD: nyalakan atau matikan narasi. Keadaan dibaca dari pemutar, bukan disimpan di sini. */
export function initVoiceButton({ button, voice }) {
  const sync = () => button.setAttribute('aria-pressed', String(voice.isEnabled()));
  button.addEventListener('click', () => voice.toggle());
  sync();
  return { sync };
}
