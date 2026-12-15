import React from 'react';
import { ArrowLeft, Moon, Sun, Settings, ShieldAlert } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslation } from '../i18n';
import { BottomNav } from './BottomNav';
import { AllFeaturesModal } from './AllFeaturesModal';
import { OtaUpdateBanner } from './OtaUpdateBanner';
import { WebApkDownloadBanner } from './WebApkDownloadBanner';

function RefikSealLogo() {
  return (
    <div
      aria-hidden="true"
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-gold)]/55 bg-white/5 shadow-inner"
    >
      <svg viewBox="0 0 36 36" className="h-6 w-6">
        {/* 8-pointed Rub el Hizb geometric seal */}
        <rect
          x="7"
          y="7"
          width="22"
          height="22"
          rx="2.5"
          fill="none"
          stroke="#D4A238"
          strokeWidth="1.5"
        />
        <rect
          x="7"
          y="7"
          width="22"
          height="22"
          rx="2.5"
          fill="none"
          stroke="#D4A238"
          strokeWidth="1.5"
          transform="rotate(45 18 18)"
        />
        {/* Kaaba inner silhouette */}
        <rect x="13" y="13" width="10" height="10" rx="1.2" fill="#070D1A" stroke="#E5B44B" strokeWidth="1.2" />
        <line x1="13" y1="16.5" x2="23" y2="16.5" stroke="#E5B44B" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function Layout({
  title,
  showBack = false,
  children,
}: {
  title?: string;
  showBack?: boolean;
  children: React.ReactNode;
}) {
  const { settings, updateSettings, navigate, goBack, routeState } = useApp();
  const { t } = useTranslation();

  const isRootTab = ['home', 'guides', 'duas', 'map'].includes(routeState.route);
  const displayBack = showBack || !isRootTab;

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)]">
      <header className="sticky top-0 z-30 border-b border-[var(--navy-border)] bg-[var(--bg-navy)] text-[var(--text-on-navy)] shadow-sm safe-top">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-2 px-3.5 py-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            {displayBack ? (
              <button
                type="button"
                onClick={goBack}
                aria-label={t('back')}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 transition-colors active:bg-white/20"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
            ) : (
              <RefikSealLogo />
            )}
            <div className="min-w-0">
              <h1 className="truncate font-serif-title text-lg font-bold leading-tight text-[var(--accent-gold)]">
                {title || t('appShortName')}
              </h1>
              {!title && (
                <p className="truncate text-xs opacity-80">{t('appSubtitle')}</p>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                updateSettings({ theme: settings.theme === 'light' ? 'dark' : 'light' })
              }
              aria-label={t('themeLabel')}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors active:bg-white/20"
            >
              {settings.theme === 'light' ? (
                <Moon className="h-4 w-4 text-[var(--accent-gold)]" />
              ) : (
                <Sun className="h-4 w-4 text-[var(--accent-gold)]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate('settings')}
              aria-label={t('settingsTitle')}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors active:bg-white/20"
            >
              <Settings className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('sos')}
              className="flex h-9 items-center gap-1 rounded-full bg-[var(--danger)] px-3 text-xs font-extrabold tracking-wide text-white shadow transition-transform active:scale-95"
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>{t('sosButton')}</span>
            </button>
          </div>
        </div>
      </header>

      <OtaUpdateBanner />
      <WebApkDownloadBanner />

      <main className="mx-auto max-w-lg px-3.5 pt-3 pb-28">{children}</main>

      <BottomNav />
      <AllFeaturesModal />
    </div>
  );
}
