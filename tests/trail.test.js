import { describe, expect, it } from 'vitest';
import { createTrail } from '../src/ui/trail.js';

describe('createTrail', () => {
  it('titik pertama tidak punya titik sebelumnya', () => {
    const trail = createTrail();
    trail.visit('a');
    expect(trail.back()).toBeNull();
  });

  it('back mengembalikan titik sebelumnya', () => {
    const trail = createTrail();
    trail.visit('a');
    trail.visit('b');
    expect(trail.back()).toBe('a');
  });

  it('kunjungan ulang ke titik yang sama tidak menggandakan jejak', () => {
    const trail = createTrail();
    trail.visit('a');
    trail.visit('a');
    expect(trail.back()).toBeNull();
  });

  it('mundur beruntun menelusuri jalur ke belakang', () => {
    const trail = createTrail();
    for (const id of ['a', 'b', 'c']) trail.visit(id);
    // Pemanggil mencatat ulang titik tujuan lewat visit() setelah berpindah, seperti handleRoute.
    trail.visit(trail.back());
    expect(trail.back()).toBe('a');
  });

  it('jejak dibatasi agar tidak tumbuh tanpa batas', () => {
    const trail = createTrail(3);
    for (const id of ['a', 'b', 'c', 'd']) trail.visit(id);
    expect(trail.back()).toBe('c');
    trail.visit('c');
    expect(trail.back()).toBe('b');
  });
});
