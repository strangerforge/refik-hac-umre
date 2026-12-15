import { describe, it, expect, beforeEach } from 'vitest';
import { render, fireEvent, cleanup } from '@testing-library/react';
import React from 'react';
import App from '../src/App';

describe('Task 10: Full E2E Smoke Audit (All Routes, Offline Mode, TR/EN & Light/Dark, Zero Ads/Locks)', () => {
  beforeEach(() => {
    localStorage.clear();
    Object.defineProperty(navigator, 'onLine', { value: false, configurable: true });
  });

  it('opens every single feature route from All-Features Menu in airplane mode without errors or empty pages', () => {
    const { container, getByRole } = render(<App />);

    // Open center All-Features Menu and collect all feature buttons
    fireEvent.click(getByRole('button', { name: /Menü/i }));
    const dialog = getByRole('dialog');
    const buttons = Array.from(dialog.querySelectorAll('section button'));
    expect(buttons.length).toBeGreaterThanOrEqual(30);

    for (let i = 0; i < buttons.length; i++) {
      // Re-open menu each iteration
      if (i > 0) {
        fireEvent.click(getByRole('button', { name: /Menü/i }));
      }
      const currentDialog = getByRole('dialog');
      const currentButtons = Array.from(currentDialog.querySelectorAll('section button'));
      fireEvent.click(currentButtons[i]);

      const mainText = container.querySelector('main')?.textContent?.trim() ?? '';
      expect(mainText.length).toBeGreaterThan(20);
      expect(mainText).not.toMatch(/Premium'a Geç|Abonelik Satın Al|Reklamı Kaldır/i);
    }

    cleanup();
  }, 20_000);

  it('renders cleanly in optional English + Dark theme in airplane mode', () => {
    localStorage.setItem(
      'refik_settings',
      JSON.stringify({ language: 'en', theme: 'dark', fontSize: 'xl', arabicFont: 'indopak' })
    );
    const { container } = render(<App />);
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(document.documentElement.dataset.fontSize).toBe('xl');
    expect(document.documentElement.dataset.arabicFont).toBe('indopak');
    expect(container.textContent).toContain('Refik: Hajj & Umrah Companion');
  });
});
