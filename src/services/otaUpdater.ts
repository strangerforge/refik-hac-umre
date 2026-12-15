import { Capacitor, registerPlugin } from '@capacitor/core';
import { APP_BUNDLE_VERSION, OTA_MANIFEST_URL } from '../version';

export interface OtaCheckResult {
  status: 'up_to_date' | 'ready' | 'native_required' | 'offline' | 'unsupported' | 'error';
  version?: string;
  currentVersion?: string;
  notesTr?: string;
  notesEn?: string;
  apkUrl?: string;
  errorMessage?: string;
}

export interface OtaInfo {
  nativeVersionCode: number;
  nativeVersionName: string;
  activeOtaVersion: string;
  isOtaActive: boolean;
}

export interface RefikOtaPluginInterface {
  notifyAppReady(): Promise<{ confirmed?: boolean }>;
  getInfo(): Promise<OtaInfo>;
  checkAndDownload(options: {
    manifestUrl: string;
    currentVersion: string;
  }): Promise<OtaCheckResult>;
  applyUpdateNow(): Promise<void>;
  resetToBuiltin(): Promise<void>;
  openExternalUrl(options: { url: string }): Promise<void>;
}

const nativeOta = registerPlugin<RefikOtaPluginInterface>('RefikOta');

export const RefikOta: RefikOtaPluginInterface = {
  notifyAppReady: () => nativeOta.notifyAppReady(),
  getInfo: () => nativeOta.getInfo(),
  checkAndDownload: (opts) => nativeOta.checkAndDownload(opts),
  applyUpdateNow: () => nativeOta.applyUpdateNow(),
  resetToBuiltin: () => nativeOta.resetToBuiltin(),
  openExternalUrl: (opts) => nativeOta.openExternalUrl(opts),
};

export async function notifyOtaAppReady(): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;
  try {
    await RefikOta.notifyAppReady();
  } catch {
    // Never interrupt app startup
  }
}

export async function getOtaInfo(): Promise<OtaInfo> {
  if (!Capacitor.isNativePlatform()) {
    return {
      nativeVersionCode: 0,
      nativeVersionName: APP_BUNDLE_VERSION,
      activeOtaVersion: '',
      isOtaActive: false,
    };
  }
  try {
    return await RefikOta.getInfo();
  } catch {
    return {
      nativeVersionCode: 0,
      nativeVersionName: APP_BUNDLE_VERSION,
      activeOtaVersion: '',
      isOtaActive: false,
    };
  }
}

export async function checkAndDownloadOtaUpdate(): Promise<OtaCheckResult> {
  if (!Capacitor.isNativePlatform()) {
    return { status: 'unsupported', currentVersion: APP_BUNDLE_VERSION };
  }
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    return { status: 'offline', currentVersion: APP_BUNDLE_VERSION };
  }
  try {
    return await RefikOta.checkAndDownload({
      manifestUrl: OTA_MANIFEST_URL,
      currentVersion: APP_BUNDLE_VERSION,
    });
  } catch (err) {
    return {
      status: 'error',
      currentVersion: APP_BUNDLE_VERSION,
      errorMessage: err instanceof Error ? err.message : String(err),
    };
  }
}

export async function applyOtaUpdateNow(): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;
  await RefikOta.applyUpdateNow();
}

export async function openOtaApkUrl(url: string): Promise<void> {
  if (!url) return;
  if (Capacitor.isNativePlatform()) {
    await RefikOta.openExternalUrl({ url });
  } else if (typeof window !== 'undefined') {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

export async function resetOtaToBuiltin(): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;
  await RefikOta.resetToBuiltin();
}
