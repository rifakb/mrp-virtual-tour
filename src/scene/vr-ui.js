import { floorLabel } from '../data/floors.js';
import { lookAngles } from './placement.js';
import { createLabelMesh, disposeObject, fontsReady } from './textures.js';
import { DOCK, NOTICE, PANEL, METERS_PER_PX, dockSlots, facingRotationY, sphericalPosition } from './vr-layout.js';
import { createMenuPanel } from './vr-menu.js';
import { createCloseButton, createDockButtonMesh, createInfoPanelMesh, createPressable, createStatic } from './vr-widgets.js';

const { AFRAME } = window;
const direction = new AFRAME.THREE.Vector3();

const toRad = (deg) => (deg * Math.PI) / 180;

/** Arah pandang kamera aktif. Pada awal sebelum kamera siap, dianggap menghadap depan. */
function cameraAngles(scene) {
  if (!scene.camera) return { yaw: 0, pitch: 0 };
  scene.camera.getWorldDirection(direction);
  return lookAngles(direction);
}

/**
 * Dok mengikuti arah hadap saat kepala tegak, lalu diam ketika pengguna menunduk. Dengan begitu
 * dok selalu ada di bawah arah pandang, tetapi tidak bergeser saat pengguna sedang menatap tombolnya.
 */
if (!AFRAME.components['vr-dock-follow']) {
  AFRAME.registerComponent('vr-dock-follow', {
    tick() {
      if (!this.el.object3D.visible) return;
      const { yaw, pitch } = cameraAngles(this.el.sceneEl);
      if (pitch > DOCK.followMaxPitch) this.el.object3D.rotation.y = -toRad(yaw);
    },
  });
}

function dispose(entity) {
  if (!entity) return;
  disposeObject(entity.object3D);
  entity.remove();
}

/**
 * UI di dalam VR. HTML tidak tampil di mode stereo, jadi panel info, menu area, dok, dan notifikasi
 * digambar sebagai objek scene. Di layar biasa modul ini tidak aktif dan UI HTML yang dipakai.
 */
export function initVrUi({
  scene,
  root,
  hotspotContainer,
  order,
  locations,
  getLocation,
  isUnavailable,
  isVoiceEnabled,
  onPick,
  onBack,
  onVoiceToggle,
  onInfoClosed,
}) {
  let active = false;
  let panel = null;
  let panelKind = null;
  let voiceButton = null;
  let openToken = 0;
  let notice = null;
  let noticeTimer = 0;

  const dock = buildDock();
  root.append(dock);

  function place(entity, { yaw, pitch, dist }) {
    entity.setAttribute('position', sphericalPosition({ yaw, pitch, dist }));
    entity.setAttribute('rotation', { x: 0, y: facingRotationY(yaw), z: 0 });
  }

  function refreshDock() {
    const visible = active && !panel;
    dock.setAttribute('visible', visible);
    if (visible) dock.object3D.rotation.y = -toRad(cameraAngles(scene).yaw);
  }

  function closePanels() {
    openToken += 1;
    if (panelKind === 'info') onInfoClosed?.();
    dispose(panel);
    panel = null;
    panelKind = null;
    hotspotContainer.setAttribute('visible', true);
    refreshDock();
  }

  // Font dimuat dulu supaya teks panel diukur dengan Poppins sungguhan, bukan font cadangan.
  function show(build, kind) {
    const token = (openToken += 1);
    const { yaw } = cameraAngles(scene);
    fontsReady.then(() => {
      if (token !== openToken) return;
      if (panelKind === 'info' && kind !== 'info') onInfoClosed?.();
      dispose(panel);
      panelKind = kind;
      panel = build();
      place(panel, { yaw, pitch: PANEL.pitch, dist: PANEL.dist });
      root.append(panel);
      hotspotContainer.setAttribute('visible', false);
      refreshDock();
    });
  }

  function openInfo(info, floor) {
    show(() => {
      const { mesh, heightPx } = createInfoPanelMesh({ badge: floorLabel(floor), title: info.title, body: info.desc });
      const entity = document.createElement('a-entity');
      entity.append(createStatic(mesh));
      const close = createCloseButton(closePanels);
      close.entity.setAttribute('position', { x: 0, y: -((heightPx * METERS_PER_PX) / 2 + PANEL.closeGap + close.height / 2), z: 0.01 });
      entity.append(close.entity);
      return entity;
    }, 'info');
  }

  function openMenu() {
    show(
      () =>
        createMenuPanel({
          order,
          locations,
          currentId: getLocation()?.id,
          isUnavailable,
          onPick: (id) => {
            closePanels();
            onPick(id);
          },
          onClose: closePanels,
        }),
      'menu',
    );
  }

  function showNotice(text) {
    clearTimeout(noticeTimer);
    const { yaw } = cameraAngles(scene);
    fontsReady.then(() => {
      clearTimeout(noticeTimer);
      dispose(notice);
      notice = document.createElement('a-entity');
      notice.setObject3D('mesh', createLabelMesh(text));
      notice.setAttribute('position', sphericalPosition({ yaw, pitch: NOTICE.pitch, dist: NOTICE.dist }));
      notice.setAttribute('look-at', '#rig');
      root.append(notice);
      noticeTimer = setTimeout(() => {
        dispose(notice);
        notice = null;
      }, NOTICE.ms);
    });
  }

  /** Label dan ikon mengikuti status suara, jadi status terbaca dari bentuk dan teks, bukan warna. */
  function voiceDockSpec() {
    const on = isVoiceEnabled();
    return { label: on ? 'Suara' : 'Suara mati', icon: on ? 'voice-on' : 'voice-off' };
  }

  function syncVoice() {
    if (!voiceButton) return;
    const previous = voiceButton.getObject3D('mesh');
    voiceButton.setObject3D('mesh', createDockButtonMesh(voiceDockSpec()));
    if (previous) disposeObject(previous);
  }

  function buildDock() {
    const group = document.createElement('a-entity');
    group.setAttribute('visible', false);
    group.setAttribute('vr-dock-follow', '');
    const actions = [
      { label: 'Kembali', icon: 'back', run: onBack },
      { label: 'Menu', icon: 'menu', run: openMenu },
      { ...voiceDockSpec(), run: onVoiceToggle, isVoice: true },
    ];
    const yaws = dockSlots(actions.length, DOCK.spacingDeg);
    fontsReady.then(() => {
      actions.forEach((action, index) => {
        // Dok tersembunyi di luar VR, tetapi sinar mouse bisa saja mengenainya. Aksi dijaga agar tidak ikut terpicu.
        const press = () => {
          if (active && !panel) action.run();
        };
        const button = createPressable(createDockButtonMesh(action), press, 1.1);
        button.setAttribute('position', sphericalPosition({ yaw: yaws[index], pitch: DOCK.pitch, dist: DOCK.dist }));
        button.setAttribute('look-at', '#rig');
        if (action.isVoice) voiceButton = button;
        group.append(button);
      });
    });
    return group;
  }

  function setActive(value) {
    active = value;
    document.body.classList.toggle('is-vr', value);
    closePanels();
    const location = getLocation();
    if (value && location) announce(location);
  }

  /** Sebut nama ruang saat tiba di titik baru, karena pil lokasi HTML tidak terlihat di VR. */
  function announce(location) {
    if (active) showNotice(`${floorLabel(location.floor)} \u00B7 ${location.title}`);
  }

  scene.addEventListener('enter-vr', () => setActive(true));
  scene.addEventListener('exit-vr', () => setActive(false));

  return {
    isActive: () => active,
    isModalOpen: () => panel !== null,
    openInfo,
    closePanels,
    notice: showNotice,
    announce,
    syncVoice,
  };
}
