import { describe, it, expect } from 'vitest';
import {
  WORSHIP_FLOWS,
  filterStepsByPreferences,
} from '../src/data/guides';
import {
  GLOSSARY_TERMS,
  FAQ_ITEMS,
  ILMIHAL_CHAPTERS,
  IHRAM_INCIDENTS,
  evaluateIhramIncident,
  KURBAN_RULES,
  MIKAT_POINTS,
  POST_UMRAH_SECTIONS,
} from '../src/data/library';

describe('Task 4: 5 Worship Guides (4 Madhhabs, Gender) & Diyanet Reference Library', () => {
  it('provides all 5 worship flows with madhhab rulings and Sunnah/Nafl toggle filtering', () => {
    expect(WORSHIP_FLOWS.map((f) => f.id)).toEqual([
      'umre',
      'temettu',
      'kiran',
      'ifrad',
      'medine',
    ]);

    const fullUmre = filterStepsByPreferences('umre', 'hanefi', 'male', false, true);
    const minimalUmre = filterStepsByPreferences('umre', 'hanefi', 'male', false, false);
    expect(fullUmre.length).toBeGreaterThan(minimalUmre.length);
    expect(
      minimalUmre.every((s) => ['farz', 'rukun', 'sart', 'vacip'].includes(s.rulingByMadhhab.hanefi))
    ).toBe(true);
  });

  it('adapts rulings for women and female special state mode', () => {
    const steps = filterStepsByPreferences('umre', 'hanefi', 'female', true, true);
    const hasSpecialGuidance = steps.some((s) => Boolean(s.femaleSpecialNoteTr));
    expect(hasSpecialGuidance).toBe(true);
  });

  it('includes 90+ glossary terms and explicit source citations across all fiqh items', () => {
    expect(GLOSSARY_TERMS.length).toBeGreaterThanOrEqual(90);
    expect(FAQ_ITEMS.length).toBeGreaterThanOrEqual(20);
    expect(ILMIHAL_CHAPTERS.length).toBeGreaterThanOrEqual(6);
    expect(MIKAT_POINTS.length).toBeGreaterThanOrEqual(7);
    expect(KURBAN_RULES.length).toBeGreaterThanOrEqual(4);
    expect(POST_UMRAH_SECTIONS.length).toBeGreaterThanOrEqual(4);

    for (const faq of FAQ_ITEMS) expect(faq.source.trim().length).toBeGreaterThan(3);
    for (const ch of ILMIHAL_CHAPTERS) expect(ch.source.trim().length).toBeGreaterThan(3);
    for (const k of KURBAN_RULES) expect(k.source.trim().length).toBeGreaterThan(3);
  });

  it('evaluates Ihram incident penalties per madhhab', () => {
    expect(IHRAM_INCIDENTS.length).toBeGreaterThanOrEqual(10);
    const result = evaluateIhramIncident(IHRAM_INCIDENTS[0].id, 'hanefi');
    expect(result).not.toBeNull();
    expect(result!.penaltyTr.length).toBeGreaterThan(5);
    expect(result!.source.length).toBeGreaterThan(3);
  });
});
