import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { AppProvider, useApp } from '../src/context/AppContext';
import { useTranslation } from '../src/i18n';

function Probe() {
  const { settings, updateSettings } = useApp();
  const { t } = useTranslation();
  return (
    <div>
      <span data-testid="app-name">{t('appName')}</span>
      <span data-testid="lang">{settings.language}</span>
      <span data-testid="theme">{settings.theme}</span>
      <span data-testid="font-size">{settings.fontSize}</span>
      <span data-testid="arabic-font">{settings.arabicFont}</span>
      <button onClick={() => updateSettings({ language: 'en' })}>to-en</button>
      <button onClick={() => updateSettings({ theme: 'dark' })}>to-dark</button>
      <button onClick={() => updateSettings({ fontSize: 'xl' })}>to-xl</button>
      <button onClick={() => updateSettings({ arabicFont: 'indopak' })}>to-indopak</button>
    </div>
  );
}

describe('Task 1: Foundation (Language, Theme, Fonts, Zero-Network Startup)', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.dataset.theme = '';
    document.documentElement.dataset.fontSize = '';
    document.documentElement.dataset.arabicFont = '';
  });

  it('defaults to 100% Turkish, light navy-cream-gold theme, and triggers zero network calls when offline', () => {
    Object.defineProperty(navigator, 'onLine', { value: false, configurable: true });
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    render(
      <AppProvider>
        <Probe />
      </AppProvider>
    );

    expect(screen.getByTestId('lang').textContent).toBe('tr');
    expect(screen.getByTestId('app-name').textContent).toBe('Refik: Hac & Umre Arkadaşı');
    expect(screen.getByTestId('theme').textContent).toBe('light');
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(document.documentElement.dataset.fontSize).toBe('md');
    expect(document.documentElement.dataset.arabicFont).toBe('mushaf');
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
    Object.defineProperty(navigator, 'onLine', { value: true, configurable: true });
  });

  it('switches cleanly to optional English, dark theme, XL font size, and IndoPak Arabic font', () => {
    render(
      <AppProvider>
        <Probe />
      </AppProvider>
    );

    fireEvent.click(screen.getByText('to-en'));
    expect(screen.getByTestId('app-name').textContent).toBe('Refik: Hajj & Umrah Companion');

    fireEvent.click(screen.getByText('to-dark'));
    expect(document.documentElement.dataset.theme).toBe('dark');

    fireEvent.click(screen.getByText('to-xl'));
    expect(document.documentElement.dataset.fontSize).toBe('xl');

    fireEvent.click(screen.getByText('to-indopak'));
    expect(document.documentElement.dataset.arabicFont).toBe('indopak');
  });
});
