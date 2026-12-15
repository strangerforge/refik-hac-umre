import React, { useEffect, useState } from 'react';
import { DownloadCloud, RefreshCw, X } from 'lucide-react';
import { useTranslation } from '../i18n';
import {
  applyOtaUpdateNow,
  checkAndDownloadOtaUpdate,
  notifyOtaAppReady,
  openOtaApkUrl,
  type OtaCheckResult,
} from '../services/otaUpdater';

export function OtaUpdateBanner() {
  const { lang } = useTranslation();
  const [update, setUpdate] = useState<OtaCheckResult | null>(null);
  const [dismissed, setDismissed] = useState(false);
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    let active = true;
    void notifyOtaAppReady();

    // Silent background check shortly after launch so startup stays instant
    const timer = setTimeout(() => {
      void checkAndDownloadOtaUpdate().then((res) => {
        if (!active) return;
        if (res.status === 'ready' || res.status === 'native_required') {
          setUpdate(res);
          setDismissed(false);
        }
      });
    }, 1500);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, []);

  if (!update || dismissed) return null;

  const isNative = update.status === 'native_required';
  const notes = lang === 'tr' ? update.notesTr : update.notesEn;

  const handleAction = async () => {
    if (isNative) {
      if (update.apkUrl) {
        await openOtaApkUrl(update.apkUrl);
      }
      return;
    }
    setApplying(true);
    try {
      await applyOtaUpdateNow();
    } catch {
      setApplying(false);
    }
  };

  return (
    <div
      role="status"
      className="mx-auto mt-2 max-w-lg px-3.5"
    >
      <div className="refik-navy-card flex items-center justify-between gap-2.5 border border-[var(--accent-gold)]/50 px-3 py-2.5 shadow-md">
        <div className="flex min-w-0 items-center gap-2.5">
          <DownloadCloud className="h-5 w-5 shrink-0 text-[var(--accent-gold)]" />
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-[var(--accent-gold)]">
              {isNative
                ? lang === 'tr'
                  ? `Yeni uygulama paketi hazır (v${update.version})`
                  : `New app package ready (v${update.version})`
                : lang === 'tr'
                ? `Yeni güncelleme hazır (v${update.version})`
                : `Update ready (v${update.version})`}
            </p>
            <p className="truncate text-[11px] opacity-85">
              {notes ||
                (lang === 'tr'
                  ? 'Şimdi yenileyin veya sonraki açılışta otomatik geçsin.'
                  : 'Refresh now or it will apply automatically on next launch.')}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            disabled={applying}
            onClick={() => void handleAction()}
            className="refik-gold-btn flex items-center gap-1 px-2.5 py-1.5 text-[11px]"
          >
            <RefreshCw className={`h-3 w-3 ${applying ? 'animate-spin' : ''}`} />
            <span>
              {isNative
                ? lang === 'tr'
                  ? 'İndir'
                  : 'Download'
                : lang === 'tr'
                ? 'Güncelle'
                : 'Update'}
            </span>
          </button>
          <button
            type="button"
            aria-label={lang === 'tr' ? 'Kapat' : 'Dismiss'}
            onClick={() => setDismissed(true)}
            className="rounded-full bg-white/10 p-1 text-white/75"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
