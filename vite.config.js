import { defineConfig } from 'vite';

export default defineConfig({
  // Path relatif supaya hasil build jalan di host mana pun, termasuk subfolder (GitHub Pages).
  base: './',
  build: {
    // A-Frame (bundle Three.js) memang besar, peringatan bawaan 500 kB tidak relevan di sini.
    chunkSizeWarningLimit: 2500,
  },
});
