import 'aframe';

import { createVoiceover } from './audio/voiceover.js';
import { MENU_ORDER, TOUR_DATA } from './data/tour-data.js';
import { initCursorModes } from './scene/cursor.js';
import { createPanoramaViewer, panoramaUrl, thumbnailUrl } from './scene/panorama.js';
import { initVrUi } from './scene/vr-ui.js';
import { initDebug, isDebugMode } from './ui/debug.js';
import { initHud } from './ui/hud.js';
import { initIntroHero } from './ui/intro.js';
import { initMenu } from './ui/menu.js';
import { initModals } from './ui/modals.js';
import { initImageProtection } from './ui/protected-image.js';
import { createRouter } from './ui/router.js';
import { initScreens } from './ui/screens.js';
import { initToast } from './ui/toast.js';
import { createTrail } from './ui/trail.js';
import { initVoiceButton } from './ui/voice-button.js';

const byId = (id) => document.getElementById(id);
const FIRST_LOCATION_ID = MENU_ORDER[0];
const HELP_SEEN_KEY = 'mrp-tour:help-seen';
const APP_TITLE = 'MRP Virtual Tour - Masjid Raden Patah UB';

initImageProtection();

const toast = initToast();
const screens = initScreens();
const hud = initHud({ scene: byId('vr-scene'), toast });

// Berkas audio dibuat dari docs/NASKAH-VOICE-OVER.md dan ditaruh di public/audio.
const voice = createVoiceover({
  baseUrl: `${import.meta.env.BASE_URL}audio/`,
  onEnabledChange: (enabled) => {
    voiceButton.sync();
    vr.syncVoice();
    notify(enabled ? 'Narasi suara aktif' : 'Narasi suara dimatikan');
  },
  onUnavailable: () => notify('Narasi belum tersedia untuk titik ini'),
});
const modals = initModals({ onInfoClosed: () => voice.stop() });
const voiceButton = initVoiceButton({ button: byId('tour-voice-btn'), voice });

initCursorModes({ scene: byId('vr-scene'), gaze: byId('gaze-cursor'), pointer: byId('pointer-cursor') });

// Titik yang fotonya belum ada, diisi oleh menu saat thumbnail gagal dimuat.
const unavailable = new Set();
const trail = createTrail();
let currentLocation = null;

const vr = initVrUi({
  scene: byId('vr-scene'),
  root: byId('vr-ui'),
  hotspotContainer: byId('hotspot-container'),
  order: MENU_ORDER,
  locations: TOUR_DATA,
  getLocation: () => currentLocation,
  isUnavailable: (id) => unavailable.has(id),
  isVoiceEnabled: voice.isEnabled,
  onPick: openLocation,
  onBack: goPrevious,
  onVoiceToggle: voice.toggle,
  onInfoClosed: () => voice.stop(),
});

// Di VR toast HTML tidak terlihat, jadi pesan singkat dialihkan ke notifikasi di dalam scene.
const notify = (message) => (vr.isActive() ? vr.notice(message) : toast.show(message));

// Panel VR bersifat modal: hotspot di belakangnya diabaikan sampai panel ditutup.
const viewer = createPanoramaViewer({
  sky: byId('sky-panorama'),
  hotspotContainer: byId('hotspot-container'),
  onNavigate: (id) => {
    if (!vr.isModalOpen()) openLocation(id);
  },
  onInfo: (info) => {
    if (vr.isModalOpen()) return;
    if (vr.isActive()) vr.openInfo(info, currentLocation?.floor);
    else modals.openInfo(info, currentLocation?.floor);
    voice.playInfo(currentLocation.id, currentLocation.infoHotspots.indexOf(info));
  },
});

const menu = initMenu({
  tabsEl: byId('floor-tabs'),
  gridEl: byId('areas-grid'),
  order: MENU_ORDER,
  locations: TOUR_DATA,
  getThumbnail: thumbnailUrl,
  onSelect: openLocation,
  onMissing: (id) => unavailable.add(id),
  isUnavailable: (id) => unavailable.has(id),
});

// Hotspot bisa menuju titik yang belum pernah tampil di menu, jadi ketersediaan diperiksa sejak awal.
for (const id of MENU_ORDER) {
  const probe = new Image();
  probe.onerror = () => unavailable.add(id);
  probe.src = thumbnailUrl(TOUR_DATA[id].panorama);
}

const router = createRouter(handleRoute);

// Panel HTML tidak terlihat di mode stereo, jadi ditutup saat masuk VR agar tidak tertinggal terbuka.
byId('vr-scene').addEventListener('enter-vr', modals.closeAll);

if (isDebugMode()) {
  initDebug({ hud: byId('tour-hud'), scene: byId('vr-scene'), toast, getLocation: () => currentLocation });
}

function openLocation(locationId) {
  if (unavailable.has(locationId)) {
    notify('Area ini belum tersedia');
    return;
  }
  router.go(`/tur/${locationId}`);
}

function goPrevious() {
  const previousId = trail.back();
  if (previousId) openLocation(previousId);
  else notify('Ini titik pertama tur');
}

// localStorage bisa tidak tersedia (mode privat), jadi bantuan dianggap belum pernah dilihat.
function consumeFirstVisit() {
  try {
    if (localStorage.getItem(HELP_SEEN_KEY)) return false;
    localStorage.setItem(HELP_SEEN_KEY, '1');
  } catch {
    return false;
  }
  return true;
}

function handleRoute(route) {
  modals.closeAll();
  vr.closePanels();

  if (route.name === 'tour') {
    const location = viewer.show(route.id);
    if (!location) {
      router.replace('/area');
      return;
    }
    currentLocation = location;
    trail.visit(location.id);
    menu.selectFloorOf(location);
    screens.showTour(location);
    vr.announce(location);
    hud.showHint();
    voice.playLocation(location.id);
    document.title = `${location.title} | MRP Virtual Tour`;
    if (consumeFirstVisit()) modals.openHelp(0);
    return;
  }

  voice.leave();
  document.title = APP_TITLE;
  if (route.name === 'areas') screens.showAreas();
  else screens.showIntro();
}

const ACTIONS = {
  'start-tour': () => openLocation(FIRST_LOCATION_ID),
  'go-areas': () => router.go('/area'),
  'go-intro': () => router.go('/'),
  'open-help': () => modals.openHelp(0),
  'open-about': () => modals.openAbout(),
};

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-action]');
  if (trigger) ACTIONS[trigger.dataset.action]?.();
});

byId('areas-count').textContent = `${MENU_ORDER.length} titik panorama dalam tur ini.`;
initIntroHero(
  byId('intro-hero-img'),
  thumbnailUrl(TOUR_DATA[FIRST_LOCATION_ID].panorama),
  panoramaUrl(TOUR_DATA[FIRST_LOCATION_ID].panorama),
);

router.start();
