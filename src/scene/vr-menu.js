import { FLOORS, floorIdOf } from '../data/floors.js';
import { METERS_PER_PX, PANEL, menuLayout, paginate, toLocal } from './vr-layout.js';
import { disposeObject } from './textures.js';
import {
  createButtonMesh,
  createCloseButton,
  createPanelBackgroundMesh,
  createPressable,
  createStatic,
} from './vr-widgets.js';

const ROWS_PER_PAGE = 5;
const TAB_GAP = 12;
// Sedikit di depan latar supaya tidak berebut kedalaman dengan bidang panel.
const FRONT_OFFSET = 0.012;

const idsOnFloor = (order, locations, floorId) =>
  order.filter((id) => locations[id] && floorIdOf(locations[id].floor) === floorId);

/**
 * Panel menu area di dalam VR: tab lantai, daftar titik, pager bila satu lantai lebih dari 5 titik.
 * Mengembalikan entitas yang siap ditempatkan oleh pemanggil.
 */
export function createMenuPanel({ order, locations, currentId, isUnavailable, onPick, onClose }) {
  const maxCount = Math.max(...FLOORS.map((floor) => idsOnFloor(order, locations, floor.id).length));
  const layout = menuLayout({ rows: ROWS_PER_PAGE, paged: maxCount > ROWS_PER_PAGE });
  const { width, height, pad } = layout;
  const innerWidth = width - pad * 2;

  const currentFloor = locations[currentId] ? floorIdOf(locations[currentId].floor) : null;
  const state = { floorId: currentFloor ?? FLOORS[0].id, page: 0 };

  const panel = document.createElement('a-entity');
  const background = createStatic(
    createPanelBackgroundMesh({ width, height, heading: 'MENU AREA', headX: pad, headY: layout.headY, headH: layout.headH }),
  );
  const content = document.createElement('a-entity');
  panel.append(background, content);

  function place(entity, box) {
    const { x, y } = toLocal(box, width, height);
    entity.setAttribute('position', { x, y, z: FRONT_OFFSET });
    content.append(entity);
  }

  function addButton(box, { label, variant, note, align, onPress }) {
    const mesh = createButtonMesh({ label, widthPx: box.w, heightPx: box.h, variant, note, align });
    const entity = onPress ? createPressable(mesh, onPress, 1.04) : createStatic(mesh);
    place(entity, box);
  }

  function renderTabs() {
    const tabW = (innerWidth - TAB_GAP * (FLOORS.length - 1)) / FLOORS.length;
    FLOORS.forEach((floor, index) => {
      const active = floor.id === state.floorId;
      addButton(
        { x: pad + index * (tabW + TAB_GAP), y: layout.tabsY, w: tabW, h: layout.tabH },
        {
          label: floor.label,
          variant: active ? 'solid' : 'ghost',
          onPress: active ? null : () => select(floor.id, 0),
        },
      );
    });
  }

  function renderRows(pageItems) {
    pageItems.forEach((id, index) => {
      const unavailable = isUnavailable(id);
      addButton(
        { x: pad, y: layout.rowYs[index], w: innerWidth, h: layout.rowH },
        {
          label: locations[id].title,
          align: 'left',
          variant: unavailable ? 'muted' : id === currentId ? 'solid' : 'ghost',
          note: unavailable ? 'Segera hadir' : '',
          onPress: unavailable ? null : () => onPick(id),
        },
      );
    });
  }

  function renderPager(page, pages) {
    if (pages < 2) return;
    const buttonW = (innerWidth - TAB_GAP * 2) / 3;
    const y = layout.pagerY;
    const h = layout.pagerH;
    addButton(
      { x: pad, y, w: buttonW, h },
      { label: 'Sebelumnya', variant: page > 0 ? 'ghost' : 'muted', onPress: page > 0 ? () => select(state.floorId, page - 1) : null },
    );
    addButton({ x: pad + buttonW + TAB_GAP, y, w: buttonW, h }, { label: `${page + 1} / ${pages}`, variant: 'plain' });
    addButton(
      { x: pad + (buttonW + TAB_GAP) * 2, y, w: buttonW, h },
      {
        label: 'Berikutnya',
        variant: page < pages - 1 ? 'ghost' : 'muted',
        onPress: page < pages - 1 ? () => select(state.floorId, page + 1) : null,
      },
    );
  }

  function render() {
    for (const child of content.children) disposeObject(child.object3D);
    content.replaceChildren();
    const { items, page, pages } = paginate(idsOnFloor(order, locations, state.floorId), state.page, ROWS_PER_PAGE);
    state.page = page;
    renderTabs();
    renderRows(items);
    renderPager(page, pages);
  }

  function select(floorId, page) {
    state.floorId = floorId;
    state.page = page;
    render();
  }

  render();

  const close = createCloseButton(onClose);
  close.entity.setAttribute('position', { x: 0, y: -((height * METERS_PER_PX) / 2 + PANEL.closeGap + close.height / 2), z: FRONT_OFFSET });
  panel.append(close.entity);
  return panel;
}
