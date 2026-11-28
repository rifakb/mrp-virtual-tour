// Konten statis internal (bukan input pengguna), jadi aman dirender sebagai HTML.
const svg = (inner) => `<svg class="svg-icon svg-icon--sm" viewBox="0 0 24 24" aria-hidden="true">${inner}</svg>`;

export const ICON_ARROW_RIGHT = svg('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>');
export const ICON_LOCK = svg('<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>');
