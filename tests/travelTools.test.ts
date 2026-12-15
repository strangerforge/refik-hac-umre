import { describe, it, expect } from 'vitest';
import { CHECKLIST_ITEMS } from '../src/data/checklists';
import { SAMPLE_PROGRAMS, generateItinerary } from '../src/data/programs';
import { ROAD_TRIP_STAGES, PARKING_LOTS } from '../src/data/roadTrip';
import { calculateTripBudget } from '../src/services/budget';

describe('Task 8: Checklists, Trip Planner, Multi-Currency Budget & Road-Trip Guide', () => {
  it('includes mandatory critical hints plus Manevi, Kadınlara Özel, and Otelden Çıkış tabs', () => {
    const joined = CHECKLIST_ITEMS.map((c) => c.titleTr).join(' ');
    expect(joined).toContain('6 ay');
    expect(joined).toContain('Menenjit');
    expect(joined).toContain('2 takım');
    const tabs = new Set(CHECKLIST_ITEMS.map((c) => c.tab));
    expect(tabs.has('zorunlu')).toBe(true);
    expect(tabs.has('manevi')).toBe(true);
    expect(tabs.has('kadin')).toBe(true);
    expect(tabs.has('otel_cikis')).toBe(true);
  });

  it('generates balanced day-by-day itinerary and includes 7-day & 10-day sample programs', () => {
    const days = generateItinerary('2026-12-20', 5, 3, 'mekke', 2);
    expect(days.length).toBe(8);
    expect(SAMPLE_PROGRAMS.some((p) => p.daysCount === 7)).toBe(true);
    expect(SAMPLE_PROGRAMS.some((p) => p.daysCount === 10)).toBe(true);
  });

  it('converts TRY/SAR/USD/EUR expenses accurately and calculates per-person cost', () => {
    const res = calculateTripBudget(
      [
        { id: '1', category: 'official', title: 'Vize', amount: 100, currency: 'USD', date: '2026-12-14' },
        { id: '2', category: 'food', title: 'Yemek', amount: 100, currency: 'SAR', date: '2026-12-14' },
        { id: '3', category: 'transport', title: 'Harç', amount: 1000, currency: 'TRY', date: '2026-12-14' },
      ],
      2,
      'TRY',
      { TRY: 1, SAR: 10, USD: 37, EUR: 40 }
    );
    // 100*37 + 100*10 + 1000 = 5700 TRY total, 2850 per person, 3700 official
    expect(res.total).toBe(5700);
    expect(res.perPerson).toBe(2850);
    expect(res.officialFees).toBe(3700);
  });

  it('includes 11-stage road-trip route simulation and Mecca/Medina parking guide', () => {
    expect(ROAD_TRIP_STAGES.length).toBe(11);
    expect(PARKING_LOTS.some((p) => p.name.includes('Kudai'))).toBe(true);
    expect(PARKING_LOTS.some((p) => p.city === 'medine')).toBe(true);
  });
});
