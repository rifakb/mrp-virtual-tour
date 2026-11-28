/**
 * Widget kanvas untuk UI di dalam VR: panel info, tombol, tombol dok, dan latar panel.
 * Semua digambar dengan token DNA (ink, paper, Poppins) dan dibedakan lewat bentuk dan kontras, bukan warna.
 */
import { FONT_FAMILY, INK, PAPER, createPlane, roundedRect } from './textures.js';
import { METERS_PER_PX, ellipsize, infoPanelHeight, wrapByWidth } from './vr-layout.js';

// Lebih pekat dari token foto (0,88) karena panel ini berisi paragraf yang dibaca lama.
const SURFACE = 'rgba(23, 23, 23, 0.92)';
const SURFACE_STROKE = 'rgba(248, 248, 248, 0.18)';
const PANEL_RADIUS = 48;

const INFO_SPEC = {
  width: 1000,
  pad: 56,
  badgeH: 52,
  badgeFont: 28,
  titleFont: 56,
  titleLine: 70,
  bodyFont: 48,
  bodyLine: 68,
  gap: 28,
  maxTitleLines: 3,
  // Batas pengaman. Dengan lebar ini sekitar 270 karakter, lebih panjang dari semua teks info saat ini.
  maxBodyLines: 9,
};

const BUTTON_STYLES = {
  solid: { fill: PAPER, text: INK, note: 'rgba(23, 23, 23, 0.6)' },
  ghost: { fill: 'rgba(248, 248, 248, 0.14)', text: PAPER, note: 'rgba(248, 248, 248, 0.6)' },
  muted: { fill: 'rgba(248, 248, 248, 0.06)', text: 'rgba(248, 248, 248, 0.45)', note: 'rgba(248, 248, 248, 0.45)' },
  plain: { fill: null, text: 'rgba(248, 248, 248, 0.7)', note: '' },
};

const measureCtx = document.createElement('canvas').getContext('2d');

function measurer(font) {
  return (text) => {
    measureCtx.font = font;
    return measureCtx.measureText(text).width;
  };
}

const font = (weight, px) => `${weight} ${px}px ${FONT_FAMILY}`;

function drawSurface(ctx, width, height) {
  ctx.fillStyle = SURFACE;
  roundedRect(ctx, 1, 1, width - 2, height - 2, PANEL_RADIUS);
  ctx.fill();
  ctx.strokeStyle = SURFACE_STROKE;
  ctx.lineWidth = 2;
  ctx.stroke();
}

function sizeOf(widthPx, heightPx) {
  return { worldWidth: widthPx * METERS_PER_PX, worldHeight: heightPx * METERS_PER_PX };
}

/** Panel info: pil lantai, judul, isi. Tinggi mengikuti jumlah baris. */
export function createInfoPanelMesh({ badge, title, body }) {
  const spec = INFO_SPEC;
  const inner = spec.width - spec.pad * 2;
  const measureTitle = measurer(font(800, spec.titleFont));
  const measureBody = measurer(font(400, spec.bodyFont));

  const titleLines = wrapByWidth(title, inner, measureTitle).slice(0, spec.maxTitleLines);
  let bodyLines = wrapByWidth(body, inner, measureBody);
  if (bodyLines.length > spec.maxBodyLines) {
    bodyLines = bodyLines.slice(0, spec.maxBodyLines);
    bodyLines[spec.maxBodyLines - 1] = ellipsize(`${bodyLines[spec.maxBodyLines - 1]}\u2026`, inner, measureBody);
  }
  const height = infoPanelHeight({ titleLines: titleLines.length, bodyLines: bodyLines.length }, spec);
  const badgeText = badge.toUpperCase();

  const draw = (ctx, w, h) => {
    drawSurface(ctx, w, h);
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';

    ctx.font = font(600, spec.badgeFont);
    const badgeW = ctx.measureText(badgeText).width + 56;
    ctx.fillStyle = PAPER;
    roundedRect(ctx, spec.pad, spec.pad, badgeW, spec.badgeH, spec.badgeH / 2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.fillText(badgeText, spec.pad + 28, spec.pad + spec.badgeH / 2 + 2);

    let y = spec.pad + spec.badgeH + spec.gap;
    ctx.fillStyle = PAPER;
    ctx.font = font(800, spec.titleFont);
    for (const line of titleLines) {
      ctx.fillText(line, spec.pad, y + spec.titleLine / 2);
      y += spec.titleLine;
    }
    y += spec.gap;
    ctx.fillStyle = 'rgba(248, 248, 248, 0.92)';
    ctx.font = font(400, spec.bodyFont);
    for (const line of bodyLines) {
      ctx.fillText(line, spec.pad, y + spec.bodyLine / 2);
      y += spec.bodyLine;
    }
  };

  const mesh = createPlane({ canvasWidth: spec.width, canvasHeight: height, ...sizeOf(spec.width, height), draw });
  return { mesh, widthPx: spec.width, heightPx: height };
}

/** Latar panel menu dengan judul. Tombol-tombolnya entitas terpisah supaya masing-masing bisa ditatap. */
export function createPanelBackgroundMesh({ width, height, heading, headX, headY, headH }) {
  const draw = (ctx, w, h) => {
    drawSurface(ctx, w, h);
    ctx.fillStyle = PAPER;
    ctx.font = font(800, 36);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(heading, headX, headY + headH / 2 + 2);
  };
  return createPlane({ canvasWidth: width, canvasHeight: height, ...sizeOf(width, height), draw });
}

/** Tombol pil. `note` adalah keterangan kecil di kanan, mis. "Segera hadir". */
export function createButtonMesh({ label, widthPx, heightPx, variant = 'ghost', align = 'center', note = '' }) {
  const style = BUTTON_STYLES[variant];
  const fontPx = Math.round(heightPx * 0.48);
  const padX = Math.round(heightPx * 0.4);
  const measureLabel = measurer(font(600, fontPx));
  const measureNote = measurer(font(600, Math.round(fontPx * 0.62)));
  const noteWidth = note ? measureNote(note) + padX : 0;
  const text = ellipsize(label, widthPx - padX * 2 - noteWidth, measureLabel);

  const draw = (ctx, w, h) => {
    if (style.fill) {
      ctx.fillStyle = style.fill;
      roundedRect(ctx, 0, 0, w, h, h / 2);
      ctx.fill();
    }
    ctx.textBaseline = 'middle';
    ctx.fillStyle = style.text;
    ctx.font = font(600, fontPx);
    ctx.textAlign = align;
    ctx.fillText(text, align === 'center' ? w / 2 : padX, h / 2 + 2, w - padX * 2);
    if (note) {
      ctx.fillStyle = style.note;
      ctx.font = font(600, Math.round(fontPx * 0.62));
      ctx.textAlign = 'right';
      ctx.fillText(note, w - padX, h / 2 + 2);
    }
  };
  return createPlane({ canvasWidth: widthPx, canvasHeight: heightPx, ...sizeOf(widthPx, heightPx), draw });
}

const ICONS = {
  menu(ctx) {
    for (const [x, y] of [[3, 3], [14, 3], [3, 14], [14, 14]]) {
      roundedRect(ctx, x, y, 7, 7, 1.5);
      ctx.stroke();
    }
  },
  back(ctx) {
    ctx.stroke(new Path2D('M19 12H5M12 19l-7-7 7-7'));
  },
  'voice-on'(ctx) {
    ctx.stroke(new Path2D('M11 5 6 9H2v6h4l5 4V5z'));
    ctx.stroke(new Path2D('M15.54 8.46a5 5 0 0 1 0 7.07'));
    ctx.stroke(new Path2D('M19.07 4.93a10 10 0 0 1 0 14.14'));
  },
  'voice-off'(ctx) {
    ctx.stroke(new Path2D('M11 5 6 9H2v6h4l5 4V5z'));
    ctx.stroke(new Path2D('m22 9-6 6M16 9l6 6'));
  },
};

const DOCK_CANVAS = { width: 256, height: 340, radius: 112, labelH: 64 };
const DOCK_WORLD_WIDTH = 0.3;

/** Tombol dok: lingkaran berisi ikon dan pil label di bawahnya. Satu entitas, satu target tatap. */
export function createDockButtonMesh({ label, icon }) {
  const { width, height, radius, labelH } = DOCK_CANVAS;
  const centerX = width / 2;
  const centerY = radius + 8;
  const iconPx = 96;

  const draw = (ctx) => {
    ctx.fillStyle = SURFACE;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PAPER;
    ctx.lineWidth = 6;
    ctx.stroke();

    ctx.save();
    ctx.translate(centerX - iconPx / 2, centerY - iconPx / 2);
    ctx.scale(iconPx / 24, iconPx / 24);
    ctx.strokeStyle = PAPER;
    ctx.lineWidth = 1.9;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ICONS[icon](ctx);
    ctx.restore();

    const labelY = height - labelH - 4;
    ctx.fillStyle = SURFACE;
    roundedRect(ctx, 20, labelY, width - 40, labelH, labelH / 2);
    ctx.fill();
    ctx.fillStyle = PAPER;
    ctx.font = font(600, 34);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, centerX, labelY + labelH / 2 + 2);
  };

  const worldHeight = (DOCK_WORLD_WIDTH * height) / width;
  return createPlane({
    canvasWidth: width,
    canvasHeight: height,
    worldWidth: DOCK_WORLD_WIDTH,
    worldHeight,
    draw,
    redrawOnFonts: true,
  });
}

/** Bungkus mesh jadi entitas yang bisa ditatap atau diketuk. Membesar sedikit saat disorot. */
export function createPressable(mesh, onPress, hoverScale = 1.06) {
  const entity = document.createElement('a-entity');
  entity.setObject3D('mesh', mesh);
  entity.setAttribute('class', 'clickable');
  entity.addEventListener('mouseenter', () => entity.object3D.scale.setScalar(hoverScale));
  entity.addEventListener('mouseleave', () => entity.object3D.scale.setScalar(1));
  entity.addEventListener('click', onPress);
  return entity;
}

export function createStatic(mesh) {
  const entity = document.createElement('a-entity');
  entity.setObject3D('mesh', mesh);
  return entity;
}

const CLOSE_BUTTON = { widthPx: 520, heightPx: 120 };

/** Tombol Tutup besar di bawah panel, mudah ditatap dengan menunduk sedikit. */
export function createCloseButton(onClose) {
  const { widthPx, heightPx } = CLOSE_BUTTON;
  const button = createPressable(createButtonMesh({ label: 'Tutup', widthPx, heightPx, variant: 'solid' }), onClose);
  return { entity: button, height: heightPx * METERS_PER_PX };
}
