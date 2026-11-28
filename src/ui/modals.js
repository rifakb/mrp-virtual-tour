import { floorLabel } from '../data/floors.js';
import { setProtectedImage } from './protected-image.js';

const HELP_STEPS = [
  {
    title: '1. Geser untuk melihat sekeliling',
    desc: 'Seret layar ke kiri atau kanan untuk memutar pandangan 360 derajat di dalam ruangan masjid.',
    icon: '<path d="M18 8 22 12 18 16"/><path d="M6 8 2 12 6 16"/><line x1="2" y1="12" x2="22" y2="12"/>',
  },
  {
    title: '2. Ketuk panah di lantai untuk pindah',
    desc: 'Ketuk atau tatap panah yang menempel di lantai untuk berpindah ke ruang atau lantai lain.',
    icon: '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>',
  },
  {
    title: '3. Ketuk pin "i" untuk membaca informasi',
    desc: 'Ketuk atau tatap pin huruf "i" setinggi mata untuk membuka ringkasan sejarah dan arsitektur.',
    icon: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  },
];

const byId = (id) => document.getElementById(id);

/** Panel informasi (bottom sheet atau kartu samping), Bantuan 3 langkah, dan Tentang. */
export function initModals({ onInfoClosed } = {}) {
  const info = byId('panel-info');
  const help = byId('panel-help');
  const about = byId('panel-about');
  const overlays = [info, help, about];

  const infoPill = byId('info-panel-cat');
  const infoTitle = byId('info-panel-title');
  const infoText = byId('info-panel-text');
  const infoImage = byId('info-panel-img');

  const helpContent = byId('help-step-content');
  const helpDots = [...document.querySelectorAll('[data-step-dot]')];
  const helpPrev = byId('help-prev-btn');
  const helpNext = byId('help-next-btn');

  let opener = null;
  let helpStep = 0;

  function closeAll() {
    const infoWasOpen = info.classList.contains('is-open');
    for (const overlay of overlays) {
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
    }
    if (infoWasOpen) onInfoClosed?.();
  }

  function open(overlay, focusId) {
    const active = document.activeElement;
    if (active && !active.closest('.info-overlay, .modal-overlay')) opener = active;
    closeAll();
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    byId(focusId).focus();
  }

  function dismiss() {
    if (!overlays.some((overlay) => overlay.classList.contains('is-open'))) return;
    closeAll();
    if (opener?.isConnected) opener.focus();
  }

  function renderHelpStep() {
    const step = HELP_STEPS[helpStep];
    const icon = document.createElement('div');
    icon.className = 'help-step-icon';
    icon.setAttribute('aria-hidden', 'true');
    // Ikon berasal dari konstanta di atas, bukan input pengguna.
    icon.innerHTML = `<svg class="svg-icon" viewBox="0 0 24 24">${step.icon}</svg>`;

    const title = document.createElement('h3');
    title.className = 't-h2 help-step-title';
    title.textContent = step.title;

    const desc = document.createElement('p');
    desc.className = 't-caption help-step-desc';
    desc.textContent = step.desc;

    helpContent.replaceChildren(icon, title, desc);
    helpDots.forEach((dot, index) => dot.classList.toggle('is-active', index === helpStep));
    helpPrev.disabled = helpStep === 0;
    helpNext.textContent = helpStep === HELP_STEPS.length - 1 ? 'Mulai Jelajah' : 'Lanjut';
  }

  helpPrev.addEventListener('click', () => {
    helpStep -= 1;
    renderHelpStep();
  });
  helpNext.addEventListener('click', () => {
    if (helpStep < HELP_STEPS.length - 1) {
      helpStep += 1;
      renderHelpStep();
    } else {
      dismiss();
    }
  });

  for (const id of ['info-close-btn', 'help-close-btn', 'about-close-btn', 'about-ok-btn']) {
    byId(id).addEventListener('click', dismiss);
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      dismiss();
      return;
    }
    // Perangkap fokus hanya untuk modal terpusat. Panel info bersifat non-modal.
    const modal = document.querySelector('.modal-overlay.is-open');
    if (event.key !== 'Tab' || !modal) return;
    const items = modal.querySelectorAll('button:not(:disabled)');
    const first = items[0];
    const last = items[items.length - 1];
    const outside = !modal.contains(document.activeElement);
    if (outside || (!event.shiftKey && document.activeElement === last)) {
      event.preventDefault();
      first.focus();
    } else if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    }
  });

  return {
    closeAll,
    openInfo(item, floor) {
      infoPill.textContent = floorLabel(floor);
      infoTitle.textContent = item.title;
      infoText.textContent = item.desc;
      infoImage.classList.toggle('hidden', !item.image);
      if (item.image) {
        setProtectedImage(infoImage, item.image);
        infoImage.setAttribute('aria-label', item.imageAlt ?? item.title);
      }
      open(info, 'info-close-btn');
    },
    openHelp(step = 0) {
      helpStep = step;
      renderHelpStep();
      open(help, 'help-close-btn');
    },
    openAbout() {
      open(about, 'about-close-btn');
    },
  };
}
