import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { AppProvider } from '../src/context/AppContext';
import { Layout } from '../src/components/Layout';
import { HomeScreen } from '../src/features/home/HomeScreen';
import { getDailyAyahHadith, getDailyDua, DAILY_AYAH_HADITH } from '../src/data/dailyContent';
import { searchAllContent } from '../src/services/search';
import { getCachedWeatherAndFx } from '../src/services/weatherFx';

describe('Task 2: Navigation Shell, Home Screen, Global Search & Daily Cards', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders 5 bottom tabs, persistent SOS button, and opens All-Features Menu with 5 categories', () => {
    render(
      <AppProvider>
        <Layout>
          <HomeScreen />
        </Layout>
      </AppProvider>
    );

    expect(screen.getByRole('button', { name: /Ana Sayfa/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Rehber/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Menü/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Dualar/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Harita/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /SOS/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Menü/i }));
    expect(screen.getByText(/Tüm Özellikler/i)).toBeInTheDocument();
    expect(screen.getByText(/İbadet ve Sayaçlar/i)).toBeInTheDocument();
    expect(screen.getByText(/Dualar ve Kur’an/i)).toBeInTheDocument();
    expect(screen.getByText(/Harita ve Saha/i)).toBeInTheDocument();
    expect(screen.getByText(/Yolculuk ve Hazırlık/i)).toBeInTheDocument();
    expect(screen.getByText(/İletişim ve Yardımcılar/i)).toBeInTheDocument();
  });

  it('cycles daily ayah/hadith without repeating until the full pool is exhausted', () => {
    const ids = new Set<string>();
    for (let i = 0; i < DAILY_AYAH_HADITH.length; i++) {
      ids.add(getDailyAyahHadith(i).id);
    }
    expect(ids.size).toBe(DAILY_AYAH_HADITH.length);
    expect(getDailyDua(0).arabic.length).toBeGreaterThan(5);
  });

  it('returns cached offline weather and FX safely when offline or fetch rejects', async () => {
    const spy = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('offline'));
    const data = await getCachedWeatherAndFx(false);
    expect(data.isOffline).toBe(true);
    expect(data.meccaTempC).toBeGreaterThan(0);
    expect(data.sarToTry).toBeGreaterThan(0);
    spy.mockRestore();
  });

  it('finds matching items across global search', () => {
    const results = searchAllContent('telbiye', 'tr');
    expect(results.length).toBeGreaterThan(0);
  });
});
