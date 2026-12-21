import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { render, fireEvent, screen, act, waitFor } from '@testing-library/react';
import React from 'react';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { AppProvider } from '../src/context/AppContext';
import { findHaremGateInfo } from '../src/data/mapData';
import { SIYER_PLACES } from '../src/data/siyerPlaces';
import { buildTripSummary, generateItinerary } from '../src/data/programs';
import { SacredPlaceArt } from '../src/components/SacredPlaceArt';
import { MapScreen } from '../src/features/map/MapScreen';
import { SiyerDetailScreen } from '../src/features/map/SiyerDetailScreen';
import { HotelFinderScreen } from '../src/features/map/HotelFinderScreen';
import { SosScreen } from '../src/features/assist/SosScreen';
import { QiblaScreen } from '../src/features/prayer/QiblaScreen';
import { SettingsScreen } from '../src/features/assist/SettingsScreen';
import { FamilyCommunityScreen } from '../src/features/assist/FamilyCommunityScreen';
import { HomeScreen } from '../src/features/home/HomeScreen';
import { TawafCounterScreen } from '../src/features/tawaf/TawafCounterScreen';
import { PhrasesTranslateScreen } from '../src/features/assist/PhrasesTranslateScreen';
import { AssistantScreen } from '../src/features/assist/AssistantScreen';
import { PlannerScreen } from '../src/features/travel/PlannerScreen';
import { QuranScreen } from '../src/features/duas/QuranScreen';

function renderWithApp(ui: React.ReactElement) {
  return render(<AppProvider>{ui}</AppProvider>);
}

describe('Batch 2 Features (Items 1-11 & 13-17)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it('Items 1 & 2: Siyer sites include estimated taxi fare, transport tip, and 12 offline SVG illustrations', () => {
    const hira = SIYER_PLACES.find((p) => p.id === 's-8');
    expect(hira?.estimatedTaxiSar).toContain('SAR');
    expect(hira?.transportTipTr.length).toBeGreaterThan(10);
    expect(hira?.artVariant).toBe('hira');

    const { container } = render(<SacredPlaceArt variant="kaaba" />);
    expect(container.querySelector('svg')).toBeTruthy();

    const detail = renderWithApp(<SiyerDetailScreen id="s-8" />);
    expect(detail.container.textContent).toContain('Tahmini Taksi');
    expect(detail.container.textContent).toContain('25–40 SAR');
  });

  it('Item 3: HotelFinderScreen connects saved spots as return targets', () => {
    localStorage.setItem(
      'refik_saved_spots',
      JSON.stringify([
        {
          id: 'sp-1',
          kind: 'gate',
          title: 'Kapı 79 Ayakkabı Dolabı',
          note: 'Sol koridor',
          lat: 21.4222,
          lng: 39.8235,
          savedAt: new Date().toISOString(),
        },
      ])
    );
    renderWithApp(<HotelFinderScreen />);
    expect(screen.getByText('Kapı 79 Ayakkabı Dolabı')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /Dönüş Hedefi Yap/i }));
    expect(screen.getByText(/dönüş hedefi olarak seçildi/i)).toBeTruthy();
  });

  it('Item 4: SOS screen includes 997 Ambulance, Hotel Address & Medical Notes in form and fullscreen card', () => {
    const { container } = renderWithApp(<SosScreen />);
    expect(container.textContent).toContain('997');
    expect(container.textContent).toContain('Hilal-i Ahmer');

    const addrInput = screen.getByPlaceholderText(/Otel Adresi/i);
    const medInput = screen.getByPlaceholderText(/Sağlık Notu/i);
    fireEvent.change(addrInput, { target: { value: 'Ecyad Caddesi No 12' } });
    fireEvent.change(medInput, { target: { value: 'Tansiyon ilacı' } });

    fireEvent.click(screen.getByRole('button', { name: /Görevliye Göster/i }));
    expect(container.textContent).toContain('Ecyad Caddesi No 12');
    expect(container.textContent).toContain('Tansiyon ilacı');
  });

  it('Items 5 & 7: Accurate 1-140 Harem gate range lookup (Gate 1 = South) & detailed Medina schematic map', () => {
    const g1 = findHaremGateInfo(1);
    expect(g1?.facadeTr).toContain('Güney');
    const g88 = findHaremGateInfo(88);
    expect(g88?.facadeTr).toContain('Batı');
    expect(findHaremGateInfo(141)).toBeNull();

    const { container } = renderWithApp(<MapScreen />);
    const searchInput = screen.getByPlaceholderText(/Kapı no, isim veya bölge ara/i);
    fireEvent.change(searchInput, { target: { value: '88' } });
    expect(container.textContent).toContain('Kapı 88');
    expect(container.textContent).toContain('Batı Cephesi');

    fireEvent.click(screen.getByRole('button', { name: /Medine \(Nebevî\)/i }));
    expect(container.textContent).toContain('Yeşil Kubbe');
    expect(container.textContent).toContain('Ravza');
  });

  it('Item 6: QiblaScreen shows calm missing-sensor notice after timeout when no orientation event fires', () => {
    vi.useFakeTimers();
    const { container } = renderWithApp(<QiblaScreen />);
    act(() => {
      vi.advanceTimersByTime(3100);
    });
    expect(container.textContent).toContain('Pusula sensörü bulunamadı');
  });

  it('Items 8 & 10: SettingsScreen has Personal Worship Summary, nickname input, and API key eye toggle + clear', () => {
    localStorage.setItem(
      'refik_sessions',
      JSON.stringify([
        {
          id: 's1',
          mode: 'umrah_tawaf',
          startedAt: new Date().toISOString(),
          completedAt: new Date().toISOString(),
          durationSeconds: 1800,
          tawafLaps: 7,
          sayLaps: 0,
          stepsCount: 2400,
          lapDurations: [250],
        },
      ])
    );
    const { container } = renderWithApp(<SettingsScreen />);
    expect(container.textContent).toContain('Kişisel İbadet Özeti');

    const nickInput = screen.getByLabelText(/Takma Adınız/i);
    fireEvent.change(nickInput, { target: { value: 'Ahmet' } });
    expect((nickInput as HTMLInputElement).value).toBe('Ahmet');

    const geminiInput = screen.getByLabelText(/Google Gemini API Anahtarı/i) as HTMLInputElement;
    expect(geminiInput.type).toBe('password');
    fireEvent.change(geminiInput, { target: { value: 'AIzaTest123' } });
    fireEvent.click(screen.getByRole('button', { name: /Anahtarı göster/i }));
    expect(geminiInput.type).toBe('text');
    fireEvent.click(screen.getByRole('button', { name: /Gemini anahtarını temizle/i }));
    expect(geminiInput.value).toBe('');
    expect(container.textContent).toContain('Gemini anahtarı temizlendi');
  });

  it('Item 9: FamilyCommunityScreen community tab has structured fields and direct green WhatsApp link', () => {
    const { container } = renderWithApp(<FamilyCommunityScreen />);
    fireEvent.click(screen.getByRole('button', { name: /Kafile \/ Gezi/i }));
    expect(container.textContent).toContain('Boş Koltuk');
    expect(container.textContent).toContain('Buluşma Saati');
    const waLink = screen.getByRole('link', { name: /WhatsApp ile Paylaş/i });
    expect(waLink.getAttribute('href')).toContain('https://wa.me/?text=');
  });

  it('Item 11: HomeScreen displays 6-stage horizontal Umrah progress bar synced with completedSteps', () => {
    localStorage.setItem(
      'refik_completed_steps',
      JSON.stringify({ 'umre-1': true, 'umre-2': true })
    );
    const { container } = renderWithApp(<HomeScreen />);
    expect(container.textContent).toContain('2 / 6 aşama');
    expect(container.textContent).toContain('Baştan başla');
  });

  it('Item 13 (a-d): Offline per-surah Quran files exist with Turkish names, transliteration, lazy fetch, 3 toggles & per-ayah audio', async () => {
    const fatihaPath = resolve(process.cwd(), 'public/data/quran/surah-001.json');
    expect(existsSync(fatihaPath)).toBe(true);
    const fatihaPayload = JSON.parse(readFileSync(fatihaPath, 'utf8'));
    expect(fatihaPayload.nameTr).toBe('Fâtiha');
    expect(fatihaPayload.ayahs.length).toBe(7);
    expect(fatihaPayload.ayahs[0].trLit.length).toBeGreaterThan(5);

    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => fatihaPayload,
    } as Response);

    const { container } = renderWithApp(<QuranScreen />);
    const searchInput = screen.getByPlaceholderText(/Sure adı/i);
    fireEvent.change(searchInput, { target: { value: 'fatiha' } });
    expect(container.textContent).toContain('Fâtiha');

    fireEvent.click(screen.getByText('Fâtiha'));
    await waitFor(() => {
      expect(container.textContent).toContain(fatihaPayload.ayahs[0].trLit);
    });
    expect(screen.getByRole('button', { name: 'Arapça' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Türkçe Okunuş' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Meal' })).toBeTruthy();
    expect(screen.getAllByRole('button', { name: /Dinle/i }).length).toBeGreaterThanOrEqual(7);
  });

  it('Item 14: TawafCounterScreen renders live stopwatch (MM:SS) that ticks and pauses during Wudu Pause', () => {
    vi.useFakeTimers();
    renderWithApp(<TawafCounterScreen />);
    const watch = screen.getByTestId('tawaf-stopwatch');
    expect(watch.textContent).toContain('00:00');
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(watch.textContent).toContain('00:03');

    fireEvent.click(screen.getByRole('button', { name: /Abdest Mola/i }));
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(watch.textContent).toContain('00:03');
  });

  it('Item 15: PhrasesTranslateScreen supports TR->AR / AR->TR toggle with RTL input', () => {
    renderWithApp(<PhrasesTranslateScreen />);
    const dirBtn = screen.getByRole('button', { name: /TR → AR/i });
    const input = screen.getByPlaceholderText(/Çevirmek istediğiniz cümle/i);
    expect(input.getAttribute('dir')).toBe('ltr');

    fireEvent.click(dirBtn);
    expect(screen.getByRole('button', { name: /AR → TR/i })).toBeTruthy();
    expect(screen.getByPlaceholderText(/Arapça cümle yazın/i).getAttribute('dir')).toBe('rtl');
  });

  it('Item 16: AssistantScreen shows chronological chat bubbles and Diyanet disclaimer', async () => {
    const { container } = renderWithApp(<AssistantScreen />);
    expect(container.textContent).toContain('Din İşleri Yüksek Kurulu');
    fireEvent.click(screen.getByRole('button', { name: /Telbiye ne zaman kesilir/i }));
    await waitFor(() => {
      expect(container.textContent).toContain('Telbiye ne zaman kesilir?');
    });
  });

  it('Item 17: PlannerScreen renders Trip Summary card and City Transfer day badge', () => {
    const days = generateItinerary('2026-12-20', 4, 3, 'mekke', 1);
    expect(days.some((d) => d.isTransfer)).toBe(true);
    const summary = buildTripSummary('2026-12-20', 4, 3, 'mekke', 'tr');
    expect(summary.totalDays).toBe(7);
    expect(summary.transferDirectionTr).toBe('Mekke → Medine');

    const { container } = renderWithApp(<PlannerScreen />);
    expect(container.textContent).toContain('Seyahat Özeti');
    expect(container.textContent).toContain('Şehir Geçişi');
  });
});
