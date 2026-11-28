import { describe, expect, it } from 'vitest';
import { parseRoute } from '../src/ui/router.js';

describe('parseRoute', () => {
  it.each([
    ['', { name: 'intro' }],
    ['#/', { name: 'intro' }],
    ['#/area', { name: 'areas' }],
    ['#/tur/halaman-depan', { name: 'tour', id: 'halaman-depan' }],
    ['#/tur/salat%20utara', { name: 'tour', id: 'salat utara' }],
  ])('"%s"', (hash, expected) => {
    expect(parseRoute(hash)).toEqual(expected);
  });

  it('rute tur tanpa id kembali ke pembuka', () => {
    expect(parseRoute('#/tur')).toEqual({ name: 'intro' });
  });

  it('rute tidak dikenal kembali ke pembuka', () => {
    expect(parseRoute('#/entah')).toEqual({ name: 'intro' });
  });
});
