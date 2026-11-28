import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { createVoiceover } from '../src/audio/voiceover.js';
import { expectedClips, infoClip, locationClip } from '../src/audio/voiceover-files.js';
import { TOUR_DATA } from '../src/data/tour-data.js';

const EM_DASH = '\u2014';
const EN_DASH = '\u2013';
const SCRIPT_PATH = resolve(import.meta.dirname, '../docs/NASKAH-VOICE-OVER.md');

/** Naskah per berkas: judul `###` berupa nama file, isinya sampai judul berikutnya. */
function readScripts() {
  const doc = readFileSync(SCRIPT_PATH, 'utf8');
  return doc
    .split(/^### /m)
    .slice(1)
    .map((block) => {
      const [head, ...rest] = block.split('\n');
      return [head.trim(), rest.join('\n').split(/^## /m)[0].trim()];
    });
}

describe('penamaan berkas voice over', () => {
  it('narasi titik dan pin info memakai pola yang disepakati', () => {
    expect(locationClip('aula-diskusi')).toBe('aula-diskusi.mp3');
    expect(infoClip('aula-diskusi', 0)).toBe('aula-diskusi-info-1.mp3');
    expect(infoClip('aula-diskusi', 1)).toBe('aula-diskusi-info-2.mp3');
  });

  it('semua nama berkas unik dan berakhiran .mp3', () => {
    const clips = expectedClips(TOUR_DATA);
    expect(new Set(clips).size).toBe(clips.length);
    for (const clip of clips) expect(clip).toMatch(/^[a-z0-9-]+\.mp3$/);
  });
});

describe('naskah voice over', () => {
  const scripts = readScripts();

  it('punya tepat satu naskah untuk setiap berkas yang dibutuhkan', () => {
    const names = scripts.map(([name]) => name);
    expect(new Set(names).size).toBe(names.length);
    expect([...names].sort()).toEqual([...expectedClips(TOUR_DATA)].sort());
  });

  it.each(scripts)('%s: teks tidak kosong dan aman dibaca suara sintetis', (_name, text) => {
    expect(text.length).toBeGreaterThan(40);
    expect(text, 'angka harus dieja').not.toMatch(/\d/);
    expect(text, 'simbol & harus ditulis \"dan\"').not.toContain('&');
    expect(text).not.toContain(EM_DASH);
    expect(text).not.toContain(EN_DASH);
  });
});

function fakeAudio({ playResult = () => Promise.resolve() } = {}) {
  const handlers = {};
  return {
    src: '',
    preload: '',
    addEventListener: (type, handler) => {
      handlers[type] = handler;
    },
    emit: (type) => handlers[type]?.(),
    pause: vi.fn(),
    play: vi.fn(playResult),
  };
}

function memoryStorage(initial = null) {
  let value = initial;
  return { get: () => value, set: (next) => (value = next) };
}

const rejectWith = (name) => () => Promise.reject(Object.assign(new Error(name), { name }));
const flush = () => new Promise((done) => setTimeout(done, 0));

describe('createVoiceover', () => {
  it('memutar narasi titik dari baseUrl yang diberikan', () => {
    const audio = fakeAudio();
    const voice = createVoiceover({ baseUrl: 'audio/', createAudio: () => audio, storage: memoryStorage() });
    voice.playLocation('teras-utama');
    expect(audio.src).toBe('audio/teras-utama.mp3');
    expect(audio.play).toHaveBeenCalledTimes(1);
  });

  it('tidak memutar apa pun bila suara dimatikan dari sesi sebelumnya', () => {
    const audio = fakeAudio();
    const voice = createVoiceover({ createAudio: () => audio, storage: memoryStorage('0') });
    voice.playLocation('teras-utama');
    expect(voice.isEnabled()).toBe(false);
    expect(audio.play).not.toHaveBeenCalled();
  });

  it('mematikan suara menghentikan audio, menyimpan pilihan, dan memberi tahu pendengar', () => {
    const audio = fakeAudio();
    const storage = memoryStorage();
    const onEnabledChange = vi.fn();
    const voice = createVoiceover({ createAudio: () => audio, storage, onEnabledChange });
    voice.playLocation('teras-utama');
    audio.pause.mockClear();

    voice.toggle();
    expect(audio.pause).toHaveBeenCalled();
    expect(storage.get()).toBe('0');
    expect(onEnabledChange).toHaveBeenCalledWith(false);
  });

  it('menyalakan kembali suara mengulang narasi titik dari awal', () => {
    const audio = fakeAudio();
    const voice = createVoiceover({ baseUrl: 'a/', createAudio: () => audio, storage: memoryStorage() });
    voice.playLocation('lobi-dalam');
    voice.toggle();
    audio.play.mockClear();

    voice.toggle();
    expect(audio.src).toBe('a/lobi-dalam.mp3');
    expect(audio.play).toHaveBeenCalledTimes(1);
  });

  it('narasi pin menggantikan narasi titik, dan setelah stop yang diulang adalah narasi titik', () => {
    const audio = fakeAudio();
    const voice = createVoiceover({ baseUrl: 'a/', createAudio: () => audio, storage: memoryStorage() });
    voice.playLocation('salat-utara');
    voice.playInfo('salat-utara', 0);
    expect(audio.src).toBe('a/salat-utara-info-1.mp3');

    voice.stop();
    voice.toggle();
    voice.toggle();
    expect(audio.src).toBe('a/salat-utara.mp3');
  });

  it('leave melupakan titik terakhir sehingga menyalakan suara tidak memutar apa pun', () => {
    const audio = fakeAudio();
    const voice = createVoiceover({ createAudio: () => audio, storage: memoryStorage() });
    voice.playLocation('salat-utara');
    voice.leave();
    voice.toggle();
    audio.play.mockClear();
    voice.toggle();
    expect(audio.play).not.toHaveBeenCalled();
  });

  it('berkas narasi titik yang hilang tidak mengganggu pengguna', () => {
    const audio = fakeAudio();
    const onUnavailable = vi.fn();
    const voice = createVoiceover({ createAudio: () => audio, storage: memoryStorage(), onUnavailable });
    voice.playLocation('teras-utama');
    audio.emit('error');
    expect(onUnavailable).not.toHaveBeenCalled();
  });

  it('berkas pin yang hilang diberi tahu karena pengguna sendiri yang mengetuknya', async () => {
    const audio = fakeAudio({ playResult: rejectWith('NotSupportedError') });
    const onUnavailable = vi.fn();
    const voice = createVoiceover({ createAudio: () => audio, storage: memoryStorage(), onUnavailable });
    voice.playInfo('teras-utama', 0);
    await flush();
    expect(onUnavailable).toHaveBeenCalledTimes(1);
  });

  it('pemutaran otomatis yang ditolak peramban tidak dianggap berkas hilang', async () => {
    const audio = fakeAudio({ playResult: rejectWith('NotAllowedError') });
    const onUnavailable = vi.fn();
    const voice = createVoiceover({ createAudio: () => audio, storage: memoryStorage(), onUnavailable });
    voice.playInfo('teras-utama', 0);
    await flush();
    expect(onUnavailable).not.toHaveBeenCalled();
  });
});
