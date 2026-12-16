import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Capacitor } from '@capacitor/core';
import { AppProvider } from '../src/context/AppContext';
import { OtaUpdateBanner } from '../src/components/OtaUpdateBanner';
import { WebApkDownloadBanner } from '../src/components/WebApkDownloadBanner';
import { SettingsScreen } from '../src/features/assist/SettingsScreen';
import { RefikOta } from '../src/services/otaUpdater';
import { APK_DOWNLOAD_URL, APP_BUNDLE_VERSION, OTA_MANIFEST_URL } from '../src/version';

describe('OTA Automatic Update Support', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it('1) OtaUpdateBanner confirms app boot, downloads silently in background, and offers 1-tap apply', async () => {
    vi.spyOn(Capacitor, 'isNativePlatform').mockReturnValue(true);
    const readySpy = vi.spyOn(RefikOta, 'notifyAppReady').mockResolvedValue({ confirmed: true });
    vi.spyOn(RefikOta, 'checkAndDownload').mockResolvedValue({
      status: 'ready',
      version: '1.4.0',
      notesTr: 'Yeni dualar ve kur iyilestirmesi',
    });
    const applySpy = vi.spyOn(RefikOta, 'applyUpdateNow').mockResolvedValue(undefined);

    render(
      <AppProvider>
        <OtaUpdateBanner />
      </AppProvider>
    );

    expect(readySpy).toHaveBeenCalledTimes(1);

    await waitFor(
      () => {
        expect(screen.getByText(/Yeni güncelleme hazır \(v1\.4\.0\)/i)).toBeInTheDocument();
      },
      { timeout: 3000 }
    );

    fireEvent.click(screen.getByRole('button', { name: /^Güncelle$/i }));
    await waitFor(() => {
      expect(applySpy).toHaveBeenCalledTimes(1);
    });
  });

  it('2) OtaUpdateBanner stays completely silent and hidden when offline', async () => {
    Object.defineProperty(navigator, 'onLine', { value: false, configurable: true });
    vi.spyOn(Capacitor, 'isNativePlatform').mockReturnValue(true);
    vi.spyOn(RefikOta, 'notifyAppReady').mockResolvedValue({ confirmed: true });
    const checkSpy = vi.spyOn(RefikOta, 'checkAndDownload');

    const { container } = render(
      <AppProvider>
        <OtaUpdateBanner />
      </AppProvider>
    );

    await new Promise((r) => setTimeout(r, 1700));
    expect(checkSpy).not.toHaveBeenCalled();
    expect(container.textContent?.trim()).toBe('');
    Object.defineProperty(navigator, 'onLine', { value: true, configurable: true });
  });

  it('3) SettingsScreen shows current version and runs manual OTA check', async () => {
    vi.spyOn(Capacitor, 'isNativePlatform').mockReturnValue(true);
    vi.spyOn(RefikOta, 'getInfo').mockResolvedValue({
      nativeVersionCode: 4,
      nativeVersionName: APP_BUNDLE_VERSION,
      activeOtaVersion: '',
      isOtaActive: false,
    });
    vi.spyOn(RefikOta, 'checkAndDownload').mockResolvedValue({
      status: 'up_to_date',
      currentVersion: APP_BUNDLE_VERSION,
    });

    render(
      <AppProvider>
        <SettingsScreen />
      </AppProvider>
    );

    expect(screen.getAllByText(`v${APP_BUNDLE_VERSION}`).length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText('Hakkında')).toBeInTheDocument();
    const devLink = screen.getByRole('link', { name: /strangerforge/i });
    expect(devLink).toHaveAttribute('href', 'https://github.com/strangerforge');
    fireEvent.click(screen.getByRole('button', { name: /Güncellemeleri Kontrol Et/i }));

    await waitFor(() => {
      expect(screen.getByText(/Uygulamanız en güncel sürümde/i)).toBeInTheDocument();
    });
  });

  it('4) Native RefikOtaPlugin enforces HTTPS, SHA-256 verification, Zip-Slip guard, and rollback watchdog', () => {
    const root = path.resolve(__dirname, '..');
    const plugin = fs.readFileSync(
      path.join(root, 'android/app/src/main/java/com/refik/hacumre/RefikOtaPlugin.java'),
      'utf8'
    );
    const mainActivity = fs.readFileSync(
      path.join(root, 'android/app/src/main/java/com/refik/hacumre/MainActivity.java'),
      'utf8'
    );

    expect(OTA_MANIFEST_URL).toMatch(/^https:\/\/github\.com\/strangerforge\/refik-hac-umre\//);
    expect(mainActivity).toContain('registerPlugin(RefikOtaPlugin.class)');
    expect(plugin).toContain('SHA-256');
    expect(plugin).toContain('Zip-Slip');
    expect(plugin).toContain('"https".equalsIgnoreCase');
    expect(plugin).toContain('rollbackToSafeBundle');
  });

  it('5) WebApkDownloadBanner shows APK download button on web and stays hidden inside Android APK', () => {
    vi.spyOn(Capacitor, 'isNativePlatform').mockReturnValue(false);
    const { unmount } = render(
      <AppProvider>
        <WebApkDownloadBanner />
      </AppProvider>
    );
    const link = screen.getByRole('link', { name: /APK İndir/i });
    expect(link).toHaveAttribute('href', APK_DOWNLOAD_URL);
    expect(screen.getByRole('button', { name: /PWA/i })).toBeInTheDocument();
    unmount();

    vi.spyOn(Capacitor, 'isNativePlatform').mockReturnValue(true);
    const { container } = render(
      <AppProvider>
        <WebApkDownloadBanner />
      </AppProvider>
    );
    expect(container.textContent?.trim()).toBe('');
  });

  it('6) PWA manifest, Service Worker, icons, and README demo assets exist and are valid', () => {
    const root = path.resolve(__dirname, '..');
    const manifest = JSON.parse(
      fs.readFileSync(path.join(root, 'public/manifest.webmanifest'), 'utf8')
    );
    expect(manifest.display).toBe('standalone');
    expect(manifest.short_name).toBe('Refik');
    expect(manifest.icons.length).toBeGreaterThanOrEqual(3);

    const sw = fs.readFileSync(path.join(root, 'public/sw.js'), 'utf8');
    expect(sw).toContain('refik-pwa-');
    expect(sw).toContain('caches.open');

    expect(fs.existsSync(path.join(root, 'public/icons/icon-192.png'))).toBe(true);
    expect(fs.existsSync(path.join(root, 'public/icons/icon-512.png'))).toBe(true);
    expect(fs.existsSync(path.join(root, 'docs/screenshots/refik-demo.gif'))).toBe(true);
  });
});
