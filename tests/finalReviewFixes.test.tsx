import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { AppProvider } from '../src/context/AppContext';
import {
  createTawafState,
  processGpsPoint,
  incrementStep,
  KAABA_CENTER,
  SAFA_POINT,
  MARWA_POINT,
} from '../src/services/tawafEngine';
import { TawafCounterScreen } from '../src/features/tawaf/TawafCounterScreen';
import { filterStepsByPreferences } from '../src/data/guides';
import { StepDetailView } from '../src/features/guides/StepDetailView';
import { DUAS_LIST } from '../src/data/duas';
import { SpotRecorderScreen } from '../src/features/map/SpotRecorderScreen';
import { storage } from '../src/services/storage';

describe('Final Review Fixes (Critical + Important Reproductions)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('Critical #1: closing CompletionModal after 7/7 laps closes cleanly and does not duplicate history sessions', () => {
    render(
      <AppProvider>
        <TawafCounterScreen initialMode="nafile_tawaf" />
      </AppProvider>
    );

    const addBtn = screen.getByRole('button', { name: /\+1 Şavtı Tamamladım/i });
    for (let i = 0; i < 7; i++) {
      fireEvent.click(addBtn);
    }

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    const closeBtn = screen.getByRole('button', { name: /Kapat/i });
    fireEvent.click(closeBtn);

    // Modal must stay closed and only 1 session should be stored
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    const storedSessions = JSON.parse(localStorage.getItem('refik_sessions') || '[]');
    expect(storedSessions.length).toBe(1);
  });

  it('Critical #2a: indoor GPS jitter back-and-forth (0 <-> 28 deg) never produces a false Tawaf lap', () => {
    let state = createTawafState('umrah_tawaf', 1000);
    const r = 0.0003;
    for (let i = 0; i < 30; i++) {
      const deg = i % 2 === 0 ? 0 : 28;
      const rad = (deg * Math.PI) / 180;
      state = processGpsPoint(state, {
        lat: KAABA_CENTER.lat + r * Math.sin(rad),
        lng: KAABA_CENTER.lng + r * Math.cos(rad),
        accuracy: 22,
        timestamp: 1000 + i * 3000,
      });
    }
    expect(state.completedLaps).toBe(0);
  });

  it('Critical #2b: Sa’y rejects impossible 1-second 400m teleport jumps', () => {
    let state = createTawafState('say', 1000);
    state = processGpsPoint(state, { ...SAFA_POINT, accuracy: 15, timestamp: 2000 });
    state = processGpsPoint(state, { ...MARWA_POINT, accuracy: 25, timestamp: 3000 });
    expect(state.completedLaps).toBe(0);
    expect(state.gpsWeakWarning).toBe(true);
  });

  it('Critical #2c & #2d: Demo button advances Tawaf laps and Rukn al-Yamani resets for lap 2', () => {
    let state = createTawafState('umrah_tawaf', 1000);
    const r = 0.00035;
    // Complete 2 full laps (12 steps of 60 deg)
    let ruknHits = 0;
    for (let i = 0; i <= 12; i++) {
      const rad = -Math.PI / 4 + (i / 6) * 2 * Math.PI;
      state = processGpsPoint(state, {
        lat: KAABA_CENTER.lat + r * Math.sin(rad),
        lng: KAABA_CENTER.lng + r * Math.cos(rad),
        accuracy: 8,
        timestamp: 1000 + i * 10000,
      });
      if (state.justHitRuknYamani) ruknHits += 1;
    }
    expect(state.completedLaps).toBe(2);
    expect(ruknHits).toBe(2);
  });

  it('Important #1: Medina flow stays non-empty and StepDetailView does not crash when showSunnahNafl is false', () => {
    const steps = filterStepsByPreferences('medine', 'hanefi', 'male', false, false);
    expect(steps.length).toBeGreaterThan(0);

    localStorage.setItem('refik_settings', JSON.stringify({ showSunnahNafl: false }));
    render(
      <AppProvider>
        <StepDetailView flowId="medine" stepId="med-1" />
      </AppProvider>
    );
    expect(screen.getAllByText(/Medine/i).length).toBeGreaterThan(0);
  });

  it('Important #2: SpotRecorder provides gallery file picker without forced capture attribute', () => {
    const { container } = render(
      <AppProvider>
        <SpotRecorderScreen />
      </AppProvider>
    );
    const fileInput = container.querySelector('input[type="file"]');
    expect(fileInput).not.toBeNull();
    expect(fileInput?.getAttribute('capture')).toBeNull();
  });

  it('Important #4: Quranic duas contain real Latin transliteration instead of placeholder text', () => {
    const qDuas = DUAS_LIST.filter((d) => d.category === 'kuran_dualari');
    expect(qDuas.length).toBeGreaterThan(50);
    for (const d of qDuas) {
      expect(d.trPronunciation).not.toContain('Arapça metinden veya sesli okutarak');
      expect(d.trPronunciation.length).toBeGreaterThan(5);
    }
  });

  it('Important #8: step counter helper works indoors independent of GPS', () => {
    let state = createTawafState('umrah_tawaf', 1000);
    state = incrementStep(state, 5);
    expect(state.stepsCount).toBe(5);
  });

  it('Important #9 & Privacy: clearAll wipes blobs and AndroidManifest sets allowBackup="false"', async () => {
    await storage.setBlob('test_doc', 'data:text/plain;base64,QQ==');
    await storage.clearAll();
    expect(await storage.getBlob('test_doc')).toBeNull();

    const manifest = readFileSync(
      resolve(process.cwd(), 'android/app/src/main/AndroidManifest.xml'),
      'utf8'
    );
    expect(manifest).toContain('android:allowBackup="false"');
  });
});
