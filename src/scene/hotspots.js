import { eyePlacement, floorPlacement, headingOf } from './placement.js';
import { createArrowMesh, createLabelMesh, createPinMesh, createRingMesh, fontsReady } from './textures.js';

const { AFRAME } = window;

const HOVER_SCALE = 1.12;
const LABEL_LIFT_ABOVE_ARROW = 0.85;
const LABEL_DROP_BELOW_PIN = 0.62;
const PULSE_SECONDS = 2.2;
// Label digambar di atas panah dan pin, tidak boleh tertutup lantai atau chevron di belakangnya.
const LABEL_RENDER_ORDER = 10;

/**
 * Menjajarkan entitas dengan layar kamera, bukan menghadap satu titik. Objek yang hanya menghadap
 * kepala terlihat tipis dan miring saat pengguna menunduk ke lantai, sedangkan bidang yang sejajar
 * layar selalu tegak dan terbaca dari sudut pandang mana pun. Rotasi induk (pin yang menghadap
 * kamera) dikompensasi agar hasil akhirnya tetap sejajar layar.
 */
if (!AFRAME.components.billboard) {
  const { THREE } = AFRAME;
  const cameraQuat = new THREE.Quaternion();
  const parentQuat = new THREE.Quaternion();
  AFRAME.registerComponent('billboard', {
    tick() {
      const camera = this.el.sceneEl.camera;
      if (!camera) return;
      const object = this.el.object3D;
      camera.getWorldQuaternion(cameraQuat);
      if (object.parent) {
        object.parent.getWorldQuaternion(parentQuat).invert();
        cameraQuat.premultiply(parentQuat);
      }
      object.quaternion.copy(cameraQuat);
    },
  });
}

/**
 * Denyut pelan. Panah bergeser maju-mundur searah tujuan, cincin pin membesar lalu memudar.
 * Dimatikan bila pengguna meminta pengurangan gerak.
 */
if (!AFRAME.components['hotspot-pulse']) {
  AFRAME.registerComponent('hotspot-pulse', {
    schema: {
      kind: { type: 'string', default: 'arrow' },
      base: { type: 'vec3' },
      heading: { type: 'vec3' },
    },
    init() {
      this.still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    },
    tick(time) {
      const mesh = this.el.getObject3D('mesh');
      if (this.still || !mesh) return;
      const seconds = time / 1000;

      if (this.data.kind === 'arrow') {
        const wave = Math.sin(seconds * 2.6);
        const { base, heading } = this.data;
        this.el.object3D.position.set(base.x + heading.x * 0.09 * wave, base.y, base.z + heading.z * 0.09 * wave);
        mesh.material.opacity = 0.82 + 0.18 * wave;
        return;
      }

      const phase = (seconds % PULSE_SECONDS) / PULSE_SECONDS;
      mesh.scale.setScalar(1 + 0.5 * phase);
      mesh.material.opacity = 0.9 * (1 - phase);
    },
  });
}

function createMeshEntity(mesh) {
  const entity = document.createElement('a-entity');
  entity.setObject3D('mesh', mesh);
  return entity;
}

/** Label tersembunyi sampai penanda disentuh atau ditatap, supaya pemandangan tetap bersih. */
function createLabel(text, position) {
  const label = document.createElement('a-entity');
  label.setAttribute('position', position);
  label.setAttribute('billboard', '');
  label.setAttribute('visible', false);
  fontsReady.then(() => {
    const mesh = createLabelMesh(text);
    mesh.renderOrder = LABEL_RENDER_ORDER;
    mesh.material.depthTest = false;
    label.setObject3D('mesh', mesh);
  });
  return label;
}

function bindHover(target, label) {
  const canvasStyle = () => target.sceneEl.canvas?.style;
  target.addEventListener('mouseenter', () => {
    label.setAttribute('visible', true);
    target.object3D.scale.setScalar(HOVER_SCALE);
    if (canvasStyle()) canvasStyle().cursor = 'pointer';
  });
  target.addEventListener('mouseleave', () => {
    label.setAttribute('visible', false);
    target.object3D.scale.setScalar(1);
    if (canvasStyle()) canvasStyle().cursor = '';
  });
}

/** Panah rebah di lantai yang mengarah ke tujuan, tidak menutupi pandangan ke depan. */
export function createNavHotspot(nav, location, onNavigate) {
  const place = floorPlacement(nav, location.cameraHeight);
  const heading = headingOf(nav.yaw);

  const arrow = createMeshEntity(createArrowMesh());
  arrow.setAttribute('class', 'clickable');
  arrow.setAttribute('position', place);
  // Putar di bidang gambar (z) lalu rebahkan (x). Ujung chevron berakhir tepat searah yaw.
  arrow.setAttribute('rotation', { x: -90, y: 0, z: -nav.yaw });
  arrow.setAttribute('hotspot-pulse', {
    kind: 'arrow',
    base: place,
    heading: { x: heading.x, y: 0, z: heading.z },
  });
  arrow.addEventListener('click', () => onNavigate(nav.target));

  const label = createLabel(nav.label, { x: place.x, y: place.y + LABEL_LIFT_ABOVE_ARROW, z: place.z });
  bindHover(arrow, label);

  const wrapper = document.createElement('a-entity');
  wrapper.append(arrow, label);
  return wrapper;
}

/** Pin "i" setinggi mata, selalu menghadap kamera. */
export function createInfoHotspot(info, onInfo) {
  const place = eyePlacement(info);

  const pin = createMeshEntity(createPinMesh());
  pin.setAttribute('class', 'clickable');
  pin.addEventListener('click', () => onInfo(info));

  const ring = createMeshEntity(createRingMesh());
  ring.setAttribute('position', '0 0 -0.01');
  ring.setAttribute('hotspot-pulse', { kind: 'ring' });

  const label = createLabel(info.title, { x: 0, y: -LABEL_DROP_BELOW_PIN, z: 0 });
  bindHover(pin, label);

  const wrapper = document.createElement('a-entity');
  wrapper.setAttribute('position', place);
  wrapper.setAttribute('look-at', '#rig');
  wrapper.append(ring, pin, label);
  return wrapper;
}
