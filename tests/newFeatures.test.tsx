import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor, createEvent } from '@testing-library/react';
import React from 'react';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { AppProvider } from '../src/context/AppContext';
import { storage } from '../src/services/storage';
import {
  askAiAssistant,
  resolveAiProvider,
  translateWithAi,
  GEMINI_ENDPOINT,
} from '../src/services/aiProvider';
import {
  bearingToCompass,
  buildGoogleMapsDirectionsUrl,
  formatDistance,
  HOTEL_DISTRICT_PRESETS,
} from '../src/data/mapData';
import { GuidesScreen } from '../src/features/guides/GuidesScreen';
import { DuasScreen } from '../src/features/duas/DuasScreen';
import { QuranScreen } from '../src/features/duas/QuranScreen';
import { TawafCounterScreen } from '../src/features/tawaf/TawafCounterScreen';
import { KaabaView2D3D } from '../src/features/tawaf/KaabaView2D3D';
import { MapScreen } from '../src/features/map/MapScreen';
import { HotelFinderScreen } from '../src/features/map/HotelFinderScreen';
import { SiyerDetailScreen } from '../src/features/map/SiyerDetailScreen';
import { SettingsScreen } from '../src/features/assist/SettingsScreen';

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});

describe('Refik New Features (Items 1, 3, 5, 6, 7, 8, 9a, 9b, 10)', () => {
  it('Item 8: declares android:usesCleartextTraffic="false" in AndroidManifest.xml', () => {
    const manifest = readFileSync(
      resolve(process.cwd(), 'android/app/src/main/AndroidManifest.xml'),
      'utf8'
    );
    expect(manifest).toContain('android:usesCleartextTraffic="false"');
  });

  it('Item 6: includes KURULUM_REHBERI.md linked from both READMEs', () => {
    expect(existsSync(resolve(process.cwd(), 'KURULUM_REHBERI.md'))).toBe(true);
    const guide = readFileSync(resolve(process.cwd(), 'KURULUM_REHBERI.md'), 'utf8');
    expect(guide).toContain('Refik-Hac-Umre-Arkadasi.apk');
    expect(guide).toContain('tavaf.vercel.app');
    expect(guide).toContain('Gemini');
    expect(guide).toContain('Arapça');

    expect(readFileSync(resolve(process.cwd(), 'README.md'), 'utf8')).toContain('KURULUM_REHBERI.md');
    expect(readFileSync(resolve(process.cwd(), 'README.tr.md'), 'utf8')).toContain('KURULUM_REHBERI.md');
  });

  it('Item 1: calls Gemini 2.5 Flash via x-goog-api-key header (never query param) and falls back cleanly', async () => {
    expect(resolveAiProvider({ aiProvider: 'auto', geminiApiKey: 'AIzaTest', byokApiKey: '' })).toBe('gemini');
    expect(resolveAiProvider({ aiProvider: 'auto', geminiApiKey: '', byokApiKey: 'sk-test' })).toBe('openai');
    expect(resolveAiProvider({ aiProvider: 'gemini', geminiApiKey: 'AIzaTest', byokApiKey: 'sk-test' })).toBe('gemini');
    expect(resolveAiProvider({ aiProvider: 'auto', geminiApiKey: '', byokApiKey: '' })).toBeNull();

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          candidates: [{ content: { parts: [{ text: 'Tavafta abdest bozulunca yenilenir.' }] } }],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    );

    const res = await askAiAssistant(
      'Tavafta abdest bozulursa?',
      { aiProvider: 'gemini', geminiApiKey: 'AIzaSecret123', byokApiKey: '', byokEndpoint: '' },
      'hanefi',
      'tr'
    );

    expect(res.ok).toBe(true);
    expect(res.provider).toBe('gemini');
    expect(res.text).toContain('abdest');
    const [calledUrl, calledInit] = fetchSpy.mock.calls[0];
    expect(calledUrl).toBe(GEMINI_ENDPOINT);
    expect(String(calledUrl)).not.toContain('key=');
    expect((calledInit?.headers as Record<string, string>)['x-goog-api-key']).toBe('AIzaSecret123');

    fetchSpy.mockRejectedValueOnce(new Error('network down'));
    const failRes = await translateWithAi(
      'Merhaba',
      { aiProvider: 'gemini', geminiApiKey: 'AIzaSecret123', byokApiKey: '', byokEndpoint: '' },
      'tr'
    );
    expect(failRes.ok).toBe(false);
    expect(failRes.error).toBe('network_error');
  });

  it('Item 3: shows special state mode guidance in Guides, Duas, Quran and Tawaf confirmation modal', () => {
    storage.set('settings', {
      gender: 'female',
      femaleSpecialMode: true,
      madhhab: 'hanefi',
      language: 'tr',
    });

    const { unmount: u1 } = render(
      <AppProvider>
        <GuidesScreen />
      </AppProvider>
    );
    expect(screen.getByText(/Kadınlara Özel Hâl Rehberliği/i)).toBeInTheDocument();
    u1();

    const { unmount: u2 } = render(
      <AppProvider>
        <DuasScreen />
      </AppProvider>
    );
    expect(screen.getByText(/Dua & Zikir Öncelikli/i)).toBeInTheDocument();
    u2();

    const { unmount: u3 } = render(
      <AppProvider>
        <QuranScreen />
      </AppProvider>
    );
    expect(screen.getByText(/Özel Hâl Modu \(Hanefî\)/i)).toBeInTheDocument();
    u3();

    render(
      <AppProvider>
        <TawafCounterScreen initialMode="umrah_tawaf" />
      </AppProvider>
    );
    expect(screen.getByText(/Özel Hâl Modu Açık/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /\+1 Şavtı Tamamladım/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/Tavaf Öncesi Hatırlatma/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^Devam Et$/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByText(/Tamamlanan: 1\/7/i)).toBeInTheDocument();
  });

  it('Items 5, 9a, 9b: formats distance/compass, renders Google Maps directions, disclaimer, search & hotel presets', () => {
    expect(formatDistance(420, 'tr')).toBe('420 m');
    expect(formatDistance(1540, 'tr')).toBe('1,5 km');
    expect(bearingToCompass(152, 'tr')).toBe('GD');
    expect(bearingToCompass(0, 'tr')).toBe('K');
    expect(buildGoogleMapsDirectionsUrl(21.4209, 39.826, 'walking')).toBe(
      'https://www.google.com/maps/dir/?api=1&destination=21.4209,39.826&travelmode=walking'
    );
    expect(HOTEL_DISTRICT_PRESETS.filter((p) => p.city === 'mekke').length).toBeGreaterThanOrEqual(4);
    expect(HOTEL_DISTRICT_PRESETS.filter((p) => p.city === 'medine').length).toBeGreaterThanOrEqual(3);

    const { unmount: uMap } = render(
      <AppProvider>
        <MapScreen />
      </AppProvider>
    );
    expect(screen.getByText(/resmi Mescid-i Harâm/i)).toBeInTheDocument();
    const dirLink = screen.getByRole('link', { name: /Oraya Git \(Google Haritalar\)/i });
    expect(dirLink.getAttribute('href')).toContain('https://www.google.com/maps/dir/?api=1&destination=');
    expect(dirLink.getAttribute('target')).toBe('_blank');

    const search = screen.getByPlaceholderText(/Kapı no, isim veya bölge ara/i);
    fireEvent.change(search, { target: { value: '79' } });
    expect(screen.getAllByText(/Kral Fahd Kapısı/i).length).toBeGreaterThan(0);
    uMap();

    const { unmount: uSiyer } = render(
      <AppProvider>
        <SiyerDetailScreen id="siyer-1" />
      </AppProvider>
    );
    expect(screen.getByRole('link', { name: /Oraya Git \(Google Haritalar\)/i })).toBeInTheDocument();
    uSiyer();

    render(
      <AppProvider>
        <HotelFinderScreen />
      </AppProvider>
    );
    const presetBtn = screen.getByRole('button', { name: /Ecyâd \/ Saat Kulesi/i });
    fireEvent.click(presetBtn);
    expect(screen.getByText(/bölgesi kaydedildi/i)).toBeInTheDocument();
  });

  it('Item 10: renders true 6-faced draggable 3D Kaaba cube with lap counter and reset', async () => {
    render(
      <KaabaView2D3D
        mode="umrah_tawaf"
        lapProgressPct={35}
        sayDirection="safa_to_marwa"
        lang="tr"
        currentLap={3}
        targetLaps={7}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: '3B' }));
    const region = screen.getByRole('region', { name: /3B etkileşimli Kâbe/i });
    expect(region).toBeInTheDocument();
    expect(screen.getByText('3/7')).toBeInTheDocument();
    expect(screen.getByText(/Döndürmek için sürükleyin/i)).toBeInTheDocument();
    // Hajar al-Aswad must be on the LEFT corner of the Kaaba door wall (not right)
    const hajarDot = screen.getByTestId('kaaba-3d-hajar-aswad');
    expect(hajarDot.className).toContain('left-0.5');
    expect(hajarDot.className).not.toContain('right-0.5');

    const down = createEvent.pointerDown(region);
    Object.defineProperties(down, {
      clientX: { value: 100 },
      clientY: { value: 100 },
      pointerId: { value: 1 },
    });
    fireEvent(region, down);

    const move = createEvent.pointerMove(region);
    Object.defineProperties(move, {
      clientX: { value: 160 },
      clientY: { value: 120 },
      pointerId: { value: 1 },
    });
    fireEvent(region, move);

    fireEvent.pointerUp(region);

    await waitFor(() => {
      expect(screen.getByText('70°')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /3B açıyı sıfırla/i }));
    expect(screen.getByText('22°')).toBeInTheDocument();
  });

  it('Item 7: renders battery & TTS help tips in Settings and TawafCounterScreen', () => {
    const { unmount } = render(
      <AppProvider>
        <SettingsScreen />
      </AppProvider>
    );
    expect(screen.getByText(/Sesli Okuma \(TTS\) & Pil İpuçları/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Google Gemini API Anahtarı/i)).toBeInTheDocument();
    unmount();

    render(
      <AppProvider>
        <TawafCounterScreen initialMode="umrah_tawaf" />
      </AppProvider>
    );
    fireEvent.click(screen.getByRole('button', { name: /Pil\/Ses/i }));
    expect(screen.getByText(/Kısıtlama yok/i)).toBeInTheDocument();
  });
});
