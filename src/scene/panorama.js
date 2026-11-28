import { TOUR_DATA } from '../data/tour-data.js';
import { createInfoHotspot, createNavHotspot } from './hotspots.js';
import { disposeObject } from './textures.js';

const PANORAMA_DIR = `${import.meta.env.BASE_URL}panorama/`;

export const panoramaUrl = (file) => `${PANORAMA_DIR}${file}`;
export const thumbnailUrl = (file) => `${PANORAMA_DIR}thumb/${file}`;

/**
 * Pengelola panorama 360 dan hotspotnya.
 * Callback dikirim dari luar supaya modul ini tidak bergantung pada UI.
 */
export function createPanoramaViewer({ sky, hotspotContainer, onNavigate, onInfo }) {
  return {
    /** @returns {import('../data/tour-data.js').TourLocation | null} */
    show(locationId) {
      const data = TOUR_DATA[locationId];
      if (!data) return null;

      sky.setAttribute('src', panoramaUrl(data.panorama));
      sky.setAttribute('rotation', data.skyRotation);

      for (const child of hotspotContainer.children) disposeObject(child.object3D);
      hotspotContainer.replaceChildren(
        ...data.navHotspots.map((nav) => createNavHotspot(nav, data, onNavigate)),
        ...data.infoHotspots.map((info) => createInfoHotspot(info, onInfo)),
      );
      return data;
    },
  };
}
