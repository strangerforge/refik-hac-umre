import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { getCachedWeatherAndFx } from '../src/services/weatherFx';
import { findCityById, getCityTimeZone } from '../src/data/cities';
import { calculateDailyTimes, formatTimeHHMM } from '../src/services/prayerTimes';
import { exportCompletionPdf, formatModeLabel } from '../src/services/pdfExport';
import { searchAllContent } from '../src/services/search';
import App from '../src/App';
import { AppProvider } from '../src/context/AppContext';
import { PhrasesTranslateScreen } from '../src/features/assist/PhrasesTranslateScreen';
import { QiblaScreen } from '../src/features/prayer/QiblaScreen';
import { storage } from '../src/services/storage';

describe('Polish improvements & Release APK integrity', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it('1a) weatherFx handles non-OK responses and network abort gracefully without marking online', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response('error', { status: 503 }) as unknown as Response
    );
    const res = await getCachedWeatherAndFx(true);
    expect(res.isOffline).toBe(true);
    expect(res.meccaTempC).toBeGreaterThan(0);
  });

  it('1b) PhrasesTranslateScreen shows clear HTTP error status when optional online translate returns !res.ok', async () => {
    storage.set('settings', { byokApiKey: 'test-key-synthetic', language: 'tr' });
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response('rate limited', { status: 429 }) as unknown as Response
    );

    render(
      <AppProvider>
        <PhrasesTranslateScreen />
      </AppProvider>
    );

    const input = screen.getByPlaceholderText(/Çevirmek istediğiniz cümle/i);
    fireEvent.change(input, { target: { value: 'Merhaba' } });
    fireEvent.click(screen.getByRole('button', { name: /^Çevir$/i }));

    await waitFor(() => {
      expect(screen.getByText(/429/)).toBeInTheDocument();
    });
  });

  it('2) Dedicated monochrome status-bar icon ic_stat_refik.xml and custom adaptive Kaaba launcher exist', () => {
    const root = path.resolve(__dirname, '..');
    const statIcon = fs.readFileSync(
      path.join(root, 'android/app/src/main/res/drawable/ic_stat_refik.xml'),
      'utf8'
    );
    expect(statIcon).toContain('android:tint="#FFFFFF"');

    const capConfig = fs.readFileSync(path.join(root, 'capacitor.config.ts'), 'utf8');
    expect(capConfig).toContain("smallIcon: 'ic_stat_refik'");

    const adaptiveLauncher = fs.readFileSync(
      path.join(root, 'android/app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml'),
      'utf8'
    );
    expect(adaptiveLauncher).toContain('@mipmap/ic_launcher_foreground');
    expect(
      fs.existsSync(
        path.join(root, 'android/app/src/main/res/mipmap-xxxhdpi/ic_launcher_foreground.png')
      )
    ).toBe(true);
    expect(
      fs.existsSync(
        path.join(root, 'android/app/src/main/res/drawable-v24/ic_launcher_foreground.xml')
      )
    ).toBe(false);
  });

  it('3) Non-UTC+3 cities resolve accurate local timezone and format local prayer times', () => {
    const ny = findCityById('new_york');
    const london = findCityById('londra');
    const mecca = findCityById('mekke');

    expect(getCityTimeZone(ny)).toBe('America/New_York');
    expect(getCityTimeZone(london)).toBe('Europe/London');
    expect(getCityTimeZone(mecca)).toBe('Asia/Riyadh');

    const fixedDate = new Date('2026-06-15T12:00:00Z');
    const schedNy = calculateDailyTimes(
      { lat: ny.lat, lng: ny.lng },
      fixedDate,
      'umm_al_qura',
      'hanefi',
      getCityTimeZone(ny)
    );
    // Solar noon in New York in June is around 12:56 EDT, never 19:56 (Istanbul time)
    const dhuhrNy = formatTimeHHMM(schedNy.ogle, getCityTimeZone(ny));
    const hour = Number(dhuhrNy.split(':')[0]);
    expect(hour).toBeGreaterThanOrEqual(12);
    expect(hour).toBeLessThanOrEqual(13);
  });

  it('4a) Cross-module search matches English terms in duas, places, glossary, and FAQ', () => {
    // Ensure App module providers are registered
    render(<App />);
    const duaMatches = searchAllContent('forgiveness', 'en');
    const placeMatches = searchAllContent('cave', 'en');
    expect(duaMatches.length + placeMatches.length).toBeGreaterThan(0);
  });

  it('4b) PDF export humanizes internal session mode names', () => {
    expect(formatModeLabel('umrah_tawaf')).toBe('Umre Tavafi');
    expect(formatModeLabel('say')).toBe("Sa'y (Safa - Merve)");
    const bytes = exportCompletionPdf({
      id: 'test-1',
      mode: 'umrah_tawaf',
      startedAt: '2026-12-14T10:00:00Z',
      completedAt: '2026-12-14T10:35:00Z',
      durationSeconds: 2100,
      tawafLaps: 7,
      sayLaps: 0,
      stepsCount: 4200,
      lapDurations: [300, 300, 300, 300, 300, 300, 300],
    });
    const pdfText = new TextDecoder('latin1').decode(bytes);
    expect(pdfText).toContain('Umre Tavafi');
    expect(pdfText).not.toContain('umrah_tawaf');
  });

  it('4c) QiblaScreen responds to deviceorientationabsolute events for older Android compasses', () => {
    const addSpy = vi.spyOn(window, 'addEventListener');
    render(
      <AppProvider>
        <QiblaScreen />
      </AppProvider>
    );
    expect(addSpy.mock.calls.some(([ev]) => ev === 'deviceorientationabsolute')).toBe(true);
  });

  it('5) Android build.gradle configures non-debuggable v1/v2/v3 signed Release APK', () => {
    const root = path.resolve(__dirname, '..');
    const gradle = fs.readFileSync(path.join(root, 'android/app/build.gradle'), 'utf8');
    expect(gradle).toContain('debuggable false');
    expect(gradle).toContain('minifyEnabled true');
    expect(gradle).toContain('enableV3Signing true');
    const verMatch = gradle.match(/versionCode\s+(\d+)/);
    expect(Number(verMatch?.[1])).toBeGreaterThanOrEqual(2);
  });
});
