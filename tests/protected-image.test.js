import { describe, expect, it } from 'vitest';
import { cssUrl, isProtectedTarget } from '../src/ui/protected-image.js';

describe('cssUrl', () => {
  it('membungkus URL biasa', () => {
    expect(cssUrl('./panorama/a.webp')).toBe('url("./panorama/a.webp")');
  });

  it('meng-escape tanda kutip dan backslash agar nilai CSS tidak pecah', () => {
    expect(cssUrl('a"b\\c.webp')).toBe('url("a%22b%5Cc.webp")');
  });
});

describe('isProtectedTarget', () => {
  const withClosest = (match) => ({ closest: (selector) => (selector.includes(match) ? {} : null) });

  it('true untuk elemen di dalam wadah gambar atau scene', () => {
    expect(isProtectedTarget(withClosest('.protected-image'))).toBe(true);
  });

  it('false untuk target tanpa closest atau di luar wadah', () => {
    expect(isProtectedTarget(null)).toBe(false);
    expect(isProtectedTarget({})).toBe(false);
    expect(isProtectedTarget(withClosest('.tidak-ada'))).toBe(false);
  });
});
