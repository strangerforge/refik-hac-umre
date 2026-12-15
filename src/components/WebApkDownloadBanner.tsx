import React, { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { Capacitor } from '@capacitor/core';
import { useTranslation } from '../i18n';
import { APK_DOWNLOAD_URL, APP_BUNDLE_VERSION } from '../version';

export function WebApkDownloadBanner() {
  const { lang } = useTranslation();
  const [dismissed, setDismissed] = useState(false);

  // Never show download prompt inside the already-installed Android APK
  if (Capacitor.isNativePlatform() || dismissed) return null;

  return (
    <div className="refik-fade-slide mx-auto mt-2.5 max-w-lg px-3.5">
      <div className="refik-navy-card flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-gold)]/15 text-[var(--accent-gold)]">
            <Smartphone className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-[var(--accent-gold)]">
              {lang === 'tr'
                ? `Refik Android (v${APP_BUNDLE_VERSION})`
                : `Refik Android (v${APP_BUNDLE_VERSION})`}
            </p>
            <p className="truncate text-xs opacity-85">
              {lang === 'tr' ? 'Ücretsiz · İnternetsiz APK' : 'Free · Offline Android APK'}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <a
            href={APK_DOWNLOAD_URL}
            download="Refik-Hac-Umre-Arkadasi.apk"
            className="refik-gold-btn flex items-center gap-1 whitespace-nowrap px-3 py-1.5 text-xs no-underline"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{lang === 'tr' ? 'APK İndir' : 'Get APK'}</span>
          </a>
          <button
            type="button"
            aria-label={lang === 'tr' ? 'Kapat' : 'Dismiss'}
            onClick={() => setDismissed(true)}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white/80"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
