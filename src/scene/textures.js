/**
 * Tekstur kanvas untuk elemen di dalam scene. Teks WebGL memakai Poppins lewat kanvas 2D,
 * jadi font yang sama dengan UI HTML tanpa perlu atlas font terpisah.
 */
export const FONT_FAMILY = "Poppins, -apple-system, 'Segoe UI', sans-serif";
export const INK = '#171717';
export const PAPER = '#F8F8F8';

const LABEL_FONT_PX = 38;
const LABEL_LINE_PX = 52;
const LABEL_PAD_PX = 26;
const LABEL_MAX_CHARS = 22;
const LABEL_MAX_LINES = 3;
const METERS_PER_LABEL_PX = 0.003;

// Menunggu font siap supaya ukuran pil teks terukur dengan font sebenarnya, bukan font cadangan.
export const fontsReady = (async () => {
  try {
    await Promise.all([
      document.fonts.load('400 48px Poppins'),
      document.fonts.load('600 38px Poppins'),
      document.fonts.load('800 150px Poppins'),
    ]);
  } catch {
    // Font cadangan sistem tetap terbaca, hanya bentuknya berbeda.
  }
})();

export function roundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}

function wrapLines(text) {
  const lines = [];
  let line = '';
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (next.length > LABEL_MAX_CHARS && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines.slice(0, LABEL_MAX_LINES);
}

// Anisotropi menjaga panah lantai tetap tajam saat dilihat miring dari ketinggian mata.
const TEXTURE_ANISOTROPY = 8;
const LABEL_PIXEL_RATIO = 2;

/**
 * Bidang bertekstur kanvas. `draw` selalu menerima ukuran logis (canvasWidth x canvasHeight),
 * sedangkan kanvas fisiknya dikali `pixelRatio` agar tepi teks dan garis tidak pecah.
 */
export function createPlane({ canvasWidth, canvasHeight, worldWidth, worldHeight, draw, redrawOnFonts, pixelRatio = 1 }) {
  const { THREE } = window.AFRAME;
  const canvas = document.createElement('canvas');
  canvas.width = canvasWidth * pixelRatio;
  canvas.height = canvasHeight * pixelRatio;

  const texture = new THREE.CanvasTexture(canvas);
  if (THREE.SRGBColorSpace) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = TEXTURE_ANISOTROPY;

  const render = () => {
    const ctx = canvas.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    draw(ctx, canvasWidth, canvasHeight);
    texture.needsUpdate = true;
  };
  render();
  if (redrawOnFonts) fontsReady.then(render);

  const material = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
    side: THREE.DoubleSide,
  });
  return new THREE.Mesh(new THREE.PlaneGeometry(worldWidth, worldHeight), material);
}

/**
 * Tiga chevron simetris, ujung ke atas kanvas (arah tujuan). Jarak antarbaris sama,
 * chevron terdepan paling pekat lalu memudar ke belakang. Kontur gelap tipis menjaga
 * keterbacaan di lantai terang maupun gelap.
 */
const ARROW_CANVAS_PX = 512;
const ARROW_WORLD_M = 1.2;
const ARROW_HALF_WIDTH_PX = 170;
const ARROW_DEPTH_PX = 96;
const ARROW_ROW_GAP_PX = 130;
const ARROW_FIRST_APEX_PX = 100;
const ARROW_OUTLINE_PX = 44;
const ARROW_FILL_PX = 26;
const ARROW_ROW_ALPHA = [1, 0.72, 0.46];

export function createArrowMesh() {
  const draw = (ctx, size) => {
    const cx = size / 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ARROW_ROW_ALPHA.forEach((alpha, row) => {
      const apexY = ARROW_FIRST_APEX_PX + ARROW_ROW_GAP_PX * row;
      ctx.globalAlpha = alpha;
      for (const [width, color] of [[ARROW_OUTLINE_PX, INK], [ARROW_FILL_PX, '#FFFFFF']]) {
        ctx.lineWidth = width;
        ctx.strokeStyle = color;
        ctx.beginPath();
        ctx.moveTo(cx - ARROW_HALF_WIDTH_PX, apexY + ARROW_DEPTH_PX);
        ctx.lineTo(cx, apexY);
        ctx.lineTo(cx + ARROW_HALF_WIDTH_PX, apexY + ARROW_DEPTH_PX);
        ctx.stroke();
      }
    });
    ctx.globalAlpha = 1;
  };
  return createPlane({
    canvasWidth: ARROW_CANVAS_PX,
    canvasHeight: ARROW_CANVAS_PX,
    worldWidth: ARROW_WORLD_M,
    worldHeight: ARROW_WORLD_M,
    draw,
  });
}

/** Penanda info: cincin putih, isi hitam, huruf "i". Dibedakan dari panah lewat bentuk, bukan warna. */
export function createPinMesh() {
  const draw = (ctx, w, h) => {
    const cx = w / 2;
    const cy = h / 2;
    ctx.fillStyle = PAPER;
    ctx.beginPath();
    ctx.arc(cx, cy, 122, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(cx, cy, 104, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PAPER;
    ctx.font = `800 150px ${FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('i', cx, cy + 8);
  };
  return createPlane({ canvasWidth: 256, canvasHeight: 256, worldWidth: 0.55, worldHeight: 0.55, draw, redrawOnFonts: true });
}

/** Cincin tipis yang membesar dan memudar di sekitar pin. */
export function createRingMesh() {
  const draw = (ctx, w, h) => {
    ctx.strokeStyle = PAPER;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 118, 0, Math.PI * 2);
    ctx.stroke();
  };
  return createPlane({ canvasWidth: 256, canvasHeight: 256, worldWidth: 0.55, worldHeight: 0.55, draw });
}

/** Pil label gelap dengan teks terang, membungkus ke beberapa baris agar tidak melebar. */
export function createLabelMesh(text) {
  const measure = document.createElement('canvas').getContext('2d');
  measure.font = `600 ${LABEL_FONT_PX}px ${FONT_FAMILY}`;
  const lines = wrapLines(text);
  const textWidth = Math.max(...lines.map((line) => measure.measureText(line).width));
  const canvasWidth = Math.ceil(textWidth + LABEL_PAD_PX * 2);
  const canvasHeight = lines.length * LABEL_LINE_PX + LABEL_PAD_PX;

  const draw = (ctx, w, h) => {
    ctx.fillStyle = 'rgba(23, 23, 23, 0.88)';
    roundedRect(ctx, 1, 1, w - 2, h - 2, Math.min(h / 2, 40));
    ctx.fill();
    ctx.strokeStyle = 'rgba(248, 248, 248, 0.18)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = PAPER;
    ctx.font = `600 ${LABEL_FONT_PX}px ${FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    lines.forEach((line, index) => {
      ctx.fillText(line, w / 2, LABEL_PAD_PX / 2 + LABEL_LINE_PX * (index + 0.5));
    });
  };

  return createPlane({
    canvasWidth,
    canvasHeight,
    worldWidth: canvasWidth * METERS_PER_LABEL_PX,
    worldHeight: canvasHeight * METERS_PER_LABEL_PX,
    draw,
    pixelRatio: LABEL_PIXEL_RATIO,
  });
}

/** Lepaskan memori GPU milik hotspot lama sebelum diganti saat pindah titik. */
export function disposeObject(object3D) {
  object3D.traverse((node) => {
    node.geometry?.dispose();
    node.material?.map?.dispose();
    node.material?.dispose();
  });
}
