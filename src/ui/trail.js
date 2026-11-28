/**
 * Jejak titik yang dikunjungi, untuk tombol Kembali di dalam VR. Mode VR tidak punya tombol Back
 * browser, dan riwayat browser bisa berisi layar HTML yang tidak terlihat di VR.
 */
export function createTrail(limit = 50) {
  const stack = [];
  return {
    visit(id) {
      if (stack.at(-1) === id) return;
      stack.push(id);
      if (stack.length > limit) stack.shift();
    },
    /** Titik sebelumnya, atau null bila ini titik pertama. Titik yang dikembalikan dicatat ulang lewat visit(). */
    back() {
      if (stack.length < 2) return null;
      stack.pop();
      return stack.pop();
    },
  };
}
