import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { AppProvider, DEFAULT_SETTINGS } from '../src/context/AppContext';
import { calculateDailyTimes } from '../src/services/prayerTimes';
import { calculateQiblaBearing } from '../src/services/qibla';
import { OFFLINE_CITIES } from '../src/data/cities';
import { QiblaScreen } from '../src/features/prayer/QiblaScreen';

describe('Task 3: Offline Prayer Times, 325+ City Qibla & Opt-In Notifications', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('computes offline astronomical prayer times for Mecca including kerahat, kusluk, and teheccud', () => {
    const schedule = calculateDailyTimes({ lat: 21.4225, lng: 39.8262 }, new Date('2026-12-14T08:00:00Z'), 'umm_al_qura');
    expect(schedule.isOfflineCalc).toBe(true);
    expect(schedule.imsak.getTime()).toBeLessThan(schedule.gunes.getTime());
    expect(schedule.gunes.getTime()).toBeLessThan(schedule.ogle.getTime());
    expect(schedule.ogle.getTime()).toBeLessThan(schedule.ikindi.getTime());
    expect(schedule.ikindi.getTime()).toBeLessThan(schedule.aksam.getTime());
    expect(schedule.aksam.getTime()).toBeLessThan(schedule.yatsi.getTime());
    expect(schedule.kusluk.start.getTime()).toBeGreaterThan(schedule.gunes.getTime());
    expect(schedule.teheccud.start.getTime()).toBeGreaterThan(schedule.yatsi.getTime());
    expect(schedule.kerahatMorning.start.getTime()).toBe(schedule.gunes.getTime());
  });

  it('computes accurate Qibla bearing for Istanbul (~151 deg) and includes 325+ offline cities', () => {
    const bearing = calculateQiblaBearing(41.0082, 28.9784);
    expect(bearing).toBeGreaterThan(148);
    expect(bearing).toBeLessThan(155);
    expect(OFFLINE_CITIES.length).toBeGreaterThanOrEqual(325);
  });

  it('keeps all notifications disabled by default (opt-in only)', () => {
    const n = DEFAULT_SETTINGS.notifications;
    expect(n.imsak).toBe('off');
    expect(n.gunes).toBe('off');
    expect(n.ogle).toBe('off');
    expect(n.ikindi).toBe('off');
    expect(n.aksam).toBe('off');
    expect(n.yatsi).toBe('off');
    expect(n.hydrationReminder).toBe(false);
    expect(n.ravzaReminder).toBe(false);
  });

  it('allows manual offline city selection in QiblaScreen without GPS', () => {
    render(
      <AppProvider>
        <QiblaScreen />
      </AppProvider>
    );
    const search = screen.getByPlaceholderText(/Şehir ara/i);
    fireEvent.change(search, { target: { value: 'Ankara' } });
    fireEvent.click(screen.getByText(/Ankara/i));
    expect(screen.getByTestId('qibla-angle').textContent).toMatch(/°/);
  });
});
