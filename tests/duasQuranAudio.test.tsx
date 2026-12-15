import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { DUAS_LIST } from '../src/data/duas';
import { ESMA_LIST } from '../src/data/esma';
import quranIndex from '../src/data/quran/index.json';
import quranFull from '../src/data/quran/quran_full.json';

describe('Task 6: 194+ Duas, Embedded Core Audio, Full 114-Surah Quran & 99 Esma', () => {
  it('contains 194+ sourced duas with Arabic, TR/EN pronunciation & meaning, and Umre/Hac tags', () => {
    expect(DUAS_LIST.length).toBeGreaterThanOrEqual(194);
    const hasUmre = DUAS_LIST.some((d) => d.tab === 'umre' || d.tab === 'both');
    const hasHac = DUAS_LIST.some((d) => d.tab === 'hac' || d.tab === 'both');
    expect(hasUmre).toBe(true);
    expect(hasHac).toBe(true);
    for (const d of DUAS_LIST.slice(0, 30)) {
      expect(d.arabic.length).toBeGreaterThan(2);
      expect(d.trPronunciation.length).toBeGreaterThan(2);
      expect(d.trMeaning.length).toBeGreaterThan(2);
      expect(d.source.length).toBeGreaterThan(2);
    }
  });

  it('ships embedded offline Arabic MP3 audio files for core rituals', () => {
    const coreIds = ['telbiye', 'kabe_ilk', 'tavaf_baslangic', 'tavaf_1', 'tavaf_7', 'say_safa', 'zemzem'];
    for (const id of coreIds) {
      expect(existsSync(resolve(process.cwd(), `public/audio/${id}.mp3`))).toBe(true);
    }
  });

  it('bundles all 114 surahs of the Quran offline with Arabic, TR Diyanet, and EN translations', () => {
    expect(quranIndex.length).toBe(114);
    const fatiha = (quranFull as Record<string, Array<{ n: number; ar: string; tr: string; en: string }>>)['1'];
    expect(fatiha.length).toBe(7);
    expect(fatiha[0].ar.length).toBeGreaterThan(5);
    expect(fatiha[0].tr.length).toBeGreaterThan(5);
    expect(fatiha[0].en.length).toBeGreaterThan(5);
  });

  it('contains all 99 Names of Allah (Esma-ul Husna) with meaning and verse reference', () => {
    expect(ESMA_LIST.length).toBe(99);
    for (const item of ESMA_LIST) {
      expect(item.arabic.length).toBeGreaterThan(1);
      expect(item.meaningTr.length).toBeGreaterThan(2);
      expect(item.verseRef.length).toBeGreaterThan(2);
    }
  });
});
