import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Capacitor } from '@capacitor/core';
import { AppProvider } from '../src/context/AppContext';
import { HomeScreen } from '../src/features/home/HomeScreen';
import { BudgetScreen } from '../src/features/travel/BudgetScreen';
import { AudioBar } from '../src/components/AudioBar';
import { RefikSpeech } from '../src/services/refikSpeech';
import { getCachedWeatherAndFx, getHijriDateString } from '../src/services/weatherFx';
import { storage } from '../src/services/storage';

describe('Live FX auto-fetch & Android Audio/TTS fixes', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it('1) Auto-fetches intraday SAR/USD/EUR rates on launch, migrates legacy 9.8, and shows market update time', async () => {
    // Simulate a user upgrading from v1.1 where manualSarRate was saved as 9.8
    storage.set('settings', { manualSarRate: 9.8, language: 'tr' });

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.includes('finans.truncgil.com/v4/today.json')) {
        return new Response(
          JSON.stringify({
            Update_Date: '2026-12-15 17:52:01',
            SAR: { Buying: 13.71, Selling: 13.74 },
            USD: { Buying: 51.31, Selling: 51.35 },
            EUR: { Buying: 55.2, Selling: 55.28 },
          }),
          { status: 200 }
        );
      }
      return new Response(JSON.stringify({ current_weather: { temperature: 31 } }), { status: 200 });
    });

    render(
      <AppProvider>
        <HomeScreen />
        <BudgetScreen />
      </AppProvider>
    );

    await waitFor(() => {
      expect(screen.getByText('13.74 TL')).toBeInTheDocument();
      expect(screen.getByDisplayValue('13.74')).toBeInTheDocument();
      expect(screen.getByText(/1 USD = 51\.35 TL · 1 EUR = 55\.28 TL/)).toBeInTheDocument();
      expect(screen.getByText(/Güncellendi: 17:52/)).toBeInTheDocument();
    });

    const truncgilCall = fetchSpy.mock.calls.find(([u]) =>
      String(u).includes('finans.truncgil.com/v4/today.json')
    );
    expect(truncgilCall?.[1]).toMatchObject({ cache: 'no-store' });
  });

  it('2) Falls back to open.er-api when intraday source fails, and then to Frankfurter', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.includes('finans.truncgil.com')) {
        return new Response('down', { status: 503 });
      }
      if (url.includes('open.er-api.com')) {
        return new Response(
          JSON.stringify({ rates: { TRY: 13.8, USD: 0.266667, EUR: 0.25 } }),
          { status: 200 }
        );
      }
      return new Response('err', { status: 500 });
    });

    const erMetrics = await getCachedWeatherAndFx(true);
    expect(erMetrics.isOffline).toBe(false);
    expect(erMetrics.sarToTry).toBe(13.8);
    expect(erMetrics.eurToTry).toBe(55.2);

    vi.restoreAllMocks();
    localStorage.clear();

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.includes('finans.truncgil.com') || url.includes('open.er-api.com')) {
        return new Response('down', { status: 503 });
      }
      if (url.includes('api.frankfurter.app')) {
        return new Response(JSON.stringify({ rates: { TRY: 52.5, EUR: 0.92 } }), { status: 200 });
      }
      return new Response('err', { status: 500 });
    });

    const fxMetrics = await getCachedWeatherAndFx(true);
    expect(fxMetrics.isOffline).toBe(false);
    expect(fxMetrics.sarToTry).toBe(14); // 52.5 / 3.75
    expect(fxMetrics.usdToTry).toBe(52.5);
  });

  it('3) AudioBar awaits stop before speaking and invokes native RefikSpeech on Android', async () => {
    vi.spyOn(Capacitor, 'isNativePlatform').mockReturnValue(true);
    const callOrder: string[] = [];
    vi.spyOn(RefikSpeech, 'stop').mockImplementation(async () => {
      callOrder.push('stop');
    });
    const speakSpy = vi.spyOn(RefikSpeech, 'speak').mockImplementation(async () => {
      callOrder.push('speak');
      return { done: true };
    });

    render(
      <AppProvider>
        <AudioBar label="Anlamını Dinle" text="Allah'ım sana hamdolsun." speechLang="tr-TR" />
      </AppProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /Anlamını Dinle/i }));

    await waitFor(() => {
      expect(speakSpy).toHaveBeenCalledWith({
        text: "Allah'ım sana hamdolsun.",
        lang: 'tr-TR',
        rate: 1,
      });
    });
    expect(callOrder).toEqual(['stop', 'speak']);
  });

  it('4) AudioBar plays embedded MP3 via native RefikSpeech.playAsset on Android', async () => {
    vi.spyOn(Capacitor, 'isNativePlatform').mockReturnValue(true);
    vi.spyOn(RefikSpeech, 'stop').mockResolvedValue(undefined);
    const assetSpy = vi.spyOn(RefikSpeech, 'playAsset').mockResolvedValue({ done: true });

    render(
      <AppProvider>
        <AudioBar
          label="Arapça Dinle"
          text="لبيك اللهم لبيك"
          speechLang="ar-SA"
          embeddedAudioId="telbiye"
        />
      </AppProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /Arapça Dinle/i }));

    await waitFor(() => {
      expect(assetSpy).toHaveBeenCalledWith({
        assetPath: 'public/audio/telbiye.mp3',
        rate: 1,
      });
    });
  });

  it('5) Native Android RefikSpeechPlugin is registered in MainActivity and manifest queries TTS engines', () => {
    const root = path.resolve(__dirname, '..');
    const mainActivity = fs.readFileSync(
      path.join(root, 'android/app/src/main/java/com/refik/hacumre/MainActivity.java'),
      'utf8'
    );
    expect(mainActivity).toContain('registerPlugin(RefikSpeechPlugin.class)');

    const pluginSrc = fs.readFileSync(
      path.join(root, 'android/app/src/main/java/com/refik/hacumre/RefikSpeechPlugin.java'),
      'utf8'
    );
    expect(pluginSrc).toContain('AudioAttributes.USAGE_MEDIA');
    expect(pluginSrc).toContain('com.google.android.tts');
    expect(pluginSrc).toContain('public void playAsset');

    const manifest = fs.readFileSync(
      path.join(root, 'android/app/src/main/AndroidManifest.xml'),
      'utf8'
    );
    expect(manifest).toContain('com.google.android.tts');
    expect(manifest).toContain('com.samsung.SMT');
    expect(manifest).toContain('android.intent.action.TTS_SERVICE');
  });

  it('6) getHijriDateString formats exact Turkish/English Hijri months without Android ICU "MÖ/Temmuz" bug', () => {
    const testDate = new Date(2026, 11, 16); // 16 Dec 2026 = 7 Recep 1448
    const tr = getHijriDateString('tr', testDate);
    const en = getHijriDateString('en', testDate);

    expect(tr).toBe('7 Recep 1448');
    expect(tr).not.toMatch(/MÖ|Temmuz|Aralık|2026/);
    expect(en).toBe('7 Rajab 1448 AH');

    // Simulate broken Android WebView ICU falling back to Gregorian year (2026)
    const origDtf = Intl.DateTimeFormat;
    vi.spyOn(Intl, 'DateTimeFormat').mockImplementation((() => ({
      formatToParts: () => [
        { type: 'month', value: '12' },
        { type: 'day', value: '16' },
        { type: 'year', value: '2026' },
      ],
    })) as unknown as typeof Intl.DateTimeFormat);

    const fallbackTr = getHijriDateString('tr', testDate);
    expect(fallbackTr).toMatch(/^\d+ Recep 1448$/);
    expect(fallbackTr).not.toMatch(/MÖ|Temmuz|2026/);

    // Restore Intl
    expect(origDtf).toBeDefined();
  });
});
