import { describe, it, expect } from 'vitest';
import {
  createTawafState,
  processGpsPoint,
  incrementManualLap,
  undoLap,
  toggleWuduPause,
  KAABA_CENTER,
  SAFA_POINT,
  MARWA_POINT,
} from '../src/services/tawafEngine';
import { exportCompletionPdf } from '../src/services/pdfExport';

describe('Task 5: GPS Tawaf & Sa’y Engine, Indoor Drift Guard, Pause & PDF Certificate', () => {
  it('counts 1 full counter-clockwise Tawaf lap around the Kaaba and triggers Rukn al-Yamani', () => {
    let state = createTawafState('umrah_tawaf', 1000);
    const radiusDeg = 0.00035; // ~38m radius around Kaaba
    // 16 points counter-clockwise starting from Hajar al-Aswad (SE ~ -45deg -> CCW increases angle)
    let ruknTriggered = false;
    for (let i = 0; i <= 16; i++) {
      const angleRad = (-Math.PI / 4) + (i / 16) * 2 * Math.PI;
      const lat = KAABA_CENTER.lat + radiusDeg * Math.sin(angleRad);
      const lng = KAABA_CENTER.lng + radiusDeg * Math.cos(angleRad);
      state = processGpsPoint(state, { lat, lng, accuracy: 8, timestamp: 1000 + i * 5000 });
      if (state.justHitRuknYamani) ruknTriggered = true;
    }
    expect(state.completedLaps).toBe(1);
    expect(ruknTriggered).toBe(true);
    expect(state.ruknYamaniAlertedInLap).toBe(false);
    expect(state.lapDurations.length).toBe(1);
    expect(state.gpsWeakWarning).toBe(false);
  });

  it('rejects noisy indoor GPS readings (accuracy > 35m or sudden jump) without false laps', () => {
    let state = createTawafState('umrah_tawaf', 1000);
    state = processGpsPoint(state, {
      lat: KAABA_CENTER.lat + 0.0003,
      lng: KAABA_CENTER.lng,
      accuracy: 10,
      timestamp: 2000,
    });
    // Noisy indoor reading
    state = processGpsPoint(state, {
      lat: KAABA_CENTER.lat - 0.0003,
      lng: KAABA_CENTER.lng,
      accuracy: 65,
      timestamp: 4000,
    });
    expect(state.completedLaps).toBe(0);
    expect(state.gpsWeakWarning).toBe(true);

    // Impossible sudden 500m jump within 1 second
    state = processGpsPoint(state, {
      lat: KAABA_CENTER.lat + 0.005,
      lng: KAABA_CENTER.lng + 0.005,
      accuracy: 12,
      timestamp: 5000,
    });
    expect(state.completedLaps).toBe(0);
  });

  it('freezes counting while paused for wudu and supports manual +1 / undo', () => {
    let state = createTawafState('nafile_tawaf', 1000);
    state = incrementManualLap(state, 60000);
    expect(state.completedLaps).toBe(1);
    state = toggleWuduPause(state, 70000);
    expect(state.isPaused).toBe(true);
    state = processGpsPoint(state, {
      lat: KAABA_CENTER.lat + 0.0003,
      lng: KAABA_CENTER.lng,
      accuracy: 5,
      timestamp: 80000,
    });
    expect(state.completedLaps).toBe(1);
    state = toggleWuduPause(state, 90000);
    state = undoLap(state);
    expect(state.completedLaps).toBe(0);
  });

  it('counts alternating Safa -> Marwa -> Safa laps in Sa’y mode', () => {
    let state = createTawafState('say', 1000);
    state = processGpsPoint(state, { ...SAFA_POINT, accuracy: 8, timestamp: 2000 });
    state = processGpsPoint(state, { ...MARWA_POINT, accuracy: 8, timestamp: 120000 });
    expect(state.completedLaps).toBe(1);
    state = processGpsPoint(state, { ...SAFA_POINT, accuracy: 8, timestamp: 240000 });
    expect(state.completedLaps).toBe(2);
  });

  it('generates valid %PDF- bytes for completion certificate', () => {
    const bytes = exportCompletionPdf({
      id: 'sess-1',
      mode: 'umrah_tawaf',
      startedAt: '2026-12-14T10:00:00Z',
      completedAt: '2026-12-14T10:28:00Z',
      durationSeconds: 1680,
      tawafLaps: 7,
      sayLaps: 7,
      stepsCount: 3420,
      lapDurations: [220, 230, 240, 250, 245, 240, 255],
    });
    const header = new TextDecoder().decode(bytes.slice(0, 5));
    expect(header).toBe('%PDF-');
    expect(bytes.length).toBeGreaterThan(500);
  });
});
