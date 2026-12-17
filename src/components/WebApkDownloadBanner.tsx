import React, { useEffect, useState } from 'react';
import { Download, PlusSquare, Smartphone, X } from 'lucide-react';
import { Capacitor } from '@capacitor/core';
import { useTranslation } from '../i18n';
import { APK_DOWNLOAD_URL, APP_BUNDLE_VERSION } from '../version';
import {
  canTriggerInstallPrompt,
  isStandalonePwa,
  subscribePwaInstall,
  triggerPwaInstall,
} from '../services/pwaInstall';

export function WebApkDownloadBanner() {
  const { lang } = useTranslation();
  const [dismissed, setDismissed] = useState(false);
  const [canInstallPwa, setCanInstallPwa] = useState(() => canTriggerInstallPrompt());
  const [standalone, setStandalone] = useState(() => isStandalonePwa());
  const [installHint, setInstallHint] = useState<string | null>(null);

  useEffect(() => {
    return subscribePwaInstall(() => {
      setCanInstallPwa(canTriggerInstallPrompt());
      setStandalone(isStandalonePwa());
    });
  }, []);

  // Never show download/install prompt inside the already-installed Android APK or standalone PWA
  if (Capacitor.isNativePlatform() || standalone || dismissed) return null;

  const handleInstallPwa = async () => {
    const res = await triggerPwaInstall();
    if (res === 'manual_ios') {
      setInstallHint(
        lang === 'tr'
          ? 'Safari alt menüsünden Paylaş → "Ana Ekrana Ekle" seçeneğine dokunun.'
          : 'Tap Share → "Add to Home Screen" in Safari.'
      );
    } else if (res === 'manual_browser') {
      setInstallHint(
        lang === 'tr'
          ? 'Tarayıcı menüsünden (⋮) "Uygulamayı yükle" veya "Ana ekrana ekle" seçeneğini kullanın.'
          : 'Use your browser menu (⋮) → "Install app" or "Add to Home Screen".'
      );
    } else {
      setInstallHint(null);
    }
  };

  return (
    <div className="refik-fade-slide mx-auto mt-2.5 max-w-lg px-3.5">
      <div className="refik-navy-card space-y-2 px-3 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-gold)]/15 text-[var(--accent-gold)]">
              <Smartphone className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-[var(--accent-gold)]">
                {lang === 'tr'
                  ? `Refik Uygulamasını Yükle (v${APP_BUNDLE_VERSION})`
                  : `Install Refik App (v${APP_BUNDLE_VERSION})`}
              </p>
              <p className="truncate text-xs opacity-85">
                {lang === 'tr'
                  ? 'Ücretsiz · Çevrimdışı PWA veya Android APK'
                  : 'Free · Offline PWA or Android APK'}
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label={lang === 'tr' ? 'Kapat' : 'Dismiss'}
            onClick={() => setDismissed(true)}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-white/80"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => void handleInstallPwa()}
            className="refik-gold-btn flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap px-3 py-1.5 text-xs"
          >
            <PlusSquare className="h-3.5 w-3.5" />
            <span>
              {canInstallPwa
                ? lang === 'tr'
                  ? 'Uygulamayı Yükle (PWA)'
                  : 'Install App (PWA)'
                : lang === 'tr'
                ? 'Ana Ekrana Ekle (PWA)'
                : 'Add to Home (PWA)'}
            </span>
          </button>
          <a
            href={APK_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white no-underline transition-colors active:bg-white/20"
          >
            <Download className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
            <span>{lang === 'tr' ? 'APK İndir' : 'Get APK'}</span>
          </a>
        </div>

        {installHint && (
          <p className="rounded-lg bg-white/10 px-2.5 py-1.5 text-[11px] leading-snug text-[#F7F3EA]/90">
            {installHint}
          </p>
        )}
      </div>
    </div>
  );
}
