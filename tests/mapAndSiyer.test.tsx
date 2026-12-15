import { describe, it, expect } from 'vitest';
import { MAP_POIS, calculateDistanceAndBearing } from '../src/data/mapData';
import { SIYER_PLACES } from '../src/data/siyerPlaces';

describe('Task 7: Offline Mecca/Medina Vector Map, 47 Siyer Sites & Hotel Compass', () => {
  it('contains all 47 Siyer and sacred sites with topics TOC and source citations', () => {
    expect(SIYER_PLACES.length).toBe(47);
    const names = SIYER_PLACES.map((p) => p.nameTr).join(' ');
    expect(names).toContain('Kâbe');
    expect(names).toContain('Mescid-i Nebevî');
    expect(names).toContain('Bedir');
    expect(names).toContain('Hayber');
    expect(names).toContain('Taif');
    expect(names).toContain('Hendek');
    expect(names).toContain('Hicret');
    expect(names).toContain('Eris');
    for (const p of SIYER_PLACES) {
      expect(p.topics.length).toBeGreaterThanOrEqual(2);
      expect(p.source.length).toBeGreaterThan(3);
    }
  });

  it('includes categorized offline POIs for gates, Kadın WC, abdest, Zemzem, health, bus, market/food & parking', () => {
    const cats = new Set(MAP_POIS.map((p) => p.category));
    expect(cats.has('kapilar')).toBe(true);
    expect(cats.has('kadin_wc')).toBe(true);
    expect(cats.has('abdest')).toBe(true);
    expect(cats.has('zemzem')).toBe(true);
    expect(cats.has('saglik')).toBe(true);
    expect(cats.has('otobus')).toBe(true);
    expect(cats.has('market_yemek')).toBe(true);
    expect(cats.has('otopark')).toBe(true);
  });

  it('computes accurate meter distance and compass bearing for Beni Otele Götür', () => {
    const res = calculateDistanceAndBearing(
      { lat: 21.4225, lng: 39.8262 },
      { lat: 21.4190, lng: 39.8262 }
    );
    expect(res.meters).toBeGreaterThan(350);
    expect(res.meters).toBeLessThan(430);
    expect(res.bearingDeg).toBeGreaterThan(170);
    expect(res.bearingDeg).toBeLessThan(190);
  });
});
