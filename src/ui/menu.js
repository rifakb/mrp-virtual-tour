import { FLOORS, floorIdOf, floorLabel } from '../data/floors.js';
import { ICON_ARROW_RIGHT, ICON_LOCK } from './icons.js';
import { setProtectedImage } from './protected-image.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function markUnavailable(card, badge, arrow) {
  card.disabled = true;
  badge.className = 'pill area-card__badge';
  badge.textContent = 'Segera hadir';
  arrow.innerHTML = ICON_LOCK;
}

function createCard(location, { getThumbnail, onSelect, onMissing, isUnavailable }) {
  const card = el('button', 'area-card');
  card.type = 'button';

  const media = el('span', 'area-card__media');
  const image = el('span', 'area-card__image protected-image');
  image.setAttribute('role', 'img');
  image.setAttribute('aria-label', `Foto panorama ${location.title}`);
  const badge = el('span', 'pill pill--on-photo area-card__badge', floorLabel(location.floor));
  media.append(image, badge);

  const body = el('span', 'area-card__body');
  const arrow = el('span', 'area-card__arrow');
  arrow.setAttribute('aria-hidden', 'true');
  arrow.innerHTML = ICON_ARROW_RIGHT;
  body.append(el('span', 'area-card__title', location.title), arrow);

  card.append(media, body);
  card.addEventListener('click', () => onSelect(location.id));
  if (isUnavailable(location.id)) markUnavailable(card, badge, arrow);

  // Foto yang belum ada (mis. Lobi Dalam) ditandai "Segera hadir" supaya tidak membuka layar kosong.
  // Gambar tampil sebagai background-image, jadi ketersediaannya dicek lewat elemen Image yang tidak dipasang ke DOM.
  const thumbnailUrl = getThumbnail(location.panorama);
  const probe = new Image();
  probe.onload = () => {
    setProtectedImage(image, thumbnailUrl);
    image.classList.add('is-loaded');
  };
  probe.onerror = () => {
    markUnavailable(card, badge, arrow);
    onMissing(location.id);
  };
  probe.src = thumbnailUrl;
  return card;
}

/** Tab lantai dan grid kartu Pilih Area, urutan kartu mengikuti `order`. */
export function initMenu({ tabsEl, gridEl, order, locations, getThumbnail, onSelect, onMissing, isUnavailable }) {
  let selected = FLOORS[0].id;
  const tabs = new Map();

  function renderGrid() {
    const cards = order
      .map((id) => locations[id])
      .filter((location) => location && floorIdOf(location.floor) === selected)
      .map((location) => createCard(location, { getThumbnail, onSelect, onMissing, isUnavailable }));
    gridEl.replaceChildren(...cards);
    gridEl.setAttribute('aria-labelledby', `tab-${selected}`);
  }

  function select(floorId) {
    selected = floorId;
    for (const [id, tab] of tabs) {
      const active = id === floorId;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    }
    renderGrid();
  }

  for (const floor of FLOORS) {
    const tab = el('button', 'pill-tab', floor.label);
    tab.type = 'button';
    tab.id = `tab-${floor.id}`;
    tab.setAttribute('role', 'tab');
    tab.addEventListener('click', () => select(floor.id));
    tabs.set(floor.id, tab);
  }
  tabsEl.replaceChildren(...tabs.values());

  // Panah kiri dan kanan memindahkan tab, sesuai pola tab ARIA.
  tabsEl.addEventListener('keydown', (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    const index = FLOORS.findIndex((floor) => floor.id === selected);
    const next = FLOORS[(index + step + FLOORS.length) % FLOORS.length];
    select(next.id);
    tabs.get(next.id).focus();
  });

  select(selected);

  return {
    /** Buka tab lantai milik titik ini, supaya kembali ke menu terasa kontekstual. */
    selectFloorOf(location) {
      const id = floorIdOf(location.floor);
      if (id && id !== selected) select(id);
    },
  };
}
